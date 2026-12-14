import { DecimalPipe } from "@angular/common";
import {
  AfterViewInit,
  Component,
  EventEmitter,
  OnInit,
  QueryList,
  ViewChildren,
  ChangeDetectorRef,
  Output,
} from "@angular/core";
import { BehaviorSubject, Observable, Subject, of } from "rxjs";
import { debounceTime, delay, delayWhen, switchMap, tap } from "rxjs/operators";
import { Pager } from "src/app/Business/Models/pager";
import { SearchResultGrid } from "src/app/Business/Models/search-result-grid";
import { COUNTRIES } from "src/app/DemoPages/Tables/dynamic/demo/countries";
import { DtHeaderDirective } from "./dt-header.directive";
import { EventEmitterService } from "src/app/Business/Services/EventEmitterService";

@Component({
  selector: "app-datagrid",
  templateUrl: "./datagrid.component.html",
  styleUrls: ["./datagrid.component.sass"],
  providers: [DecimalPipe],
})
export abstract class DatagridComponent implements OnInit {
  protected _searchTerm;
  private _sortColuumn; //TODO>> Implementar
  private _sortDirection;
  defaultSortField = "";
  @Output() OnEdit = new EventEmitter<any>();

  _pageSize = 10;
  _page = 1;
  _stateEdit = false;

  data = [];

  _search$ = new Subject<void>();
  _results$ = new BehaviorSubject<any[]>([]);
  _total$ = new BehaviorSubject<number>(0);
  private _loading$ = new BehaviorSubject<boolean>(true);

  private _order = "";
  private _dir = "";

  get records$() {
    return this._results$.asObservable();
  }
  get total$() {
    return this._total$.asObservable();
  }
  get searchTerm() {
    return this._searchTerm;
  }
  get loading$() {
    return this._loading$.asObservable();
  }
  get pageSize() {
    return this._pageSize;
  }
  get page() {
    return this._page;
  }

  set searchTerm(searchTerm: string) {
    this._searchTerm = searchTerm;
    this._search$.next();
  }
  set pageSize(pageSize: number) {
    this._pageSize = pageSize;
    this._search$.next();
  }
  set page(page: number) {
    this._page = page;
    this._search$.next();
  }
  set sortColumn(sortColumn: string) {
    this._sortColuumn = sortColumn;
  }
  set sortDirection(sortDirection: string) {
    this._sortDirection = sortDirection;
  }
  AvoidInitialize = false;
  constructor() {}
  ngAfterViewInit(): void {
     if (this.AvoidInitialize==false)
     this.Initialize();
  }

  dataRaw = [];

  ngOnInit(): void {}

  Initialize() {
    this._search$
      .pipe(
        tap(() => this._loading$.next(true)),
        debounceTime(1000),
        switchMap(() => this._search()),
        delay(200),
        tap(() => this._loading$.next(false))
      )
      .subscribe((result) => {
        if (result.items) {
          let t = result.totalItems;
          let i = result.items;
          result.items.forEach((x) => {
            x._selected = false;
          });
          this._results$.next(i);
          this._total$.next(t);
        }
      });
    this._search$.next();
  }

  _getSearchModel() {
    let order = this._order == "" ? this.defaultSortField : this._order;
    let dir = this._dir == "" ? "asc" : this._dir;
    let searcht = this._searchTerm != undefined ? this._searchTerm : "";
    let input = {
      page: this._page,
      size: this._pageSize,
      orderBy: order,
      orderDirection: dir,
      search: searcht,
    } as Pager;
    return input;
  }

  _RefreshData() {
    this._search$.next();
  }

  _toggleSelection() {
    this._stateEdit = !this._stateEdit;
  }

  selecteds() {
    return this.data.filter((p) => {
      return p._selected == true;
    });
  }

  refresh() {
    this._RefreshData();
  }

  _sort(evt) {
    this._order = evt.column;
    this._dir = evt.direction;
    this._search$.next();
    EventEmitterService.get("sort").emit(evt);
  }

  
  abstract _search(): Observable<any>;    
  abstract _edit(obj:any);
  abstract _remove(obj:any);


  strMax(str: string,max)
  {
    if (str && str.length<max)
     return str.substring(0,max);
    if (str) return str;

  }

  //iron maiden


}

// searchMethod: SearchFunc;

// interface SearchFunc {
//   (input: any): Observable<any>;
// }
