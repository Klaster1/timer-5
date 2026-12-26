import{a as Nr,o as Pr,r as Dr,s as Rr}from"./chunk-BdFcswOf.js";import{t as x}from"./chunk-CNXLRegD.js";import{t as x$1}from"./chunk-CoC1sBH-.js";import{B as Tg,D as Ns,Dt as vt,E as Ne,H as Ue,J as X,Mt as zp,R as Ta,S as Lb,T as Mt,Y as Yi,Z as _t,_ as Ht,a as A,c as Bb,dt as ke$1,ht as ng,k as Pb,m as Fb,ot as hm,s as At,st as it}from"./chunk-D5oZLqQR.js";import{At as Zw,Br as xi,Bt as bh,C as Ew,D as Hl,E as Hh,Gn as nm,Gr as yw,H as Lh,Hr as xr,Ir as vw,It as aj,Kn as nw,M as J,Nr as uw,O as Hy,Ot as Zh,P as JD,Pr as vi,Qn as ow,R as KE,S as EI,Vn as nD,Vt as bt,Xt as ee,Y as Oh,Yn as oj,Yt as ed,Zt as ej,_ as Dh,at as Th,b as Dy,bn as hm$1,br as tg,ct as Uh,dn as ge,dt as V,et as Qh,fr as rw,hn as gw,hr as sj,i as $i,jn as kh,jt as _,kr as un,ln as fw,n as $g,nn as ew,nr as pu,nt as Rh,o as $w,or as rc,ot as Tt$1,qr as ze,r as $h,s as A$1,sn as fm,tr as pm,u as Aw,vr as tI,w as Fr,wr as tn,x as E,xn as hw,xt as Xu,yn as hl}from"./chunk-8eZ6UAh_.js";var ke=new A$1(`MatTabContent`);var Ce=(()=>{class a{template=E(xr);static ɵfac=function(e){return new(e||a)};static ɵdir=nD({type:a,selectors:[[``,`matTabContent`,``]],features:[Zw([{provide:ke,useExisting:a}])]})}return a})();var Te=new A$1(`MatTabLabel`);var pe=new A$1(`MAT_TAB`);var we=(()=>{class a extends hm{_closestTab=E(pe,{optional:!0});static ɵfac=(()=>{let t;return function(n){return(t||(t=Hy(a)))(n||a)}})();static ɵdir=nD({type:a,selectors:[[``,`mat-tab-label`,``],[``,`matTabLabel`,``]],features:[Zw([{provide:Te,useExisting:a}]),Dh]})}return a})();var he=new A$1(`MAT_TAB_GROUP`);var wt=(()=>{class a{_viewContainerRef=E($i);_closestTabGroup=E(he,{optional:!0});disabled=!1;get templateLabel(){return this._templateLabel}set templateLabel(t){this._setTemplateLabelInput(t)}_templateLabel;_explicitContent=void 0;_implicitContent;textLabel=``;ariaLabel;ariaLabelledby;labelClass;bodyClass;id=null;_contentPortal=null;get content(){return this._contentPortal}_stateChanges=new J;position=null;origin=null;isActive=!1;constructor(){E(X).load(Ta)}ngOnChanges(t){(Object.hasOwn(t,`textLabel`)||Object.hasOwn(t,`disabled`))&&this._stateChanges.next()}ngOnDestroy(){this._stateChanges.complete()}ngOnInit(){this._contentPortal=new At(this._explicitContent||this._implicitContent,this._viewContainerRef)}_setTemplateLabelInput(t){t&&t._closestTab===this&&(this._templateLabel=t)}static ɵfac=function(e){return new(e||a)};static ɵcmp=(function(){let t=[`*`];function e(n,i){n&1&&gw(0)}return KE({type:a,selectors:[[`mat-tab`]],contentQueries:function(i,s,u){if(i&1&&$h(u,we,5)(u,Ce,7,xr),i&2){let f;yw(f=vw())&&(s.templateLabel=f.first),yw(f=vw())&&(s._explicitContent=f.first)}},viewQuery:function(i,s){if(i&1&&Uh(xr,7),i&2){let u;yw(u=vw())&&(s._implicitContent=u.first)}},hostAttrs:[`hidden`,``],hostVars:1,hostBindings:function(i,s){i&2&&Oh(`id`,null)},inputs:{disabled:[2,`disabled`,`disabled`,sj],textLabel:[0,`label`,`textLabel`],ariaLabel:[0,`aria-label`,`ariaLabel`],ariaLabelledby:[0,`aria-labelledby`,`ariaLabelledby`],labelClass:`labelClass`,bodyClass:`bodyClass`,id:`id`},exportAs:[`matTab`],features:[Zw([{provide:pe,useExisting:a}]),Dy],ngContentSelectors:t,decls:1,vars:0,template:function(i,s){i&1&&(hw(),Th(0,e,1,0,`ng-template`))},encapsulation:2,changeDetection:1})})()}return a})();var yt=`mdc-tab-indicator--active`;var ce=`mdc-tab-indicator--no-transition`;var kt=class{_items;_currentItem;constructor(h){this._items=h}hide(){this._items.forEach(h=>h.deactivateInkBar()),this._currentItem=void 0}alignToElement(h){let t=this._items.find(n=>n.elementRef.nativeElement===h),e=this._currentItem;if(t!==e&&(e?.deactivateInkBar(),t)){let n=e?.elementRef.nativeElement.getBoundingClientRect?.();t.activateInkBar(n),this._currentItem=t}}};var Ie=(()=>{class a{_elementRef=E(Fr);_inkBarElement=null;_inkBarContentElement=null;_fitToContent=!1;get fitInkBarToContent(){return this._fitToContent}set fitInkBarToContent(t){this._fitToContent!==t&&(this._fitToContent=t,this._inkBarElement&&this._appendInkBarElement())}activateInkBar(t){let e=this._elementRef.nativeElement;if(!t||!e.getBoundingClientRect||!this._inkBarContentElement){e.classList.add(yt);return}let n=e.getBoundingClientRect(),i=t.width/n.width,s=t.left-n.left;e.classList.add(ce),this._inkBarContentElement.style.setProperty(`transform`,`translateX(${s}px) scaleX(${i})`),e.getBoundingClientRect(),e.classList.remove(ce),e.classList.add(yt),this._inkBarContentElement.style.setProperty(`transform`,``)}deactivateInkBar(){this._elementRef.nativeElement.classList.remove(yt)}ngOnInit(){this._createInkBarElement()}ngOnDestroy(){this._inkBarElement?.remove(),this._inkBarElement=this._inkBarContentElement=null}_createInkBarElement(){let t=this._elementRef.nativeElement.ownerDocument||document,e=this._inkBarElement=t.createElement(`span`),n=this._inkBarContentElement=t.createElement(`span`);e.className=`mdc-tab-indicator`,n.className=`mdc-tab-indicator__content mdc-tab-indicator__content--underline`,e.appendChild(this._inkBarContentElement),this._appendInkBarElement()}_appendInkBarElement(){this._inkBarElement;(this._fitToContent?this._elementRef.nativeElement.querySelector(`.mdc-tab__content`):this._elementRef.nativeElement).appendChild(this._inkBarElement)}static ɵfac=function(e){return new(e||a)};static ɵdir=nD({type:a,inputs:{fitInkBarToContent:[2,`fitInkBarToContent`,`fitInkBarToContent`,sj]}})}return a})();var ue=(()=>{class a extends Ie{elementRef=E(Fr);disabled=!1;focus(){this.elementRef.nativeElement.focus()}getOffsetLeft(){return this.elementRef.nativeElement.offsetLeft}getOffsetWidth(){return this.elementRef.nativeElement.offsetWidth}static ɵfac=(()=>{let t;return function(n){return(t||(t=Hy(a)))(n||a)}})();static ɵdir=nD({type:a,selectors:[[``,`matTabLabelWrapper`,``]],hostVars:3,hostBindings:function(e,n){e&2&&(Oh(`aria-disabled`,!!n.disabled),Zh(`mat-mdc-tab-disabled`,n.disabled))},inputs:{disabled:[2,`disabled`,`disabled`,sj]},features:[Dh]})}return a})();var me={passive:!0};var Se=650;var De=100;function xt(a){let h=a+``;return/^[0-9]+(?:\.[0-9]+)?$/.test(h)?`${a}ms`:/^[0-9]+(?:\.[0-9]+)?(?:ms|s)$/.test(h)?h:``}var Me=(()=>{class a{_elementRef=E(Fr);_changeDetectorRef=E(oj);_viewportRuler=E(Ht);_dir=E(vt,{optional:!0});_ngZone=E(ge);_platform=E(A);_sharedResizeObserver=E(x$1);_injector=E(ee);_renderer=E(rc);_animationsDisabled=_t();_eventCleanups;_scrollDistance=0;_selectedIndexChanged=!1;_destroyed=new J;_showPaginationControls=!1;_disableScrollAfter=!0;_disableScrollBefore=!0;_tabLabelCount;_scrollDistanceChanged=!1;_keyManager;_currentTextContent;_stopScrolling=new J;disablePagination=!1;get selectedIndex(){return this._selectedIndex}set selectedIndex(t){let e=isNaN(t)?0:t;this._selectedIndex!=e&&(this._selectedIndexChanged=!0,this._selectedIndex=e,this._keyManager&&this._keyManager.updateActiveItem(e))}_selectedIndex=0;selectFocusedIndex=new ze;indexFocused=new ze;constructor(){this._eventCleanups=this._ngZone.runOutsideAngular(()=>[this._renderer.listen(this._elementRef.nativeElement,`mouseleave`,()=>this._stopInterval())])}ngAfterViewInit(){this._eventCleanups.push(this._renderer.listen(this._previousPaginator.nativeElement,`touchstart`,()=>this._handlePaginatorPress(`before`),me),this._renderer.listen(this._nextPaginator.nativeElement,`touchstart`,()=>this._handlePaginatorPress(`after`),me))}ngAfterContentInit(){let t=this._dir?this._dir.change:$g(`ltr`),e=this._sharedResizeObserver.observe(this._elementRef.nativeElement).pipe(Hl(32),hm$1(this._destroyed)),n=this._viewportRuler.change(150).pipe(hm$1(this._destroyed)),i=()=>{this.updatePagination(),this._alignInkBarToSelectedTab()};this._keyManager=new Yi(this._items).withHorizontalOrientation(this._getLayoutDirection()).withHomeAndEnd().withWrap().skipPredicate(()=>!1),this._keyManager.updateActiveItem(Math.max(this._selectedIndex,0)),tI(i,{injector:this._injector}),nm(t,n,e,this._items.changes,this._itemsResized()).pipe(hm$1(this._destroyed)).subscribe(()=>{this._ngZone.run(()=>{Promise.resolve().then(()=>{this._scrollDistance=Math.max(0,Math.min(this._getMaxScrollDistance(),this._scrollDistance)),i()})}),this._keyManager?.withHorizontalOrientation(this._getLayoutDirection())}),this._keyManager.change.subscribe(s=>{this.indexFocused.emit(s),this._setTabFocus(s)})}_itemsResized(){return typeof ResizeObserver!=`function`?Tt$1:this._items.changes.pipe(pu(this._items),pm(t=>new _(e=>this._ngZone.runOutsideAngular(()=>{let n=new ResizeObserver(i=>e.next(i));return t.forEach(i=>n.observe(i.elementRef.nativeElement)),()=>{n.disconnect()}}))),fm(1),un(t=>t.some(e=>e.contentRect.width>0&&e.contentRect.height>0)))}ngAfterContentChecked(){this._tabLabelCount!=this._items.length&&(this.updatePagination(),this._tabLabelCount=this._items.length,this._changeDetectorRef.markForCheck()),this._selectedIndexChanged&&(this._scrollToLabel(this._selectedIndex),this._checkScrollingControls(),this._alignInkBarToSelectedTab(),this._selectedIndexChanged=!1,this._changeDetectorRef.markForCheck()),this._scrollDistanceChanged&&(this._updateTabScrollPosition(),this._scrollDistanceChanged=!1,this._changeDetectorRef.markForCheck())}ngOnDestroy(){this._eventCleanups.forEach(t=>t()),this._keyManager?.destroy(),this._destroyed.next(),this._destroyed.complete(),this._stopScrolling.complete()}_handleKeydown(t){if(!Mt(t))switch(t.keyCode){case 13:case 32:if(this.focusIndex!==this.selectedIndex){let e=this._items.get(this.focusIndex);e&&!e.disabled&&(this.selectFocusedIndex.emit(this.focusIndex),this._itemSelected(t))}break;default:this._keyManager?.onKeydown(t)}}_onContentChanges(){let t=this._elementRef.nativeElement.textContent;t!==this._currentTextContent&&(this._currentTextContent=t||``,this._ngZone.run(()=>{this.updatePagination(),this._alignInkBarToSelectedTab(),this._changeDetectorRef.markForCheck()}))}updatePagination(){this._checkPaginationEnabled(),this._checkScrollingControls(),this._updateTabScrollPosition()}get focusIndex(){return this._keyManager?this._keyManager.activeItemIndex:0}set focusIndex(t){!this._isValidIndex(t)||this.focusIndex===t||!this._keyManager||this._keyManager.setActiveItem(t)}_isValidIndex(t){return this._items?!!this._items.toArray()[t]:!0}_setTabFocus(t){if(this._showPaginationControls&&this._scrollToLabel(t),this._items&&this._items.length){this._items.toArray()[t].focus();let e=this._tabListContainer.nativeElement;this._getLayoutDirection()==`ltr`?e.scrollLeft=0:e.scrollLeft=e.scrollWidth-e.offsetWidth}}_getLayoutDirection(){return this._dir&&this._dir.value===`rtl`?`rtl`:`ltr`}_updateTabScrollPosition(){if(this.disablePagination)return;let t=this.scrollDistance,e=this._getLayoutDirection()===`ltr`?-t:t;this._tabList.nativeElement.style.transform=`translateX(${Math.round(e)}px)`,(this._platform.TRIDENT||this._platform.EDGE)&&(this._tabListContainer.nativeElement.scrollLeft=0)}get scrollDistance(){return this._scrollDistance}set scrollDistance(t){this._scrollTo(t)}_scrollHeader(t){let e=this._tabListContainer.nativeElement.offsetWidth,n=(t==`before`?-1:1)*e/3;return this._scrollTo(this._scrollDistance+n)}_handlePaginatorClick(t){this._stopInterval(),this._scrollHeader(t)}_scrollToLabel(t){if(this.disablePagination)return;let e=this._items?this._items.toArray()[t]:null;if(!e)return;let n=this._tabListContainer.nativeElement.offsetWidth,{offsetLeft:i,offsetWidth:s}=e.elementRef.nativeElement,u,f;this._getLayoutDirection()==`ltr`?(u=i,f=u+s):(f=this._tabListInner.nativeElement.offsetWidth-i,u=f-s);let v=this.scrollDistance,d=this.scrollDistance+n;u<v?this.scrollDistance-=v-u:f>d&&(this.scrollDistance+=Math.min(f-d,u-v))}_checkPaginationEnabled(){if(this.disablePagination)this._showPaginationControls=!1;else{let n=this._tabListInner.nativeElement.scrollWidth-this._elementRef.nativeElement.offsetWidth>=5;n||(this.scrollDistance=0),n!==this._showPaginationControls&&(this._showPaginationControls=n,this._changeDetectorRef.markForCheck())}}_checkScrollingControls(){this.disablePagination?this._disableScrollAfter=this._disableScrollBefore=!0:(this._disableScrollBefore=this.scrollDistance==0,this._disableScrollAfter=this.scrollDistance==this._getMaxScrollDistance(),this._changeDetectorRef.markForCheck())}_getMaxScrollDistance(){return this._tabListInner.nativeElement.scrollWidth-this._tabListContainer.nativeElement.offsetWidth||0}_alignInkBarToSelectedTab(){let t=this._items&&this._items.length?this._items.toArray()[this.selectedIndex]:null,e=t?t.elementRef.nativeElement:null;e?this._inkBar.alignToElement(e):this._inkBar.hide()}_stopInterval(){this._stopScrolling.next()}_handlePaginatorPress(t,e){e&&e.button!=null&&e.button!==0||(this._stopInterval(),bt(Se,De).pipe(hm$1(nm(this._stopScrolling,this._destroyed))).subscribe(()=>{let{maxScrollDistance:n,distance:i}=this._scrollHeader(t);(i===0||i>=n)&&this._stopInterval()}))}_scrollTo(t){if(this.disablePagination)return{maxScrollDistance:0,distance:0};let e=this._getMaxScrollDistance();return this._scrollDistance=Math.max(0,Math.min(e,t)),this._scrollDistanceChanged=!0,this._checkScrollingControls(),{maxScrollDistance:e,distance:this._scrollDistance}}static ɵfac=function(e){return new(e||a)};static ɵdir=nD({type:a,inputs:{disablePagination:[2,`disablePagination`,`disablePagination`,sj],selectedIndex:[2,`selectedIndex`,`selectedIndex`,aj]},outputs:{selectFocusedIndex:`selectFocusedIndex`,indexFocused:`indexFocused`}})}return a})();var Pe=(()=>{class a extends Me{_items;_tabListContainer;_tabList;_tabListInner;_nextPaginator;_previousPaginator;_inkBar;ariaLabel;ariaLabelledby;disableRipple=!1;ngAfterContentInit(){this._inkBar=new kt(this._items),super.ngAfterContentInit()}_itemSelected(t){t.preventDefault()}static ɵfac=(()=>{let t;return function(n){return(t||(t=Hy(a)))(n||a)}})();static ɵcmp=(function(){let t=[`tabListContainer`],e=[`tabList`],n=[`tabListInner`],i=[`nextPaginator`],s=[`previousPaginator`];return KE({type:a,selectors:[[`mat-tab-header`]],contentQueries:function(v,d,r){if(v&1&&$h(r,ue,4),v&2){let c;yw(c=vw())&&(d._items=c)}},viewQuery:function(v,d){if(v&1&&Uh(t,7)(e,7)(n,7)(i,5)(s,5),v&2){let r;yw(r=vw())&&(d._tabListContainer=r.first),yw(r=vw())&&(d._tabList=r.first),yw(r=vw())&&(d._tabListInner=r.first),yw(r=vw())&&(d._nextPaginator=r.first),yw(r=vw())&&(d._previousPaginator=r.first)}},hostAttrs:[1,`mat-mdc-tab-header`],hostVars:4,hostBindings:function(v,d){v&2&&Zh(`mat-mdc-tab-header-pagination-controls-enabled`,d._showPaginationControls)(`mat-mdc-tab-header-rtl`,d._getLayoutDirection()==`rtl`)},inputs:{ariaLabel:[0,`aria-label`,`ariaLabel`],ariaLabelledby:[0,`aria-labelledby`,`ariaLabelledby`],disableRipple:[2,`disableRipple`,`disableRipple`,sj]},features:[Dh],ngContentSelectors:[`*`],decls:13,vars:10,consts:[[`previousPaginator`,``],[`tabListContainer`,``],[`tabList`,``],[`tabListInner`,``],[`nextPaginator`,``],[`mat-ripple`,``,1,`mat-mdc-tab-header-pagination`,`mat-mdc-tab-header-pagination-before`,3,`click`,`mousedown`,`touchend`,`matRippleDisabled`],[1,`mat-mdc-tab-header-pagination-chevron`],[1,`mat-mdc-tab-label-container`,3,`keydown`],[`role`,`tablist`,1,`mat-mdc-tab-list`,3,`cdkObserveContent`],[1,`mat-mdc-tab-labels`],[`mat-ripple`,``,1,`mat-mdc-tab-header-pagination`,`mat-mdc-tab-header-pagination-after`,3,`mousedown`,`click`,`touchend`,`matRippleDisabled`]],template:function(v,d){v&1&&(hw(),xi(0,`div`,5,0),Hh(`click`,function(){return d._handlePaginatorClick(`before`)})(`mousedown`,function(c){return d._handlePaginatorPress(`before`,c)})(`touchend`,function(){return d._stopInterval()}),Lh(2,`div`,6),hl(),xi(3,`div`,7,1),Hh(`keydown`,function(c){return d._handleKeydown(c)}),xi(5,`div`,8,2),Hh(`cdkObserveContent`,function(){return d._onContentChanges()}),xi(7,`div`,9,3),gw(9),hl()()(),xi(10,`div`,10,4),Hh(`mousedown`,function(c){return d._handlePaginatorPress(`after`,c)})(`click`,function(){return d._handlePaginatorClick(`after`)})(`touchend`,function(){return d._stopInterval()}),Lh(12,`div`,6),hl()),v&2&&(Zh(`mat-mdc-tab-header-pagination-disabled`,d._disableScrollBefore),kh(`matRippleDisabled`,d._disableScrollBefore||d.disableRipple),EI(3),Zh(`_mat-animation-noopable`,d._animationsDisabled),EI(2),Oh(`aria-label`,d.ariaLabel||null)(`aria-labelledby`,d.ariaLabelledby||null),EI(5),Zh(`mat-mdc-tab-header-pagination-disabled`,d._disableScrollAfter),kh(`matRippleDisabled`,d._disableScrollAfter||d.disableRipple))},dependencies:[ng,zp],styles:[`.mat-mdc-tab-header {
  display: flex;
  overflow: hidden;
  position: relative;
  flex-shrink: 0;
}

.mdc-tab-indicator .mdc-tab-indicator__content {
  transition-duration: var(--%NS%mat-tab-header-animation-duration, 250ms);
}

.mat-mdc-tab-header-pagination {
  -webkit-user-select: none;
  user-select: none;
  position: relative;
  display: none;
  justify-content: center;
  align-items: center;
  min-width: 32px;
  cursor: pointer;
  z-index: 2;
  -webkit-tap-highlight-color: transparent;
  touch-action: none;
  box-sizing: content-box;
  outline: 0;
}
.mat-mdc-tab-header-pagination::-moz-focus-inner {
  border: 0;
}
.mat-mdc-tab-header-pagination .mat-ripple-element {
  opacity: 0.12;
  background-color: var(--%NS%mat-tab-inactive-ripple-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-tab-header-pagination-controls-enabled .mat-mdc-tab-header-pagination {
  display: flex;
}

.mat-mdc-tab-header-pagination-before,
.mat-mdc-tab-header-rtl .mat-mdc-tab-header-pagination-after {
  padding-left: 4px;
}
.mat-mdc-tab-header-pagination-before .mat-mdc-tab-header-pagination-chevron,
.mat-mdc-tab-header-rtl .mat-mdc-tab-header-pagination-after .mat-mdc-tab-header-pagination-chevron {
  transform: rotate(-135deg);
}

.mat-mdc-tab-header-rtl .mat-mdc-tab-header-pagination-before,
.mat-mdc-tab-header-pagination-after {
  padding-right: 4px;
}
.mat-mdc-tab-header-rtl .mat-mdc-tab-header-pagination-before .mat-mdc-tab-header-pagination-chevron,
.mat-mdc-tab-header-pagination-after .mat-mdc-tab-header-pagination-chevron {
  transform: rotate(45deg);
}

.mat-mdc-tab-header-pagination-chevron {
  border-style: solid;
  border-width: 2px 2px 0 0;
  height: 8px;
  width: 8px;
  border-color: var(--%NS%mat-tab-pagination-icon-color, var(--%NS%mat-sys-on-surface));
}

.mat-mdc-tab-header-pagination-disabled {
  box-shadow: none;
  cursor: default;
  pointer-events: none;
}
.mat-mdc-tab-header-pagination-disabled .mat-mdc-tab-header-pagination-chevron {
  opacity: 0.4;
}

.mat-mdc-tab-list {
  flex-grow: 1;
  position: relative;
  transition: transform 500ms cubic-bezier(0.35, 0, 0.25, 1);
}
._mat-animation-noopable .mat-mdc-tab-list {
  transition: none;
}

.mat-mdc-tab-label-container {
  display: flex;
  flex-grow: 1;
  overflow: hidden;
  z-index: 1;
  border-bottom-style: solid;
  border-bottom-width: var(--%NS%mat-tab-divider-height, 1px);
  border-bottom-color: var(--%NS%mat-tab-divider-color, var(--%NS%mat-sys-surface-variant));
}
.mat-mdc-tab-group-inverted-header .mat-mdc-tab-label-container {
  border-bottom: none;
  border-top-style: solid;
  border-top-width: var(--%NS%mat-tab-divider-height, 1px);
  border-top-color: var(--%NS%mat-tab-divider-color, var(--%NS%mat-sys-surface-variant));
}

.mat-mdc-tab-labels {
  display: flex;
  flex: 1 0 auto;
}
[mat-align-tabs=center] > .mat-mdc-tab-header .mat-mdc-tab-labels {
  justify-content: center;
}
[mat-align-tabs=end] > .mat-mdc-tab-header .mat-mdc-tab-labels {
  justify-content: flex-end;
}
.cdk-drop-list .mat-mdc-tab-labels, .mat-mdc-tab-labels.cdk-drop-list {
  min-height: var(--%NS%mat-tab-container-height, 48px);
}

.mat-mdc-tab::before {
  margin: 5px;
}
@media (forced-colors: active) {
  .mat-mdc-tab[aria-disabled=true] {
    color: GrayText;
  }
}
`],encapsulation:2,changeDetection:1})})()}return a})();var Le=new A$1(`MAT_TABS_CONFIG`);var be=(()=>{class a extends Ne{_host=E(Ct);_ngZone=E(ge);_centeringSub=V.EMPTY;_leavingSub=V.EMPTY;ngOnInit(){super.ngOnInit(),this._centeringSub=this._host._beforeCentering.pipe(pu(this._host._isCenterPosition())).subscribe(t=>{this._host._content&&t&&!this.hasAttached()&&this._ngZone.run(()=>{Promise.resolve().then(),this.attach(this._host._content)})}),this._leavingSub=this._host._afterLeavingCenter.subscribe(()=>{this._host.preserveContent||this._ngZone.run(()=>this.detach())})}ngOnDestroy(){super.ngOnDestroy(),this._centeringSub.unsubscribe(),this._leavingSub.unsubscribe()}static ɵfac=(()=>{let t;return function(n){return(t||(t=Hy(a)))(n||a)}})();static ɵdir=nD({type:a,selectors:[[``,`matTabBodyHost`,``]],features:[Dh]})}return a})();var Ct=(()=>{class a{_elementRef=E(Fr);_dir=E(vt,{optional:!0});_ngZone=E(ge);_injector=E(ee);_renderer=E(rc);_diAnimationsDisabled=_t();_eventCleanups;_initialized=!1;_fallbackTimer;_positionIndex;_dirChangeSubscription=V.EMPTY;_position;_previousPosition;_onCentering=new ze;_beforeCentering=new ze;_afterLeavingCenter=new ze;_onCentered=new ze(!0);_portalHost;_contentElement;_content;animationDuration=`500ms`;preserveContent=!1;set position(t){this._positionIndex=t,this._computePositionAnimationState()}constructor(){if(this._dir){let t=E(oj);this._dirChangeSubscription=this._dir.change.subscribe(e=>{this._computePositionAnimationState(e),t.markForCheck()})}}ngOnInit(){this._bindTransitionEvents(),this._position===`center`&&(this._setActiveClass(!0),tI(()=>this._onCentering.emit(this._elementRef.nativeElement.clientHeight),{injector:this._injector})),this._initialized=!0}ngOnDestroy(){clearTimeout(this._fallbackTimer),this._eventCleanups?.forEach(t=>t()),this._dirChangeSubscription.unsubscribe()}_bindTransitionEvents(){this._ngZone.runOutsideAngular(()=>{let t=this._elementRef.nativeElement,e=n=>{n.target===this._contentElement?.nativeElement&&(this._elementRef.nativeElement.classList.remove(`mat-tab-body-animating`),n.type===`transitionend`&&this._transitionDone())};this._eventCleanups=[this._renderer.listen(t,`transitionstart`,n=>{n.target===this._contentElement?.nativeElement&&(this._elementRef.nativeElement.classList.add(`mat-tab-body-animating`),this._transitionStarted())}),this._renderer.listen(t,`transitionend`,e),this._renderer.listen(t,`transitioncancel`,e)]})}_transitionStarted(){clearTimeout(this._fallbackTimer);let t=this._position===`center`;this._beforeCentering.emit(t),t&&this._onCentering.emit(this._elementRef.nativeElement.clientHeight)}_transitionDone(){this._position===`center`?this._onCentered.emit():this._previousPosition===`center`&&this._afterLeavingCenter.emit()}_setActiveClass(t){this._elementRef.nativeElement.classList.toggle(`mat-mdc-tab-body-active`,t)}_getLayoutDirection(){return this._dir&&this._dir.value===`rtl`?`rtl`:`ltr`}_isCenterPosition(){return this._positionIndex===0}_computePositionAnimationState(t=this._getLayoutDirection()){this._previousPosition=this._position,this._positionIndex<0?this._position=t==`ltr`?`left`:`right`:this._positionIndex>0?this._position=t==`ltr`?`right`:`left`:this._position=`center`,this._animationsDisabled()?this._simulateTransitionEvents():this._initialized&&(this._position===`center`||this._previousPosition===`center`)&&(clearTimeout(this._fallbackTimer),this._fallbackTimer=this._ngZone.runOutsideAngular(()=>setTimeout(()=>this._simulateTransitionEvents(),100)))}_simulateTransitionEvents(){this._transitionStarted(),tI(()=>this._transitionDone(),{injector:this._injector})}_animationsDisabled(){return this._diAnimationsDisabled||this.animationDuration===`0ms`||this.animationDuration===`0s`}static ɵfac=function(e){return new(e||a)};static ɵcmp=(function(){let t=[`content`];function e(n,i){}return KE({type:a,selectors:[[`mat-tab-body`]],viewQuery:function(i,s){if(i&1&&Uh(be,5)(t,5),i&2){let u;yw(u=vw())&&(s._portalHost=u.first),yw(u=vw())&&(s._contentElement=u.first)}},hostAttrs:[1,`mat-mdc-tab-body`],hostVars:1,hostBindings:function(i,s){i&2&&Oh(`inert`,s._position===`center`?null:``)},inputs:{_content:[0,`content`,`_content`],animationDuration:`animationDuration`,preserveContent:`preserveContent`,position:`position`},outputs:{_onCentering:`_onCentering`,_beforeCentering:`_beforeCentering`,_onCentered:`_onCentered`},decls:3,vars:6,consts:[[`content`,``],[`cdkScrollable`,``,1,`mat-mdc-tab-body-content`],[`matTabBodyHost`,``]],template:function(i,s){i&1&&(xi(0,`div`,1,0),bh(2,e,0,0,`ng-template`,2),hl()),i&2&&Zh(`mat-tab-body-content-left`,s._position===`left`)(`mat-tab-body-content-right`,s._position===`right`)(`mat-tab-body-content-can-animate`,s._position===`center`||s._previousPosition===`center`)},dependencies:[be,ke$1],styles:[`.mat-mdc-tab-body {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  display: block;
  overflow: hidden;
  outline: 0;
  flex-basis: 100%;
}
.mat-mdc-tab-body.mat-mdc-tab-body-active {
  position: relative;
  overflow-x: hidden;
  overflow-y: auto;
  z-index: 1;
  flex-grow: 1;
}
.mat-mdc-tab-group.mat-mdc-tab-group-dynamic-height .mat-mdc-tab-body.mat-mdc-tab-body-active {
  overflow-y: hidden;
}

.mat-mdc-tab-body-content {
  height: 100%;
  overflow: auto;
  transform: none;
  visibility: hidden;
}
.mat-tab-body-animating > .mat-mdc-tab-body-content, .mat-mdc-tab-body-active > .mat-mdc-tab-body-content {
  visibility: visible;
}
.mat-tab-body-animating > .mat-mdc-tab-body-content {
  min-height: 1px;
}
.mat-mdc-tab-group-dynamic-height .mat-mdc-tab-body-content {
  overflow: hidden;
}

.mat-tab-body-content-can-animate {
  transition: transform var(--%NS%mat-tab-body-animation-duration) 1ms cubic-bezier(0.35, 0, 0.25, 1);
}
.mat-mdc-tab-body-wrapper._mat-animation-noopable .mat-tab-body-content-can-animate {
  transition: none;
}

.mat-tab-body-content-left {
  transform: translate3d(-100%, 0, 0);
}

.mat-tab-body-content-right {
  transform: translate3d(100%, 0, 0);
}
`],encapsulation:2,changeDetection:1})})()}return a})();var _e=(()=>{class a{_elementRef=E(Fr);_changeDetectorRef=E(oj);_ngZone=E(ge);_tabsSubscription=V.EMPTY;_tabLabelSubscription=V.EMPTY;_tabBodySubscription=V.EMPTY;_diAnimationsDisabled=_t();_bodyAnimationDuration;_headerAnimationDuration;_allTabs;_tabBodies;_tabBodyWrapper;_tabHeader;_tabs=new vi;_indexToSelect=0;_lastFocusedTabIndex=null;_tabBodyWrapperHeight=0;color;get fitInkBarToContent(){return this._fitInkBarToContent}set fitInkBarToContent(t){this._fitInkBarToContent=t,this._changeDetectorRef.markForCheck()}_fitInkBarToContent=!1;stretchTabs=!0;alignTabs=null;dynamicHeight=!1;get selectedIndex(){return this._selectedIndex}set selectedIndex(t){this._indexToSelect=isNaN(t)?null:t}_selectedIndex=null;headerPosition=`above`;get animationDuration(){return this._animationDuration}set animationDuration(t){this._animationDuration=t,t&&typeof t==`object`?(this._bodyAnimationDuration=xt(t.body),this._headerAnimationDuration=xt(t.header)):this._headerAnimationDuration=this._bodyAnimationDuration=xt(t)}_animationDuration;get contentTabIndex(){return this._contentTabIndex}set contentTabIndex(t){this._contentTabIndex=isNaN(t)?null:t}_contentTabIndex=null;disablePagination=!1;disableRipple=!1;preserveContent=!1;get backgroundColor(){return this._backgroundColor}set backgroundColor(t){let e=this._elementRef.nativeElement.classList;e.remove(`mat-tabs-with-background`,`mat-background-${this.backgroundColor}`),t&&e.add(`mat-tabs-with-background`,`mat-background-${t}`),this._backgroundColor=t}_backgroundColor;ariaLabel;ariaLabelledby;selectedIndexChange=new ze;focusChange=new ze;animationDone=new ze;selectedTabChange=new ze(!0);_groupId;_isServer=!E(A).isBrowser;constructor(){let t=E(Le,{optional:!0});this._groupId=E(it).getId(`mat-tab-group-`),this.animationDuration=t&&t.animationDuration?t.animationDuration:`500ms`,this.disablePagination=t&&t.disablePagination!=null?t.disablePagination:!1,this.dynamicHeight=t&&t.dynamicHeight!=null?t.dynamicHeight:!1,t?.contentTabIndex!=null&&(this.contentTabIndex=t.contentTabIndex),this.preserveContent=!!t?.preserveContent,this.fitInkBarToContent=t&&t.fitInkBarToContent!=null?t.fitInkBarToContent:!1,this.stretchTabs=t&&t.stretchTabs!=null?t.stretchTabs:!0,this.alignTabs=t&&t.alignTabs!=null?t.alignTabs:null}ngAfterContentChecked(){let t=this._indexToSelect=this._clampTabIndex(this._indexToSelect);if(this._selectedIndex!=t){let e=this._selectedIndex==null;if(!e){this.selectedTabChange.emit(this._createChangeEvent(t));let n=this._tabBodyWrapper.nativeElement;n.style.minHeight=n.clientHeight+`px`}Promise.resolve().then(()=>{this._tabs.forEach((n,i)=>n.isActive=i===t),e||(this.selectedIndexChange.emit(t),this._tabBodyWrapper.nativeElement.style.minHeight=``)})}this._tabs.forEach((e,n)=>{e.position=n-t,this._selectedIndex!=null&&e.position==0&&!e.origin&&(e.origin=t-this._selectedIndex)}),this._selectedIndex!==t&&(this._selectedIndex=t,this._lastFocusedTabIndex=null,this._changeDetectorRef.markForCheck())}ngAfterContentInit(){this._subscribeToAllTabChanges(),this._subscribeToTabLabels(),this._tabsSubscription=this._tabs.changes.subscribe(()=>{let t=this._clampTabIndex(this._indexToSelect);if(t===this._selectedIndex){let e=this._tabs.toArray(),n;for(let i=0;i<e.length;i++)if(e[i].isActive){this._indexToSelect=this._selectedIndex=i,this._lastFocusedTabIndex=null,n=e[i];break}!n&&e[t]&&Promise.resolve().then(()=>{e[t].isActive=!0,this.selectedTabChange.emit(this._createChangeEvent(t))})}this._changeDetectorRef.markForCheck()})}ngAfterViewInit(){this._tabBodySubscription=this._tabBodies.changes.subscribe(()=>this._bodyCentered(!0))}_subscribeToAllTabChanges(){this._allTabs.changes.pipe(pu(this._allTabs)).subscribe(t=>{this._tabs.reset(t.filter(e=>e._closestTabGroup===this||!e._closestTabGroup)),this._tabs.notifyOnChanges()})}ngOnDestroy(){this._tabs.destroy(),this._tabsSubscription.unsubscribe(),this._tabLabelSubscription.unsubscribe(),this._tabBodySubscription.unsubscribe()}realignInkBar(){this._tabHeader&&this._tabHeader._alignInkBarToSelectedTab()}updatePagination(){this._tabHeader&&this._tabHeader.updatePagination()}focusTab(t){let e=this._tabHeader;e&&(e.focusIndex=t)}_focusChanged(t){this._lastFocusedTabIndex=t,this.focusChange.emit(this._createChangeEvent(t))}_createChangeEvent(t){let e=new Tt;return e.index=t,this._tabs&&this._tabs.length&&(e.tab=this._tabs.toArray()[t]),e}_subscribeToTabLabels(){this._tabLabelSubscription&&this._tabLabelSubscription.unsubscribe(),this._tabLabelSubscription=nm(...this._tabs.map(t=>t._stateChanges)).subscribe(()=>this._changeDetectorRef.markForCheck())}_clampTabIndex(t){return Math.min(this._tabs.length-1,Math.max(t||0,0))}_getTabLabelId(t,e){return t.id||`${this._groupId}-label-${e}`}_getTabContentId(t){return`${this._groupId}-content-${t}`}_setTabBodyWrapperHeight(t){if(!this.dynamicHeight||!this._tabBodyWrapperHeight){this._tabBodyWrapperHeight=t;return}let e=this._tabBodyWrapper.nativeElement;e.style.height=this._tabBodyWrapperHeight+`px`,this._tabBodyWrapper.nativeElement.offsetHeight&&(e.style.height=t+`px`)}_removeTabBodyWrapperHeight(){let t=this._tabBodyWrapper.nativeElement;this._tabBodyWrapperHeight=t.clientHeight,t.style.height=``,this._ngZone.run(()=>this.animationDone.emit())}_handleClick(t,e,n){e.focusIndex=n,t.disabled||(this.selectedIndex=n)}_getTabIndex(t){return t===(this._lastFocusedTabIndex??this.selectedIndex)?0:-1}_tabFocusChanged(t,e){t&&t!==`mouse`&&t!==`touch`&&(this._tabHeader.focusIndex=e)}_bodyCentered(t){t&&this._tabBodies?.forEach((e,n)=>e._setActiveClass(n===this._selectedIndex))}_bodyAnimationsDisabled(){return this._diAnimationsDisabled||this._bodyAnimationDuration===`0`||this._bodyAnimationDuration===`0ms`}static ɵfac=function(e){return new(e||a)};static ɵcmp=(function(){let t=[`tabBodyWrapper`],e=[`tabHeader`],n=[`*`];function i(r,c){}function s(r,c){if(r&1&&bh(0,i,0,0,`ng-template`,12),r&2){let o=fw().$implicit;kh(`cdkPortalOutlet`,o.templateLabel)}}function u(r,c){if(r&1&&$w(0),r&2){let o=fw().$implicit;tg(o.textLabel)}}function f(r,c){if(r&1){let o=uw();xi(0,`div`,7,2),Hh(`click`,function(){let m=Xu(o),y=m.$implicit,ct=m.$index,ge=fw(),fe=Ew(1);return ed(ge._handleClick(y,fe,ct))})(`cdkFocusChange`,function(m){let y=Xu(o).$index,ct=fw();return ed(ct._tabFocusChanged(m,y))}),Lh(2,`span`,8)(3,`div`,9),xi(4,`span`,10)(5,`span`,11),JD(6,s,1,1,null,12)(7,u,1,1),hl()()()}if(r&2){let o=c.$implicit,b=c.$index,m=Ew(1),y=fw();Aw(o.labelClass),Zh(`mdc-tab--active`,y.selectedIndex===b),kh(`id`,y._getTabLabelId(o,b))(`disabled`,o.disabled)(`fitInkBarToContent`,y.fitInkBarToContent),Oh(`tabIndex`,y._getTabIndex(b))(`aria-posinset`,b+1)(`aria-setsize`,y._tabs.length)(`aria-controls`,y._getTabContentId(b))(`aria-selected`,y.selectedIndex===b)(`aria-label`,o.ariaLabel||null)(`aria-labelledby`,!o.ariaLabel&&o.ariaLabelledby?o.ariaLabelledby:null),EI(3),kh(`matRippleTrigger`,m)(`matRippleDisabled`,o.disabled||y.disableRipple),EI(3),ew(o.templateLabel?6:7)}}function v(r,c){r&1&&gw(0)}function d(r,c){if(r&1){let o=uw();xi(0,`mat-tab-body`,13),Hh(`_onCentered`,function(){Xu(o);let m=fw();return ed(m._removeTabBodyWrapperHeight())})(`_onCentering`,function(m){Xu(o);let y=fw();return ed(y._setTabBodyWrapperHeight(m))})(`_beforeCentering`,function(m){Xu(o);let y=fw();return ed(y._bodyCentered(m))}),hl()}if(r&2){let o=c.$implicit,b=c.$index,m=fw();Aw(o.bodyClass),kh(`id`,m._getTabContentId(b))(`content`,o.content)(`position`,o.position)(`animationDuration`,m._bodyAnimationDuration)(`preserveContent`,m.preserveContent),Oh(`tabindex`,m.contentTabIndex!=null&&m.selectedIndex===b?m.contentTabIndex:null)(`aria-labelledby`,m._getTabLabelId(o,b))(`aria-hidden`,m.selectedIndex!==b)}}return KE({type:a,selectors:[[`mat-tab-group`]],contentQueries:function(c,o,b){if(c&1&&$h(b,wt,5),c&2){let m;yw(m=vw())&&(o._allTabs=m)}},viewQuery:function(c,o){if(c&1&&Uh(t,5)(e,5)(Ct,5),c&2){let b;yw(b=vw())&&(o._tabBodyWrapper=b.first),yw(b=vw())&&(o._tabHeader=b.first),yw(b=vw())&&(o._tabBodies=b)}},hostAttrs:[1,`mat-mdc-tab-group`],hostVars:13,hostBindings:function(c,o){c&2&&(Oh(`mat-align-tabs`,o.alignTabs),Aw(`mat-`+(o.color||`primary`)),Qh(`--%NS%mat-tab-body-animation-duration`,o._bodyAnimationDuration)(`--%NS%mat-tab-header-animation-duration`,o._headerAnimationDuration),Zh(`mat-mdc-tab-group-dynamic-height`,o.dynamicHeight)(`mat-mdc-tab-group-inverted-header`,o.headerPosition===`below`)(`mat-mdc-tab-group-stretch-tabs`,o.stretchTabs))},inputs:{color:`color`,fitInkBarToContent:[2,`fitInkBarToContent`,`fitInkBarToContent`,sj],stretchTabs:[2,`mat-stretch-tabs`,`stretchTabs`,sj],alignTabs:[0,`mat-align-tabs`,`alignTabs`],dynamicHeight:[2,`dynamicHeight`,`dynamicHeight`,sj],selectedIndex:[2,`selectedIndex`,`selectedIndex`,aj],headerPosition:`headerPosition`,animationDuration:`animationDuration`,contentTabIndex:[2,`contentTabIndex`,`contentTabIndex`,aj],disablePagination:[2,`disablePagination`,`disablePagination`,sj],disableRipple:[2,`disableRipple`,`disableRipple`,sj],preserveContent:[2,`preserveContent`,`preserveContent`,sj],backgroundColor:`backgroundColor`,ariaLabel:[0,`aria-label`,`ariaLabel`],ariaLabelledby:[0,`aria-labelledby`,`ariaLabelledby`]},outputs:{selectedIndexChange:`selectedIndexChange`,focusChange:`focusChange`,animationDone:`animationDone`,selectedTabChange:`selectedTabChange`},exportAs:[`matTabGroup`],features:[Zw([{provide:he,useExisting:a}])],ngContentSelectors:n,decls:9,vars:8,consts:[[`tabHeader`,``],[`tabBodyWrapper`,``],[`tabNode`,``],[3,`indexFocused`,`selectFocusedIndex`,`selectedIndex`,`disableRipple`,`disablePagination`,`aria-label`,`aria-labelledby`],[`role`,`tab`,`matTabLabelWrapper`,``,`cdkMonitorElementFocus`,``,1,`mdc-tab`,`mat-mdc-tab`,`mat-focus-indicator`,3,`id`,`mdc-tab--active`,`class`,`disabled`,`fitInkBarToContent`],[1,`mat-mdc-tab-body-wrapper`],[`role`,`tabpanel`,3,`id`,`class`,`content`,`position`,`animationDuration`,`preserveContent`],[`role`,`tab`,`matTabLabelWrapper`,``,`cdkMonitorElementFocus`,``,1,`mdc-tab`,`mat-mdc-tab`,`mat-focus-indicator`,3,`click`,`cdkFocusChange`,`id`,`disabled`,`fitInkBarToContent`],[1,`mdc-tab__ripple`],[`mat-ripple`,``,1,`mat-mdc-tab-ripple`,3,`matRippleTrigger`,`matRippleDisabled`],[1,`mdc-tab__content`],[1,`mdc-tab__text-label`],[3,`cdkPortalOutlet`],[`role`,`tabpanel`,3,`_onCentered`,`_onCentering`,`_beforeCentering`,`id`,`content`,`position`,`animationDuration`,`preserveContent`]],template:function(c,o){c&1&&(hw(),xi(0,`mat-tab-header`,3,0),Hh(`indexFocused`,function(m){return o._focusChanged(m)})(`selectFocusedIndex`,function(m){return o.selectedIndex=m}),rw(2,f,8,17,`div`,4,nw),hl(),JD(4,v,1,0),xi(5,`div`,5,1),rw(7,d,1,10,`mat-tab-body`,6,nw),hl()),c&2&&(kh(`selectedIndex`,o.selectedIndex||0)(`disableRipple`,o.disableRipple)(`disablePagination`,o.disablePagination),Rh(`aria-label`,o.ariaLabel)(`aria-labelledby`,o.ariaLabelledby),EI(2),ow(o._tabs),EI(2),ew(o._isServer?4:-1),EI(),Zh(`_mat-animation-noopable`,o._bodyAnimationsDisabled()),EI(2),ow(o._tabs))},dependencies:[Pe,ue,Ns,ng,Ne,Ct],styles:[`.mdc-tab {
  min-width: 90px;
  padding: 0 24px;
  display: flex;
  flex: 1 0 auto;
  justify-content: center;
  box-sizing: border-box;
  border: none;
  outline: none;
  text-align: center;
  white-space: nowrap;
  cursor: pointer;
  z-index: 1;
  touch-action: manipulation;
}

.mdc-tab__content {
  display: flex;
  align-items: center;
  justify-content: center;
  height: inherit;
  pointer-events: none;
}

.mdc-tab__text-label {
  transition: 150ms color linear;
  display: inline-block;
  line-height: 1;
  z-index: 2;
}

.mdc-tab--active .mdc-tab__text-label {
  transition-delay: 100ms;
}

._mat-animation-noopable .mdc-tab__text-label {
  transition: none;
}

.mdc-tab-indicator {
  display: flex;
  position: absolute;
  top: 0;
  left: 0;
  justify-content: center;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 1;
}

.mdc-tab-indicator__content {
  transition: var(--%NS%mat-tab-header-animation-duration, 250ms) transform cubic-bezier(0.4, 0, 0.2, 1);
  transform-origin: left;
  opacity: 0;
}

.mdc-tab-indicator__content--underline {
  align-self: flex-end;
  box-sizing: border-box;
  width: 100%;
  border-top-style: solid;
}

.mdc-tab-indicator--active .mdc-tab-indicator__content {
  opacity: 1;
}

._mat-animation-noopable .mdc-tab-indicator__content, .mdc-tab-indicator--no-transition .mdc-tab-indicator__content {
  transition: none;
}

.mat-mdc-tab-ripple.mat-mdc-tab-ripple {
  position: absolute;
  top: 0;
  left: 0;
  bottom: 0;
  right: 0;
  pointer-events: none;
}

.mat-mdc-tab {
  -webkit-tap-highlight-color: transparent;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-decoration: none;
  background: none;
  height: var(--%NS%mat-tab-container-height, 48px);
  font-family: var(--%NS%mat-tab-label-text-font, var(--%NS%mat-sys-title-small-font));
  font-size: var(--%NS%mat-tab-label-text-size, var(--%NS%mat-sys-title-small-size));
  letter-spacing: var(--%NS%mat-tab-label-text-tracking, var(--%NS%mat-sys-title-small-tracking));
  line-height: var(--%NS%mat-tab-label-text-line-height, var(--%NS%mat-sys-title-small-line-height));
  font-weight: var(--%NS%mat-tab-label-text-weight, var(--%NS%mat-sys-title-small-weight));
}
.mat-mdc-tab.mdc-tab {
  flex-grow: 0;
}
.mat-mdc-tab .mdc-tab-indicator__content--underline {
  border-color: var(--%NS%mat-tab-active-indicator-color, var(--%NS%mat-sys-primary));
  border-top-width: var(--%NS%mat-tab-active-indicator-height, 2px);
  border-radius: var(--%NS%mat-tab-active-indicator-shape, 0);
}
.mat-mdc-tab:hover .mdc-tab__text-label {
  color: var(--%NS%mat-tab-inactive-hover-label-text-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-tab:focus .mdc-tab__text-label {
  color: var(--%NS%mat-tab-inactive-focus-label-text-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-tab.mdc-tab--active .mdc-tab__text-label {
  color: var(--%NS%mat-tab-active-label-text-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-tab.mdc-tab--active .mdc-tab__ripple::before,
.mat-mdc-tab.mdc-tab--active .mat-ripple-element {
  background-color: var(--%NS%mat-tab-active-ripple-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-tab.mdc-tab--%NS%active:hover .mdc-tab__text-label {
  color: var(--%NS%mat-tab-active-hover-label-text-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-tab.mdc-tab--%NS%active:hover .mdc-tab-indicator__content--underline {
  border-color: var(--%NS%mat-tab-active-hover-indicator-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-tab.mdc-tab--%NS%active:focus .mdc-tab__text-label {
  color: var(--%NS%mat-tab-active-focus-label-text-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-tab.mdc-tab--%NS%active:focus .mdc-tab-indicator__content--underline {
  border-color: var(--%NS%mat-tab-active-focus-indicator-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-tab.mat-mdc-tab-disabled {
  opacity: 0.4;
  pointer-events: none;
}
.mat-mdc-tab.mat-mdc-tab-disabled .mdc-tab__content {
  pointer-events: none;
}
.mat-mdc-tab.mat-mdc-tab-disabled .mdc-tab__ripple::before,
.mat-mdc-tab.mat-mdc-tab-disabled .mat-ripple-element {
  background-color: var(--%NS%mat-tab-disabled-ripple-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-tab .mdc-tab__ripple::before {
  content: "";
  display: block;
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  opacity: 0;
  pointer-events: none;
  background-color: var(--%NS%mat-tab-inactive-ripple-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-tab .mdc-tab__text-label {
  color: var(--%NS%mat-tab-inactive-label-text-color, var(--%NS%mat-sys-on-surface));
  display: inline-flex;
  align-items: center;
}
.mat-mdc-tab .mdc-tab__content {
  position: relative;
  pointer-events: auto;
}
.mat-mdc-tab:hover .mdc-tab__ripple::before {
  opacity: 0.04;
}
.mat-mdc-tab.cdk-program-focused .mdc-tab__ripple::before, .mat-mdc-tab.cdk-keyboard-focused .mdc-tab__ripple::before {
  opacity: 0.12;
}
.mat-mdc-tab .mat-ripple-element {
  opacity: 0.12;
  background-color: var(--%NS%mat-tab-inactive-ripple-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-tab-group.mat-mdc-tab-group-stretch-tabs > .mat-mdc-tab-header .mat-mdc-tab {
  flex-grow: 1;
}

.mat-mdc-tab-group {
  display: flex;
  flex-direction: column;
  max-width: 100%;
}
.mat-mdc-tab-group.mat-tabs-with-background > .mat-mdc-tab-header, .mat-mdc-tab-group.mat-tabs-with-background > .mat-mdc-tab-header-pagination {
  background-color: var(--%NS%mat-tab-background-color);
}
.mat-mdc-tab-group.mat-tabs-with-background.mat-primary > .mat-mdc-tab-header .mat-mdc-tab .mdc-tab__text-label {
  color: var(--%NS%mat-tab-foreground-color);
}
.mat-mdc-tab-group.mat-tabs-with-background.mat-primary > .mat-mdc-tab-header .mdc-tab-indicator__content--underline {
  border-color: var(--%NS%mat-tab-foreground-color);
}
.mat-mdc-tab-group.mat-tabs-with-background:not(.mat-primary) > .mat-mdc-tab-header .mat-mdc-tab:not(.mdc-tab--active) .mdc-tab__text-label {
  color: var(--%NS%mat-tab-foreground-color);
}
.mat-mdc-tab-group.mat-tabs-with-background:not(.mat-primary) > .mat-mdc-tab-header .mat-mdc-tab:not(.mdc-tab--active) .mdc-tab-indicator__content--underline {
  border-color: var(--%NS%mat-tab-foreground-color);
}
.mat-mdc-tab-group.mat-tabs-with-background > .mat-mdc-tab-header .mat-mdc-tab-header-pagination-chevron,
.mat-mdc-tab-group.mat-tabs-with-background > .mat-mdc-tab-header .mat-focus-indicator::before, .mat-mdc-tab-group.mat-tabs-with-background > .mat-mdc-tab-header-pagination .mat-mdc-tab-header-pagination-chevron,
.mat-mdc-tab-group.mat-tabs-with-background > .mat-mdc-tab-header-pagination .mat-focus-indicator::before {
  border-color: var(--%NS%mat-tab-foreground-color);
}
.mat-mdc-tab-group.mat-tabs-with-background > .mat-mdc-tab-header .mat-ripple-element, .mat-mdc-tab-group.mat-tabs-with-background > .mat-mdc-tab-header .mdc-tab__ripple::before, .mat-mdc-tab-group.mat-tabs-with-background > .mat-mdc-tab-header-pagination .mat-ripple-element, .mat-mdc-tab-group.mat-tabs-with-background > .mat-mdc-tab-header-pagination .mdc-tab__ripple::before {
  background-color: var(--%NS%mat-tab-foreground-color);
}
.mat-mdc-tab-group.mat-tabs-with-background > .mat-mdc-tab-header .mat-mdc-tab-header-pagination-chevron, .mat-mdc-tab-group.mat-tabs-with-background > .mat-mdc-tab-header-pagination .mat-mdc-tab-header-pagination-chevron {
  color: var(--%NS%mat-tab-foreground-color);
}
.mat-mdc-tab-group.mat-mdc-tab-group-inverted-header {
  flex-direction: column-reverse;
}
.mat-mdc-tab-group.mat-mdc-tab-group-inverted-header .mdc-tab-indicator__content--underline {
  align-self: flex-start;
}

.mat-mdc-tab-body-wrapper {
  position: relative;
  overflow: hidden;
  display: flex;
  transition: height 500ms cubic-bezier(0.35, 0, 0.25, 1);
}
.mat-mdc-tab-body-wrapper._mat-animation-noopable {
  transition: none !important;
  animation: none !important;
}
`],encapsulation:2,changeDetection:1})})()}return a})();var Tt=class{index;tab};var Re=(a,h)=>h.group;var Be=(a,h)=>h.name;function Ee(a,h){if(a&1&&(xi(0,`h2`),$w(1),hl()),a&2){let t=fw().$implicit;EI(),tg(t.group)}}function Ae(a,h){if(a&1&&(xi(0,`kbd`),$w(1),hl()),a&2){let t=h.$implicit;EI(),tg(t)}}function Fe(a,h){if(a&1&&(xi(0,`div`,8)(1,`dt`,9),$w(2),hl(),xi(3,`dd`),rw(4,Ae,2,1,`kbd`,null,nw),hl()()),a&2){let t=h.$implicit;EI(2),tg(t.name),EI(2),ow(t.keys)}}function He(a,h){if(a&1&&(xi(0,`section`),JD(1,Ee,2,1,`h2`),xi(2,`dl`),rw(3,Fe,6,1,`div`,8,Be),hl()()),a&2){let t=h.$implicit;EI(),ew(t.group?1:-1),EI(2),ow(t.rows)}}var Pa=(()=>{class a{static dialogConfig={autoFocus:`dialog`,panelClass:`dialog-help-panel`,width:`760px`};tab=ej(`search`);dialogRef=E(Ue);registrations=Rr();formatForDisplay=Pr();selectedIndex=tn(()=>this.tab()===`hotkeys`?1:0);sections=tn(()=>{let t=/* @__PURE__ */ new Map;for(let e of this.registrations()){let{name:n,group:i=``}=e.options.meta??{};if(!n)continue;let s=t.get(i)??/* @__PURE__ */ new Map;s.set(n,[...s.get(n)??[],this.formatForDisplay(e.hotkey)]),t.set(i,s)}return[...t].map(([e,n])=>({group:e,rows:[...n].map(([i,s])=>({name:i,keys:s}))}))});constructor(){Nr([{hotkey:`?`,callback:()=>this.dialogRef.close()}])}static ɵfac=function(e){return new(e||a)};static ɵcmp=KE({type:a,selectors:[[`dialog-help`]],inputs:{tab:[1,`tab`]},features:[Zw([Dr({scope:`help`,exclusive:!0})])],decls:13,vars:1,consts:[[`mat-dialog-title`,``],[`mat-dialog-content`,``],[`mat-stretch-tabs`,`false`,`mat-align-tabs`,`start`,3,`selectedIndex`],[`label`,`Search`],[`label`,`Keyboard shortcuts`],[1,`sections`],[`mat-dialog-actions`,``,`align`,`end`],[`mat-button`,``,`mat-dialog-close`,``],[1,`row`],[`data-e2e`,`dialog-help__shortcut-name`]],template:function(e,n){e&1&&(xi(0,`h1`,0),$w(1,`Help`),hl(),xi(2,`div`,1)(3,`mat-tab-group`,2)(4,`mat-tab`,3),Lh(5,`search-help`),hl(),xi(6,`mat-tab`,4)(7,`div`,5),rw(8,He,5,1,`section`,null,Re),hl()()()(),xi(10,`div`,6)(11,`button`,7),$w(12,`Close`),hl()()),e&2&&(EI(3),kh(`selectedIndex`,n.selectedIndex()),EI(5),ow(n.sections()))},dependencies:[Fb,Lb,Bb,Pb,Tg,_e,wt,x],styles:[`search-help[_ngcontent-%COMP%]{margin-top:16px}.sections[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px 32px;margin-top:8px}h2[_ngcontent-%COMP%]{margin:16px 0 8px;font-size:12px;font-weight:500;letter-spacing:.04em;text-transform:uppercase;color:var(--%NS%mat-table-header-headline-color)}dl[_ngcontent-%COMP%]{margin:0}@media(max-width:720px){.sections[_ngcontent-%COMP%]{grid-template-columns:1fr}}.row[_ngcontent-%COMP%]{display:flex;justify-content:space-between;gap:24px;padding:8px 0;border-top:1px solid var(--%NS%mat-table-row-item-outline-color)}dt[_ngcontent-%COMP%], dd[_ngcontent-%COMP%]{margin:0}kbd[_ngcontent-%COMP%]{font-family:Roboto Mono,monospace}kbd[_ngcontent-%COMP%]:not(:last-child):after{content:", "}
/*# sourceMappingURL=dialog-help-O4OV7HDH.css.map */`]})}return a})();export{Pa as default};
//# debugId=ffc73e7d-6859-5108-a19e-ff614103e839
//# sourceMappingURL=chunk-fRHHMX6-.js.map