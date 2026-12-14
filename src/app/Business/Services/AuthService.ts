
import { Injectable, OnDestroy } from '@angular/core';
import { JwtHelperService } from '@auth0/angular-jwt';
import { Router } from '@angular/router';
import { fromEvent, merge, Subscription, timer } from 'rxjs';
import { environment } from 'src/environments/environment';
import { NotificationService } from './NotificationService';

const LS_REFRESH = 'refresh-token-arquitect';
const LS_IDLE_MINUTES = 'session-idle-minutes';

@Injectable({
    providedIn: 'root'
})

export class AuthService implements OnDestroy {

    private user: any;

    private sessionTimer?: Subscription;
    private jwtRefreshTimer?: Subscription;
    private userActivity?: Subscription;
    private refreshInFlight: Promise<boolean> | null = null;

    constructor(
        private router: Router,
        private jwtService: JwtHelperService,
        private notifier: NotificationService,
    ) {
    }

    ngOnDestroy(): void {
        this.stopAuthTimers();
    }

    /** Após F5 com sessão guardada no localStorage: reativa idle, atividade e renovação do JWT. */
    ensureSessionTimersFromStorage(): void {
        const t = localStorage.getItem('token-arquitect');
        if (!t) {
            return;
        }
        if (!this.sessionTimer) {
            this.iniciarContagemSessao();
        }
        this.scheduleSilentAccessRefresh();
        if (!this.userActivity || this.userActivity.closed) {
            this.initActivityDetection();
        }
    }

    /** Tempo de inatividade (ms): vem do login (API) ou fallback do environment. */
    private getIdleTimeoutMs(): number {
        const raw = localStorage.getItem(LS_IDLE_MINUTES);
        const mins = raw != null && raw !== '' ? Number(raw) : environment.sessionIdleTimeoutMinutes;
        const m = Number.isFinite(mins) && mins > 0 ? mins : 60;
        return m * 60 * 1000;
    }

    iniciarContagemSessao() {
        this.pararContagemSessao(false);
        const ms = this.getIdleTimeoutMs();
        this.sessionTimer = timer(ms).subscribe(() => {
            this.finalizarSessao();
        });
    }

    finalizarSessao() {
        this.notifier.openToast(
            'Sua sessão encerrou por inatividade. Faça login novamente.',
            'Sessão',
            'warning'
        );
        this.logout();
    }

    private stopAuthTimers() {
        this.pararContagemSessao(true);
        this.userActivity?.unsubscribe();
        this.userActivity = undefined;
    }

    logout() {
        this.stopAuthTimers();
        localStorage.removeItem(LS_REFRESH);
        localStorage.removeItem(LS_IDLE_MINUTES);
        localStorage.clear();
        this.router.navigate(["./pages/login"], {});
    }

    private pararContagemSessao(clearJwtSchedule = true) {
        if (this.sessionTimer) {
            this.sessionTimer.unsubscribe();
            this.sessionTimer = undefined;
        }
        if (clearJwtSchedule && this.jwtRefreshTimer) {
            this.jwtRefreshTimer.unsubscribe();
            this.jwtRefreshTimer = undefined;
        }
    }

    UsuarioEstaAutenticado(): Promise<boolean> {
        const tokens = localStorage.getItem('token-arquitect');
        if (tokens == null || tokens === '') {
            return Promise.resolve(false);
        }
        return Promise.resolve(true);
    }

    setData(d) {
        localStorage.setItem('nome-filial', null);
        localStorage.setItem('nome-empresa', null);
        localStorage.setItem('user_id', d.user_id);
        localStorage.setItem('user_email', d.user_email);
        localStorage.setItem('api-key-maps', d.apiKeyMaps);
        localStorage.setItem('user-role', d.roles)
        if (d.codigoCliente) {
            let st = JSON.stringify(d.codigoCliente);
            localStorage.setItem('codigo-cliente-logado', st);
        }

        const token = d.token ?? d.Token;
        if (token) {
            this.setToken(token);
        }
        const rt = d.refreshToken ?? d.RefreshToken;
        if (rt) {
            localStorage.setItem(LS_REFRESH, rt);
        }
        const idle = d.idleTimeoutMinutes ?? d.IdleTimeoutMinutes;
        if (idle != null && idle !== '') {
            localStorage.setItem(LS_IDLE_MINUTES, String(idle));
        }

        this.scheduleSilentAccessRefresh();
        this.iniciarContagemSessao();
        this.initActivityDetection();
    }

    /**
     * Atividade do utilizador (padrão comum em SPA): interação explícita com a página.
     * Não usamos mousemove contínuo (ruído); scroll/toque/roda contam como uso ativo.
     */
    private initActivityDetection() {
        this.userActivity?.unsubscribe();
        const opts = { passive: true } as AddEventListenerOptions;
        const mouseClick = fromEvent(window, 'click');
        const keyDown = fromEvent(window, 'keydown');
        const scroll = fromEvent(window, 'scroll', opts);
        const touch = fromEvent(window, 'touchstart', opts);
        const wheel = fromEvent(window, 'wheel', opts);
        const mouseDown = fromEvent(window, 'mousedown');

        this.userActivity = merge(mouseClick, keyDown, scroll, touch, wheel, mouseDown).subscribe(() => {
            this.resetIdleTimer();
        });
    }

