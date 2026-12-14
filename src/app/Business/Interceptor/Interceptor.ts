import { Injectable } from "@angular/core";
import {
    HttpEvent,
    HttpHandler,
    HttpInterceptor,
    HttpRequest,
    HttpHeaders,
    HttpErrorResponse,
} from "@angular/common/http";
import { Router } from "@angular/router";
import { BehaviorSubject, Observable, from, throwError } from "rxjs";
import { catchError, finalize, map, switchMap, tap } from "rxjs/operators";
import { AuthService } from "../Services/AuthService";

// import { NgxSpinnerService } from "ngx-spinner";

function shouldSkip401Refresh(req: HttpRequest<any>): boolean {
    const url = req.url.toLowerCase();
    if (req.headers.has("x-auth-retry")) {
        return true;
    }
    if (url.includes("/createtoken")) {
        return true;
    }
    if (url.includes("/refreshtoken")) {
        return true;
    }
    if (url.includes("/changepassword")) {
        return true;
    }
    if (url.includes("/createtokenagente")) {
        return true;
    }
    if (url.includes("/createtokendriver")) {
        return true;
    }
    return false;
}


@Injectable()
export class HTTPStatus {
    private requestInFlight$: BehaviorSubject<boolean>;
    constructor() {
        this.requestInFlight$ = new BehaviorSubject<boolean>(false);
    }

    setHttpStatus(inFlight: boolean) {
        this.requestInFlight$.next(inFlight);
    }
    getHttpStatus(): Observable<boolean> {
        return this.requestInFlight$.asObservable();
    }
}


@Injectable()
export class LoaderInterceptor implements HttpInterceptor {
    private _requests = 0;

    constructor(
        // private spinner: NgxSpinnerService,
        private status: HTTPStatus,
        private authService: AuthService,
        private router: Router,
    ) { }

    intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<unknown>> {
        ++this._requests;
        let headers;
        // console.log('Outgoing HTTP request', req);

        let tenantId = 'e';
        let filialId = '0';
        let sistema = '0';
        let empresaid = '0';

        try {
            let x = localStorage.getItem("tenant-selecionada");

            if (x != null && x) tenantId = x;

            let tl = this.authService.getSistema().toString();

            if (tl != null && tl) sistema = tl;

            let z = localStorage.getItem('filial-selecionada');
            if (x != null && z) filialId = z;

            let e = localStorage.getItem('empresa-selecionada');
            if (e != null) empresaid = e;
        }
        catch (E) {

        }
        const token = this.authService.getToken ?? "";

        if (req.url.includes('api.ipify.org')) {
            headers = new HttpHeaders({
                contentType: "false",
                processData: "false",
            });
        }
        else if (req.body instanceof FormData) {
            // Não definir Content-Type: o browser define multipart com boundary.
            headers = new HttpHeaders()
                .append("Accept", "application/json")
                .append("Authorization", "Bearer " + token)
                .append("filialSelecionada", filialId)
                .append("tenantSelecionada", tenantId)
                .append("sistemaLogado", sistema)
                .append("empresaSelecionada", empresaid);
        } else {
            headers = new HttpHeaders()
                .append("accept", "application/json")
                .append("Content-Type", "application/json")
                .append("Authorization", "Bearer " + token)
                .append('filialSelecionada', filialId)
                .append('tenantSelecionada', tenantId)
                .append('sistemaLogado', sistema)
                .append('empresaSelecionada', empresaid)
        }

        

        let request = req.clone({ headers });
        this.status.setHttpStatus(true);
        // this.spinner.show();

        return next.handle(request).pipe(
            tap((event: HttpEvent<any>) => {
                // console.log('Incoming HTTP response',event);
            }),
            map((event) => {
                return event;
            }),
            catchError((error: HttpErrorResponse) => {
                if (error.status === 401 && !shouldSkip401Refresh(request)) {
                    return from(this.authService.tryRefreshTokenWithFetch()).pipe(
                        switchMap((ok) => {
                            if (!ok) {
                                this.authService.logout();
                                return throwError(() => error);
                            }
                            const newToken = this.authService.getToken ?? "";
                            const retry = request.clone({
                                setHeaders: {
                                    Authorization: "Bearer " + newToken,
                                    "X-Auth-Retry": "1",
                                },
                            });
                            return next.handle(retry);
                        }),
                        catchError(() => {
                            this.authService.logout();
                            return throwError(() => error);
                        }),
                    );
                }
                if (error.status === 401) {
                    this.router.navigate(["./pages/login"], {});
                }
                return throwError(() => error);
            }),
            finalize(() => {
                --this._requests;
                this.status.setHttpStatus(this._requests > 0);
                this.status.getHttpStatus().subscribe((status: boolean) => {
                    if (!status) { }
                    // this.spinner.hide();
                });
            })
        );
    }


}