    private resetIdleTimer() {
        if (this.sessionTimer) {
            this.sessionTimer.unsubscribe();
        }
        this.iniciarContagemSessao();
    }

    setToken(token: string) {
        localStorage.setItem('token-arquitect', token);
    }

    /** true se o JWT está expirado ou inválido; false se ainda válido ou indeterminado. */
    tokenExpirado(token: string | null | undefined): boolean {
        try {
            if (!token) return true;
            return this.jwtService.isTokenExpired(token);
        }
        catch {
            return true;
        }
    }

    get getToken() {
        let token = localStorage.getItem('token-arquitect');
        return token;
    }

    /** Renova access + refresh via API (fetch, sem passar pelo interceptor HTTP). */
    tryRefreshTokenWithFetch(): Promise<boolean> {
        if (this.refreshInFlight) {
            return this.refreshInFlight;
        }
        this.refreshInFlight = this.runRefreshWithFetch().finally(() => {
            this.refreshInFlight = null;
        });
        return this.refreshInFlight;
    }

    private async runRefreshWithFetch(): Promise<boolean> {
        const rt = localStorage.getItem(LS_REFRESH);
        if (!rt) {
            return false;
        }
        const url = `${environment.endPoint}/RefreshToken`;
        try {
            const res = await fetch(url, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
                body: JSON.stringify({ refreshToken: rt }),
            });
            if (!res.ok) {
                return false;
            }
            const data = await res.json();
            return this.applyTokensFromRefreshPayload(data);
        } catch {
            return false;
        }
    }

    private applyTokensFromRefreshPayload(data: any): boolean {
        const token = data?.token ?? data?.Token;
        const rt = data?.refreshToken ?? data?.RefreshToken;
        const idle = data?.idleTimeoutMinutes ?? data?.IdleTimeoutMinutes;
        if (!token) {
            return false;
        }
        this.setToken(token);
        if (rt) {
            localStorage.setItem(LS_REFRESH, rt);
        }
        if (idle != null && idle !== '') {
            localStorage.setItem(LS_IDLE_MINUTES, String(idle));
        }
        this.scheduleSilentAccessRefresh();
        // Não chamar resetIdleTimer aqui: renovação silenciosa do JWT não é “atividade” do utilizador.
        // Caso contrário, com JWT curto o refresh periódico reinicia o idle e a sessão nunca expira por inatividade.
        return true;
    }

    /** Agenda renovação do access token ~90s antes do exp do JWT. */
    scheduleSilentAccessRefresh() {
        this.jwtRefreshTimer?.unsubscribe();
        this.jwtRefreshTimer = undefined;
        const token = this.getToken;
        if (!token) {
            return;
        }
        try {
            const exp = this.jwtService.getTokenExpirationDate(token);
            if (!exp) {
                return;
            }
            const ms = exp.getTime() - Date.now() - 90_000;
            if (ms < 3_000) {
                void this.tryRefreshTokenWithFetch();
                return;
            }
            this.jwtRefreshTimer = timer(ms).subscribe(() => {
                void this.tryRefreshTokenWithFetch();
            });
        } catch {
            /* ignore */
        }
    }

    Logout() {
        this.stopAuthTimers();
        this.user = null;
        localStorage.setItem('anounced', null);
        localStorage.setItem('logged', '0');
        localStorage.setItem('token-arquitect', "");
        localStorage.removeItem(LS_REFRESH);
        localStorage.removeItem(LS_IDLE_MINUTES);
        this.router.navigate(["./pages/login"]);
    }

    LogoutCache() {
        this.stopAuthTimers();
        this.user = null;
        localStorage.setItem('anounced', null);
        localStorage.setItem('logged', '0');
        localStorage.setItem('token-arquitect', "");
        localStorage.removeItem(LS_REFRESH);
        localStorage.removeItem(LS_IDLE_MINUTES);
    }

    limparDadosUsuario() {
        this.Logout();
    }

    getFilialSelecionada() {
        let id = localStorage.getItem('filial-selecionada') || null;
        return id;
    }

    getEmpresaSelecionada() {
        let id = localStorage.getItem('empresa-selecionada') || null;
        return id != null ? id.toString() : null;
    }

    getTenantSelecionada() {
        let id = localStorage.getItem('tenant-selecionada') || null;
        return id;
    }
    setTenantSelecionada(id) {
        localStorage.setItem('tenant-selecionada', id);
    }

    setFilialSelecionada(filialId, empresaId, filialNome?, empresaNome?) {
        localStorage.setItem('filial-selecionada', filialId);
        localStorage.setItem('empresa-selecionada', empresaId);
        localStorage.setItem('nome-filial', filialNome?.toString());
        localStorage.setItem('nome-empresa', empresaNome?.toString());
    }

    setUserRole(role) {
        localStorage.setItem('user-role', role);
    }

    getUserRole() {
        let role = localStorage.getItem('user-role') || null;
        return role;
    }

    getSistema() {
        let comprovaMais = window.location.toString().toLowerCase().indexOf('comprovamais');
        if (comprovaMais > -1) return 2;

        let kpi = window.location.toString().toLowerCase().indexOf('kpi');
        if (kpi > -1) return 3;

        return 1;
    }
}
