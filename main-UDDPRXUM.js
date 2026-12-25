import{a as Nr$1,c as Ui$1,d as Yi$1,f as zi$1,i as Gi$1,l as Vi$1,n as Bi$1,t as $i$1,u as Wi$1}from"./chunk-B_hE5REE.js";import{c as fe,f as tn$1,g as wn,i as Jt,l as ie,n as En,o as Pn,p as ut,r as In,s as en$1,t as Dn}from"./chunk-p1dRYAbV.js";import{i as ue,n as Nt,r as Xt,t as Dt}from"./chunk-fWms-iZN.js";import"./chunk-70UAgyAN.js";import{_ as wo$1,a as Oo$1,c as co$1,d as ho$1,f as lo$1,g as uo$1,h as so,i as Ho$1,l as fo$1,m as po$1,n as Do$1,o as Ro$1,p as mo$1,r as Fo$1,s as _o$1,t as Co$1,u as go$1,v as yo$1}from"./chunk-D3zcw4uT.js";import"./chunk-tp3_cdqG.js";import{$ as su,A as ch,C as Ze,G as nh,H as lh,J as ps$1,K as of,L as hs$1,M as fs$1,N as g,O as au,T as _e,U as lu,V as le$1,X as rh,Z as ru,b as Xl,c as Jr$1,ct as zl,d as On,et as tu,f as Qi$1,g as Uh,h as Tn,i as Dh,it as w,k as bh,m as Sh,n as Ah,ot as wh,p as Rh,q as oh,r as Br$1,s as Hl,st as z,u as Nn,v as Vn,w as Zr$1,z as jh}from"./chunk-DsPIRDsa.js";import{A as Pe,At as yi,B as Tg,C as Me,Ct as ue$1,Dt as vt,E as Ne,G as Wn,I as Si,J as X,K as Ws,L as Ss$1,Mt as zp,N as Rg,Ot as wi,Q as bl,R as Ta,St as ub,T as Mt,W as Ut,X as Z,Z as _t$1,_ as Ht,_t as q$1,a as A,at as he$1,ct as j,d as Cs$1,dt as ke$1,et as eo$1,ft as lb,g as Hi$1,it as gs$1,j as Re,l as Bl,n as $i$2,pt as le$2,q as Wt,r as $n,s as At,st as it,t as $e,tt as es$1,vt as re,y as Il,yt as se,z as Te$1}from"./chunk-BHmXVzhc.js";import{$n as ln$1,A as HE,B as J0,Br as vw,Bt as WD,C as Ge,Cn as cn$1,Cr as qu,Ct as Sy,Er as rj,Et as Th,F as Hw,Fn as hi$1,Ft as VD,H as Ja$1,Hn as iw,Hr as xl,I as Ie,It as Vh,Jn as kh,Kn as jw,L as Ig,Lr as tw,Lt as Vr$1,Mt as Uw,Nr as te,O as Gu,On as el,Or as ru$1,Qn as ll,Rr as uy,Rt as Vw,S as GE,Sn as cl,St as Sw,T as Gh,Tn as dh,Un as j$1,Ut as XD,Vn as im,Wn as ji$1,Wr as zg,X as KD,Xn as lI,Y as K0,Yn as kr$1,Z as Kg,Zn as lh$1,_n as b,_r as qD,a as Ah$1,an as Zo$1,b as Fw,ct as Oh,d as Cg,dn as _i,dr as ol,dt as Ph,f as Ch,fn as al,fr as om,ft as Pw,g as En$1,gn as aw,gr as q0,gt as Qo$1,ht as Qn,i as A$1,j as Hh,jn as fh,jr as sw,jt as Uv,ln as _e$1,lt as Or$1,m as Du,mr as ow,mt as Qg,n as $E,nr as ne,nt as M,or as nw,ot as Nr$2,pn as am,pr as os,pt as QE,qt as Xt$1,r as $w,rr as nj,s as BD,sn as _,st as Og,tn as Z0,un as _h,ur as oj,ut as PD,v as FD,vr as qE,wn as cr$1,wr as qw,x as G0,xn as ce$1,xt as Sr$1,yt as Se$1,z as J,zr as va}from"./chunk-C8XdKJqc.js";import{n as m,r as n,t as l}from"./chunk-CKiV_VBu.js";var cs=Math.pow(2,31)-1;var ve=class{_overlayRef;instance;containerInstance;_afterDismissed=new J;_afterOpened=new J;_onAction=new J;_durationTimeoutId;_dismissedByAction=!1;constructor(n,t){this._overlayRef=t,this.containerInstance=n,n._onExit.subscribe(()=>this._finishDismiss())}dismiss(){this._afterDismissed.closed||this.containerInstance.exit(),clearTimeout(this._durationTimeoutId)}dismissWithAction(){this._onAction.closed||(this._dismissedByAction=!0,this._onAction.next(),this._onAction.complete(),this.dismiss()),clearTimeout(this._durationTimeoutId)}closeWithAction(){this.dismissWithAction()}_dismissAfter(n){this._durationTimeoutId=setTimeout(()=>this.dismiss(),Math.min(n,cs))}_open(){this._afterOpened.closed||(this._afterOpened.next(),this._afterOpened.complete())}_finishDismiss(){this._overlayRef.dispose(),this._onAction.closed||this._onAction.complete(),this._afterDismissed.next({dismissedByAction:this._dismissedByAction}),this._afterDismissed.complete(),this._dismissedByAction=!1}afterDismissed(){return this._afterDismissed}afterOpened(){return this.containerInstance._onEnter}onAction(){return this._onAction}};var Xa=new A$1(`MatSnackBarData`);var le=class{politeness=`polite`;announcementMessage=``;viewContainerRef;duration=0;panelClass;direction;data=null;horizontalPosition=`center`;verticalPosition=`bottom`};var ms=(()=>{class i{static ɵfac=function(e){return new(e||i)};static ɵdir=qE({type:i,selectors:[[``,`matSnackBarLabel`,``]],hostAttrs:[1,`mat-mdc-snack-bar-label`,`mdc-snackbar__label`]})}return i})();var ds=(()=>{class i{static ɵfac=function(e){return new(e||i)};static ɵdir=qE({type:i,selectors:[[``,`matSnackBarActions`,``]],hostAttrs:[1,`mat-mdc-snack-bar-actions`,`mdc-snackbar__actions`]})}return i})();var hs=(()=>{class i{static ɵfac=function(e){return new(e||i)};static ɵdir=qE({type:i,selectors:[[``,`matSnackBarAction`,``]],hostAttrs:[1,`mat-mdc-snack-bar-action`,`mdc-snackbar__action`]})}return i})();var ps=(()=>{class i{snackBarRef=b(ve);data=b(Xa);action(){this.snackBarRef.dismissWithAction()}get hasAction(){return!!this.data.action}static ɵfac=function(e){return new(e||i)};static ɵcmp=(function(){function t(e,a){if(e&1){let r=KD();_i(0,`div`,1)(1,`button`,2),Ah$1(`click`,function(){qu(r);let o=XD();return Gu(o.action())}),Sw(2),ol()()}if(e&2){let r=XD();lI(2),ll(` `,r.data.action,` `)}}return HE({type:i,selectors:[[`simple-snack-bar`]],hostAttrs:[1,`mat-mdc-simple-snack-bar`],exportAs:[`matSnackBar`],decls:3,vars:2,consts:[[`matSnackBarLabel`,``],[`matSnackBarActions`,``],[`matButton`,``,`matSnackBarAction`,``,3,`click`]],template:function(a,r){a&1&&(_i(0,`div`,0),Sw(1),ol(),VD(2,t,3,1,`div`,1)),a&2&&(lI(),ll(` `,r.data.message,`
`),lI(),BD(r.hasAction?2:-1))},dependencies:[Tg,ms,ds,hs],styles:[`.mat-mdc-simple-snack-bar {
  display: flex;
}
.mat-mdc-simple-snack-bar .mat-mdc-snack-bar-label {
  max-height: 50vh;
  overflow: auto;
}
`],encapsulation:2})})()}return i})();var Li=`_mat-snack-bar-enter`;var zi=`_mat-snack-bar-exit`;var gs=(()=>{class i extends le$2{_ngZone=b(Ie);_elementRef=b(kr$1);_changeDetectorRef=b(Z0);_platform=b(A);_animationsDisabled=_t$1();snackBarConfig=b(le);_document=b(Qo$1);_trackedModals=/* @__PURE__ */ new Set;_enterFallback;_exitFallback;_injector=b(te);_announceDelay=150;_announceTimeoutId;_destroyed=!1;_portalOutlet;_onAnnounce=new J;_onExit=new J;_onEnter=new J;_animationState=`void`;_live;_label;_role;_liveElementId=b(it).getId(`mat-snack-bar-container-live-`);constructor(){super();let t=this.snackBarConfig;t.politeness===`assertive`&&!t.announcementMessage?this._live=`assertive`:t.politeness===`off`?this._live=`off`:this._live=`polite`,this._platform.FIREFOX&&(this._live===`polite`&&(this._role=`status`),this._live===`assertive`&&(this._role=`alert`))}attachComponentPortal(t){this._assertNotAttached();let e=this._portalOutlet.attachComponentPortal(t);return this._afterPortalAttached(),e}attachTemplatePortal(t){this._assertNotAttached();let e=this._portalOutlet.attachTemplatePortal(t);return this._afterPortalAttached(),e}attachDomPortal=t=>{this._assertNotAttached();let e=this._portalOutlet.attachDomPortal(t);return this._afterPortalAttached(),e};onAnimationEnd(t){t===zi?this._completeExit():t===Li&&(clearTimeout(this._enterFallback),this._ngZone.run(()=>{this._onEnter.next(),this._onEnter.complete()}))}enter(){this._destroyed||(this._animationState=`visible`,this._changeDetectorRef.markForCheck(),this._changeDetectorRef.detectChanges(),this._screenReaderAnnounce(),this._animationsDisabled?Uv(()=>{this._ngZone.run(()=>queueMicrotask(()=>this.onAnimationEnd(Li)))},{injector:this._injector}):(clearTimeout(this._enterFallback),this._enterFallback=setTimeout(()=>{this._elementRef.nativeElement.classList.add(`mat-snack-bar-fallback-visible`),this.onAnimationEnd(Li)},200)))}exit(){return this._destroyed?Og(void 0):(this._ngZone.run(()=>{this._animationState=`hidden`,this._changeDetectorRef.markForCheck(),this._elementRef.nativeElement.setAttribute(`mat-exit`,``),clearTimeout(this._announceTimeoutId),this._animationsDisabled?Uv(()=>{this._ngZone.run(()=>queueMicrotask(()=>this.onAnimationEnd(zi)))},{injector:this._injector}):(clearTimeout(this._exitFallback),this._exitFallback=setTimeout(()=>this.onAnimationEnd(zi),200))}),this._onExit)}ngOnDestroy(){this._destroyed=!0,this._clearFromModals(),this._completeExit()}_completeExit(){clearTimeout(this._exitFallback),queueMicrotask(()=>{this._onExit.next(),this._onExit.complete()})}_afterPortalAttached(){let t=this._elementRef.nativeElement,e=this.snackBarConfig.panelClass;e&&(Array.isArray(e)?e.forEach(s=>t.classList.add(s)):t.classList.add(e)),this._exposeToModals();let a=this._label.nativeElement,r=`mdc-snackbar__label`;a.classList.toggle(r,!a.querySelector(`.${r}`))}_exposeToModals(){let t=this._liveElementId,e=this._document.querySelectorAll(`body > .cdk-overlay-container [aria-modal="true"]`);for(let a=0;a<e.length;a++){let r=e[a],s=r.getAttribute(`aria-owns`);this._trackedModals.add(r),s?s.indexOf(t)===-1&&r.setAttribute(`aria-owns`,s+` `+t):r.setAttribute(`aria-owns`,t)}}_clearFromModals(){this._trackedModals.forEach(t=>{let e=t.getAttribute(`aria-owns`);if(e){let a=e.replace(this._liveElementId,``).trim();a.length>0?t.setAttribute(`aria-owns`,a):t.removeAttribute(`aria-owns`)}}),this._trackedModals.clear()}_assertNotAttached(){this._portalOutlet.hasAttached()}_screenReaderAnnounce(){this._announceTimeoutId||this._ngZone.runOutsideAngular(()=>{this._announceTimeoutId=setTimeout(()=>{if(this._destroyed)return;let t=this._elementRef.nativeElement,e=t.querySelector(`[aria-hidden]`),a=t.querySelector(`[aria-live]`);if(e&&a){let r=null;this._platform.isBrowser&&document.activeElement instanceof HTMLElement&&e.contains(document.activeElement)&&(r=document.activeElement),e.removeAttribute(`aria-hidden`),a.appendChild(e),r?.focus(),this._onAnnounce.next(),this._onAnnounce.complete()}},this._announceDelay)})}static ɵfac=function(e){return new(e||i)};static ɵcmp=(function(){let t=[`label`];function e(a,r){}return HE({type:i,selectors:[[`mat-snack-bar-container`]],viewQuery:function(r,s){if(r&1&&kh(Ne,7)(t,7),r&2){let o;ow(o=iw())&&(s._portalOutlet=o.first),ow(o=iw())&&(s._label=o.first)}},hostAttrs:[1,`mdc-snackbar`,`mat-mdc-snack-bar-container`],hostVars:6,hostBindings:function(r,s){r&1&&Ah$1(`animationend`,function(c){return s.onAnimationEnd(c.animationName)})(`animationcancel`,function(c){return s.onAnimationEnd(c.animationName)}),r&2&&Hh(`mat-snack-bar-container-enter`,s._animationState===`visible`)(`mat-snack-bar-container-exit`,s._animationState===`hidden`)(`mat-snack-bar-container-animations-enabled`,!s._animationsDisabled)},features:[lh$1],decls:6,vars:3,consts:[[`label`,``],[1,`mdc-snackbar__surface`,`mat-mdc-snackbar-surface`],[1,`mat-mdc-snack-bar-label`],[`aria-hidden`,`true`],[`cdkPortalOutlet`,``]],template:function(r,s){r&1&&(_i(0,`div`,1)(1,`div`,2,0)(3,`div`,3),dh(4,e,0,0,`ng-template`,4),ol(),_h(5,`div`),ol()()),r&2&&(lI(5),Th(`aria-live`,s._live)(`role`,s._role)(`id`,s._liveElementId))},dependencies:[Ne],styles:[`@keyframes _mat-snack-bar-enter {
  from {
    transform: scale(0.8);
    opacity: 0;
  }
  to {
    transform: scale(1);
    opacity: 1;
  }
}
@keyframes _mat-snack-bar-exit {
  from {
    opacity: 1;
  }
  to {
    opacity: 0;
  }
}
.mat-mdc-snack-bar-container {
  display: flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  -webkit-tap-highlight-color: rgba(0, 0, 0, 0);
  margin: 8px;
}
.mat-mdc-snack-bar-handset .mat-mdc-snack-bar-container {
  width: 100vw;
}

.mat-snack-bar-container-animations-enabled {
  opacity: 0;
}
.mat-snack-bar-container-animations-enabled.mat-snack-bar-fallback-visible {
  opacity: 1;
}
.mat-snack-bar-container-animations-enabled.mat-snack-bar-container-enter {
  animation: _mat-snack-bar-enter 150ms cubic-bezier(0, 0, 0.2, 1) forwards;
}
.mat-snack-bar-container-animations-enabled.mat-snack-bar-container-exit {
  animation: _mat-snack-bar-exit 75ms cubic-bezier(0.4, 0, 1, 1) forwards;
}

.mat-mdc-snackbar-surface {
  box-shadow: 0px 3px 5px -1px rgba(0, 0, 0, 0.2), 0px 6px 10px 0px rgba(0, 0, 0, 0.14), 0px 1px 18px 0px rgba(0, 0, 0, 0.12);
  display: flex;
  align-items: center;
  justify-content: flex-start;
  box-sizing: border-box;
  padding-left: 0;
  padding-right: 8px;
}
[dir=rtl] .mat-mdc-snackbar-surface {
  padding-right: 0;
  padding-left: 8px;
}
.mat-mdc-snack-bar-container .mat-mdc-snackbar-surface {
  min-width: 344px;
  max-width: 672px;
}
.mat-mdc-snack-bar-handset .mat-mdc-snackbar-surface {
  width: 100%;
  min-width: 0;
}
@media (forced-colors: active) {
  .mat-mdc-snackbar-surface {
    outline: solid 1px;
  }
}
.mat-mdc-snack-bar-container .mat-mdc-snackbar-surface {
  color: var(--%NS%mat-snack-bar-supporting-text-color, var(--%NS%mat-sys-inverse-on-surface));
  border-radius: var(--%NS%mat-snack-bar-container-shape, var(--%NS%mat-sys-corner-extra-small));
  background-color: var(--%NS%mat-snack-bar-container-color, var(--%NS%mat-sys-inverse-surface));
}

.mdc-snackbar__label {
  width: 100%;
  flex-grow: 1;
  box-sizing: border-box;
  margin: 0;
  padding: 14px 8px 14px 16px;
}
[dir=rtl] .mdc-snackbar__label {
  padding-left: 8px;
  padding-right: 16px;
}
.mat-mdc-snack-bar-container .mdc-snackbar__label {
  font-family: var(--%NS%mat-snack-bar-supporting-text-font, var(--%NS%mat-sys-body-medium-font));
  font-size: var(--%NS%mat-snack-bar-supporting-text-size, var(--%NS%mat-sys-body-medium-size));
  font-weight: var(--%NS%mat-snack-bar-supporting-text-weight, var(--%NS%mat-sys-body-medium-weight));
  line-height: var(--%NS%mat-snack-bar-supporting-text-line-height, var(--%NS%mat-sys-body-medium-line-height));
}

.mat-mdc-snack-bar-actions {
  display: flex;
  flex-shrink: 0;
  align-items: center;
  box-sizing: border-box;
}

.mat-mdc-snack-bar-handset,
.mat-mdc-snack-bar-container,
.mat-mdc-snack-bar-label {
  flex: 1 1 auto;
}

.mat-mdc-snack-bar-container .mat-mdc-button.mat-mdc-snack-bar-action:not(:disabled).mat-unthemed {
  color: var(--%NS%mat-snack-bar-button-color, var(--%NS%mat-sys-inverse-primary));
}
.mat-mdc-snack-bar-container .mat-mdc-button.mat-mdc-snack-bar-action:not(:disabled) {
  --%NS%mat-button-text-state-layer-color: currentColor;
  --%NS%mat-button-text-ripple-color: currentColor;
}
.mat-mdc-snack-bar-container .mat-mdc-button.mat-mdc-snack-bar-action:not(:disabled) .mat-ripple-element {
  opacity: 0.1;
}
`],encapsulation:2,changeDetection:1})})()}return i})();var _s=new A$1(`mat-snack-bar-default-options`,{providedIn:`root`,factory:()=>new le});var ti=(()=>{class i{_live=b(bl);_injector=b(te);_breakpointObserver=b($i$2);_parentSnackBar=b(i,{optional:!0,skipSelf:!0});_defaultConfig=b(_s);_animationsDisabled=_t$1();_snackBarRefAtThisLevel=null;simpleSnackBarComponent=ps;snackBarContainerComponent=gs;handsetCssClass=`mat-mdc-snack-bar-handset`;get _openedSnackBarRef(){let t=this._parentSnackBar;return t?t._openedSnackBarRef:this._snackBarRefAtThisLevel}set _openedSnackBarRef(t){this._parentSnackBar?this._parentSnackBar._openedSnackBarRef=t:this._snackBarRefAtThisLevel=t}openFromComponent(t,e){return this._attach(t,e)}openFromTemplate(t,e){return this._attach(t,e)}open(t,e=``,a){let r=l(l({},this._defaultConfig),a);return r.data={message:t,action:e},r.announcementMessage===t&&(r.announcementMessage=void 0),this.openFromComponent(this.simpleSnackBarComponent,r)}dismiss(){this._openedSnackBarRef&&this._openedSnackBarRef.dismiss()}ngOnDestroy(){this._snackBarRefAtThisLevel&&this._snackBarRefAtThisLevel.dismiss()}_attachSnackBarContainer(t,e){let a=e&&e.viewContainerRef&&e.viewContainerRef.injector,r=te.create({parent:a||this._injector,providers:[{provide:le,useValue:e}]}),s=new se(this.snackBarContainerComponent,e.viewContainerRef,r),o=t.attach(s);return o.instance.snackBarConfig=e,o.instance}_attach(t,e){let a=l(l(l({},new le),this._defaultConfig),e),r=this._createOverlay(a),s=this._attachSnackBarContainer(r,a),o=new ve(s,r);if(t instanceof Nr$2){let c=new At(t,null,{$implicit:a.data,snackBarRef:o});o.instance=s.attachTemplatePortal(c)}else{let c=this._createInjector(a,o),m=new se(t,void 0,c);o.instance=s.attachComponentPortal(m).instance}return this._breakpointObserver.observe(ub.HandsetPortrait).pipe(im(r.detachments())).subscribe(c=>{r.overlayElement.classList.toggle(this.handsetCssClass,c.matches)}),a.announcementMessage&&s._onAnnounce.subscribe(()=>{this._live.announce(a.announcementMessage,a.politeness)}),this._animateSnackBar(o,a),this._openedSnackBarRef=o,this._openedSnackBarRef}_animateSnackBar(t,e){t.afterDismissed().subscribe(()=>{this._openedSnackBarRef==t&&(this._openedSnackBarRef=null),e.announcementMessage&&this._live.clear()}),e.duration&&e.duration>0&&t.afterOpened().subscribe(()=>t._dismissAfter(e.duration)),this._openedSnackBarRef?(this._openedSnackBarRef.afterDismissed().subscribe(()=>{t.containerInstance.enter()}),this._openedSnackBarRef.dismiss()):t.containerInstance.enter()}_createOverlay(t){let e=new Wt;e.direction=t.direction;let a=ue$1(this._injector),r=t.direction===`rtl`,s=t.horizontalPosition===`left`||t.horizontalPosition===`start`&&!r||t.horizontalPosition===`end`&&r,o=!s&&t.horizontalPosition!==`center`;return s?a.left(`0`):o?a.right(`0`):a.centerHorizontally(),t.verticalPosition===`top`?a.top(`0`):a.bottom(`0`),e.positionStrategy=a,e.disableAnimations=this._animationsDisabled,Te$1(this._injector,e)}_createInjector(t,e){let a=t&&t.viewContainerRef&&t.viewContainerRef.injector;return te.create({parent:a||this._injector,providers:[{provide:ve,useValue:e},{provide:Xa,useValue:t.data}]})}static ɵfac=function(e){return new(e||i)};static ɵprov=Or$1({token:i,factory:i.ɵfac})}return i})();var Fi=`Service workers are disabled or not supported by this browser`;var ce=class{serviceWorker;worker;registration;events;constructor(n,t){if(this.serviceWorker=n,!n)this.worker=this.events=this.registration=new _(e=>e.error(new M(5601,!1)));else{let e=null,a=new J;this.worker=new _(m=>(e!==null&&m.next(e),a.subscribe(_=>m.next(_))));let r=()=>{let{controller:m}=n;m!==null&&(e=m,a.next(e))};n.addEventListener(`controllerchange`,r),r(),this.registration=this.worker.pipe(om(()=>n.getRegistration().then(m=>{if(!m)throw new M(5601,!1);return m})));let s=new J;this.events=s.asObservable();let o=m=>{let{data:_}=m;_?.type&&s.next(_)};n.addEventListener(`message`,o),t?.get(Vr$1,null,{optional:!0})?.onDestroy(()=>{n.removeEventListener(`controllerchange`,r),n.removeEventListener(`message`,o)})}}postMessage(n,t){return new Promise(e=>{this.worker.pipe(ln$1(1)).subscribe(a=>{a.postMessage(l({action:n},t)),e()})})}postMessageWithOperation(n,t,e){let a=this.waitForOperationCompleted(e),r=this.postMessage(n,t);return Promise.all([r,a]).then(([,s])=>s)}generateNonce(){return Math.round(Math.random()*1e7)}eventsOfType(n){let t;return typeof n==`string`?t=e=>e.type===n:t=e=>n.includes(e.type),this.events.pipe(cn$1(t))}nextEventOfType(n){return this.eventsOfType(n).pipe(ln$1(1))}waitForOperationCompleted(n){return new Promise((t,e)=>{this.eventsOfType(`OPERATION_COMPLETED`).pipe(cn$1(a=>a.nonce===n),ln$1(1),_e$1(a=>{if(a.result!==void 0)return a.result;throw new Error(a.error)})).subscribe({next:t,error:e})})}get isEnabled(){return!!this.serviceWorker}};var us=(()=>{class i{sw;messages;notificationClicks;notificationCloses;pushSubscriptionChanges;subscription;get isEnabled(){return this.sw.isEnabled}pushManager=null;subscriptionChanges=new J;constructor(t){if(this.sw=t,!t.isEnabled){this.messages=Qg,this.notificationClicks=Qg,this.notificationCloses=Qg,this.pushSubscriptionChanges=Qg,this.subscription=Qg;return}this.messages=this.sw.eventsOfType(`PUSH`).pipe(_e$1(a=>a.data)),this.notificationClicks=this.sw.eventsOfType(`NOTIFICATION_CLICK`).pipe(_e$1(a=>a.data)),this.notificationCloses=this.sw.eventsOfType(`NOTIFICATION_CLOSE`).pipe(_e$1(a=>a.data)),this.pushSubscriptionChanges=this.sw.eventsOfType(`PUSH_SUBSCRIPTION_CHANGE`).pipe(_e$1(a=>a.data)),this.pushManager=this.sw.registration.pipe(_e$1(a=>a.pushManager));let e=this.pushManager.pipe(om(a=>a.getSubscription()));this.subscription=new _(a=>{let r=e.subscribe(a),s=this.subscriptionChanges.subscribe(a);return()=>{r.unsubscribe(),s.unsubscribe()}})}requestSubscription(t){if(!this.sw.isEnabled||this.pushManager===null)return Promise.reject(new Error(Fi));let e={userVisibleOnly:!0},a=this.decodeBase64(t.serverPublicKey.replace(/_/g,`/`).replace(/-/g,`+`)),r=new Uint8Array(new ArrayBuffer(a.length));for(let s=0;s<a.length;s++)r[s]=a.charCodeAt(s);return e.applicationServerKey=r,new Promise((s,o)=>{this.pushManager.pipe(om(c=>c.subscribe(e)),ln$1(1)).subscribe({next:c=>{this.subscriptionChanges.next(c),s(c)},error:o})})}unsubscribe(){if(!this.sw.isEnabled)return Promise.reject(new Error(Fi));let t=e=>{if(e===null)throw new M(5602,!1);return e.unsubscribe().then(a=>{if(!a)throw new M(5603,!1);this.subscriptionChanges.next(null)})};return new Promise((e,a)=>{this.subscription.pipe(ln$1(1),om(t)).subscribe({next:e,error:a})})}decodeBase64(t){return atob(t)}static ɵfac=function(e){return new(e||i)(Se$1(ce))};static ɵprov=ne({token:i,factory:i.ɵfac})}return i})();var Bi=(()=>{class i{sw;versionUpdates;unrecoverable;get isEnabled(){return this.sw.isEnabled}ongoingCheckForUpdate=null;constructor(t){if(this.sw=t,!t.isEnabled){this.versionUpdates=Qg,this.unrecoverable=Qg;return}this.versionUpdates=this.sw.eventsOfType([`VERSION_DETECTED`,`VERSION_INSTALLATION_FAILED`,`VERSION_READY`,`NO_NEW_VERSION_DETECTED`]),this.unrecoverable=this.sw.eventsOfType(`UNRECOVERABLE_STATE`)}checkForUpdate(){if(!this.sw.isEnabled)return Promise.reject(new Error(Fi));if(this.ongoingCheckForUpdate)return this.ongoingCheckForUpdate;let t=this.sw.generateNonce();return this.ongoingCheckForUpdate=this.sw.postMessageWithOperation(`CHECK_FOR_UPDATES`,{nonce:t},t).finally(()=>{this.ongoingCheckForUpdate=null}),this.ongoingCheckForUpdate}activateUpdate(){if(!this.sw.isEnabled)return Promise.reject(new M(5601,!1));let t=this.sw.generateNonce();return this.sw.postMessageWithOperation(`ACTIVATE_UPDATE`,{nonce:t},t)}static ɵfac=function(e){return new(e||i)(Se$1(ce))};static ɵprov=ne({token:i,factory:i.ɵfac})}return i})();var tr=new A$1(``);function fs(){let i=b(xe);if(!(`serviceWorker`in navigator&&i.enabled!==!1))return;let n=b(tr),t=b(Ie),e=b(Vr$1);t.runOutsideAngular(()=>{let a=navigator.serviceWorker,r=()=>a.controller?.postMessage({action:`INITIALIZE`});a.addEventListener(`controllerchange`,r),e.onDestroy(()=>{a.removeEventListener(`controllerchange`,r)})}),t.runOutsideAngular(()=>{let a,{registrationStrategy:r}=i;if(typeof r==`function`)a=new Promise(s=>r().subscribe(()=>s()));else{let[s,...o]=(r||`registerWhenStable:30000`).split(`:`);switch(s){case`registerImmediately`:a=Promise.resolve();break;case`registerWithDelay`:a=Ja(+o[0]||0);break;case`registerWhenStable`:a=Promise.race([e.whenStable(),Ja(+o[0])]);break;default:throw new M(5600,!1)}}a.then(()=>{e.destroyed||navigator.serviceWorker.register(n,{scope:i.scope,updateViaCache:i.updateViaCache,type:i.type}).catch(s=>console.error(cr$1(5604,!1)))})})}function Ja(i){return new Promise(n=>setTimeout(n,i))}function bs(){let i=b(xe),n=b(te);return new ce(i.enabled!==!1?navigator.serviceWorker:void 0,n)}var xe=class{enabled;updateViaCache;type;scope;registrationStrategy};function er(i,n={}){return En$1([us,Bi,{provide:tr,useValue:i},{provide:xe,useValue:n},{provide:ce,useFactory:bs},QE(fs)])}function Hi(i){let n=i.cloneNode(!0),t=n.querySelectorAll(`[id]`),e=i.nodeName.toLowerCase();n.removeAttribute(`id`);for(let a=0;a<t.length;a++)t[a].removeAttribute(`id`);return e===`canvas`?ar(i,n):(e===`input`||e===`select`||e===`textarea`)&&nr(i,n),ir(`canvas`,i,n,ar),ir(`input, textarea, select`,i,n,nr),n}function ir(i,n,t,e){let a=n.querySelectorAll(i);if(a.length){let r=t.querySelectorAll(i);for(let s=0;s<a.length;s++)e(a[s],r[s])}}var vs=0;function nr(i,n){n.type!==`file`&&(n.value=i.value),n.type===`radio`&&n.name&&(n.name=`mat-clone-${n.name}-${vs++}`)}function ar(i,n){let t=n.getContext(`2d`);if(t)try{t.drawImage(i,0,0)}catch{}}function Zi(i){let n=i.getBoundingClientRect();return{top:n.top,right:n.right,bottom:n.bottom,left:n.left,width:n.width,height:n.height,x:n.x,y:n.y}}function Wi(i,n,t){let{top:e,bottom:a,left:r,right:s}=i;return t>=e&&t<=a&&n>=r&&n<=s}function ws(i,n){let t=n.left<i.left,e=n.left+n.width>i.right,a=n.top<i.top,r=n.top+n.height>i.bottom;return t||e||a||r}function Se(i,n,t){i.top+=n,i.bottom=i.top+i.height,i.left+=t,i.right=i.left+i.width}function rr(i,n,t,e){let{top:a,right:r,bottom:s,left:o,width:c,height:m}=i,_=c*n,tt=m*n;return e>a-tt&&e<s+tt&&t>o-_&&t<r+_}var ei=class{_document;positions=/* @__PURE__ */ new Map;constructor(n){this._document=n}clear(){this.positions.clear()}cache(n){this.clear(),this.positions.set(this._document,{scrollPosition:this.getViewportScrollPosition()}),n.forEach(t=>{this.positions.set(t,{scrollPosition:{top:t.scrollTop,left:t.scrollLeft},clientRect:Zi(t)})})}handleScroll(n){let t=j(n),e=this.positions.get(t);if(!e)return null;let a=e.scrollPosition,r,s;if(t===this._document){let m=this.getViewportScrollPosition();r=m.top,s=m.left}else r=t.scrollTop,s=t.scrollLeft;let o=a.top-r,c=a.left-s;return this.positions.forEach((m,_)=>{m.clientRect&&t!==_&&t.contains(_)&&Se(m.clientRect,o,c)}),a.top=r,a.left=s,{top:o,left:c}}getViewportScrollPosition(){return{top:window.scrollY,left:window.scrollX}}};function fr(i,n){let t=i.rootNodes;if(t.length===1&&t[0].nodeType===n.ELEMENT_NODE)return t[0];let e=n.createElement(`div`);return t.forEach(a=>e.appendChild(a)),e}function Ki(i,n,t){for(let e in n)if(Object.hasOwn(n,e)){let a=n[e];a?i.setProperty(e,a,t?.has(e)?`important`:``):i.removeProperty(e)}return i}function me(i,n){let t=n?``:`none`;Ki(i.style,{"touch-action":n?``:`none`,"-webkit-user-drag":n?``:`none`,"-webkit-tap-highlight-color":n?``:`transparent`,"user-select":t,"-ms-user-select":t,"-webkit-user-select":t,"-moz-user-select":t})}function sr(i,n,t){Ki(i.style,{position:n?``:`fixed`,top:n?``:`0`,opacity:n?``:`0`,left:n?``:`-999em`},t)}function ii(i,n){return n&&n!=`none`?i+` `+n:i}function or(i,n){i.style.width=`${n.width}px`,i.style.height=`${n.height}px`,i.style.transform=Ce(n.left,n.top)}function Ce(i,n){return`translate3d(${Math.round(i)}px, ${Math.round(n)}px, 0)`}var ke={capture:!0};var Vi={passive:!1,capture:!0};var xs=(()=>{class i{static ɵfac=function(e){return new(e||i)};static ɵcmp=HE({type:i,selectors:[[`ng-component`]],hostAttrs:[`cdk-drag-resets-container`,``],decls:0,vars:0,template:function(e,a){},styles:[`@layer cdk-resets {
  .cdk-drag-preview {
    background: none;
    border: none;
    padding: 0;
    color: inherit;
    overflow: visible;
    inset: auto;
  }
}
.cdk-drag-placeholder *,
.cdk-drag-preview * {
  pointer-events: none !important;
}
`],encapsulation:2})}return i})();var Yi=(()=>{class i{_ngZone=b(Ie);_document=b(Qo$1);_styleLoader=b(X);_renderer=b(Sr$1).createRenderer(null,null);_cleanupDocumentTouchmove;_scroll=new J;_dropInstances=/* @__PURE__ */ new Set;_dragInstances=/* @__PURE__ */ new Set;_activeDragInstances=Zo$1([]);_globalListeners;_draggingPredicate=t=>t.isDragging();_domNodesToDirectives=null;pointerMove=new J;pointerUp=new J;registerDropContainer(t){this._dropInstances.has(t)||this._dropInstances.add(t)}registerDragItem(t){this._dragInstances.add(t),this._dragInstances.size===1&&this._ngZone.runOutsideAngular(()=>{this._cleanupDocumentTouchmove?.(),this._cleanupDocumentTouchmove=this._renderer.listen(this._document,`touchmove`,this._persistentTouchmoveListener,Vi)})}removeDropContainer(t){this._dropInstances.delete(t)}removeDragItem(t){this._dragInstances.delete(t),this.stopDragging(t),this._dragInstances.size===0&&this._cleanupDocumentTouchmove?.()}startDragging(t,e){if(!(this._activeDragInstances().indexOf(t)>-1)&&(this._styleLoader.load(xs),this._activeDragInstances.update(a=>[...a,t]),this._activeDragInstances().length===1)){let a=e.type.startsWith(`touch`),r=o=>this.pointerUp.next(o),s=[[`scroll`,o=>this._scroll.next(o),ke],[`selectstart`,this._preventDefaultWhileDragging,Vi]];a?s.push([`touchend`,r,ke],[`touchcancel`,r,ke]):s.push([`mouseup`,r,ke]),a||s.push([`mousemove`,o=>this.pointerMove.next(o),Vi]),this._ngZone.runOutsideAngular(()=>{this._globalListeners=s.map(([o,c,m])=>this._renderer.listen(this._document,o,c,m))})}}stopDragging(t){this._activeDragInstances.update(e=>{let a=e.indexOf(t);return a>-1?(e.splice(a,1),[...e]):e}),this._activeDragInstances().length===0&&this._clearGlobalListeners()}isDragging(t){return this._activeDragInstances().indexOf(t)>-1}scrolled(t){let e=[this._scroll];return t&&t!==this._document&&e.push(new _(a=>this._ngZone.runOutsideAngular(()=>{let r=this._renderer.listen(t,`scroll`,s=>{this._activeDragInstances().length&&a.next(s)},ke);return()=>{r()}}))),zg(...e)}registerDirectiveNode(t,e){this._domNodesToDirectives??=/* @__PURE__ */ new WeakMap,this._domNodesToDirectives.set(t,e)}removeDirectiveNode(t){this._domNodesToDirectives?.delete(t)}getDragDirectiveForNode(t){return this._domNodesToDirectives?.get(t)||null}ngOnDestroy(){this._dragInstances.forEach(t=>this.removeDragItem(t)),this._dropInstances.forEach(t=>this.removeDropContainer(t)),this._domNodesToDirectives=null,this._clearGlobalListeners(),this.pointerMove.complete(),this.pointerUp.complete()}_preventDefaultWhileDragging=t=>{this._activeDragInstances().length>0&&t.preventDefault()};_persistentTouchmoveListener=t=>{this._activeDragInstances().length>0&&(this._activeDragInstances().some(this._draggingPredicate)&&t.preventDefault(),this.pointerMove.next(t))};_clearGlobalListeners(){this._globalListeners?.forEach(t=>t()),this._globalListeners=void 0}static ɵfac=function(e){return new(e||i)};static ɵprov=Or$1({token:i,factory:i.ɵfac})}return i})();function lr(i){let n=i.toLowerCase().indexOf(`ms`)>-1?1:1e3;return parseFloat(i)*n}function ks(i){let n=getComputedStyle(i),t=ji(n,`transition-property`),e=t.find(o=>o===`transform`||o===`all`);if(!e)return 0;let a=t.indexOf(e),r=ji(n,`transition-duration`),s=ji(n,`transition-delay`);return lr(r[a])+lr(s[a])}function ji(i,n){return i.getPropertyValue(n).split(`,`).map(e=>e.trim())}var ys=/* @__PURE__ */ new Set([`position`]);var Ui=class{_document;_rootElement;_direction;_initialDomRect;_previewTemplate;_previewClass;_pickupPositionOnPage;_initialTransform;_zIndex;_renderer;_previewEmbeddedView=null;_preview;get element(){return this._preview}constructor(n,t,e,a,r,s,o,c,m,_){this._document=n,this._rootElement=t,this._direction=e,this._initialDomRect=a,this._previewTemplate=r,this._previewClass=s,this._pickupPositionOnPage=o,this._initialTransform=c,this._zIndex=m,this._renderer=_}attach(n){this._preview=this._createPreview(),n.appendChild(this._preview),cr(this._preview)&&this._preview.showPopover()}destroy(){this._preview.remove(),this._previewEmbeddedView?.destroy(),this._preview=this._previewEmbeddedView=null}setTransform(n){this._preview.style.transform=n}getBoundingClientRect(){return this._preview.getBoundingClientRect()}addClass(n){this._preview.classList.add(n)}getTransitionDuration(){return ks(this._preview)}addEventListener(n,t){return this._renderer.listen(this._preview,n,t)}_createPreview(){let n=this._previewTemplate,t=this._previewClass,e=n?n.template:null,a;if(e&&n){let r=n.matchSize?this._initialDomRect:null,s=n.viewContainer.createEmbeddedView(e,n.context);s.detectChanges(),a=fr(s,this._document),this._previewEmbeddedView=s,n.matchSize?or(a,r):a.style.transform=Ce(this._pickupPositionOnPage.x,this._pickupPositionOnPage.y)}else a=Hi(this._rootElement),or(a,this._initialDomRect),this._initialTransform&&(a.style.transform=this._initialTransform);return Ki(a.style,{"pointer-events":`none`,margin:cr(a)?`0 auto 0 0`:`0`,position:`fixed`,top:`0`,left:`0`,"z-index":this._zIndex+``},ys),me(a,!1),a.classList.add(`cdk-drag-preview`),a.setAttribute(`popover`,`manual`),a.setAttribute(`dir`,this._direction),t&&(Array.isArray(t)?t.forEach(r=>a.classList.add(r)):a.classList.add(t)),a}};function cr(i){return`showPopover`in i}var Ss={passive:!0};var mr={passive:!1};var Cs={passive:!1,capture:!0};var Ds=800;var dr=`cdk-drag-placeholder`;var hr=/* @__PURE__ */ new Set([`position`]);function br(i,n,t={dragStartThreshold:5,pointerDirectionChangeThreshold:5}){let e=i.get(Ja$1,null,{optional:!0})||i.get(Sr$1).createRenderer(null,null);return new Gi(n,t,i.get(Qo$1),i.get(Ie),i.get(Ht),i.get(Yi),e)}var Gi=class{_config;_document;_ngZone;_viewportRuler;_dragDropRegistry;_renderer;_rootElementCleanups;_cleanupShadowRootSelectStart;_preview=null;_previewContainer;_placeholderRef=null;_placeholder;_pickupPositionInElement;_pickupPositionOnPage;_marker;_anchor=null;_passiveTransform={x:0,y:0};_activeTransform={x:0,y:0};_initialTransform;_hasStartedDragging=Zo$1(!1);_hasMoved=!1;_initialContainer;_initialIndex;_parentPositions;_moveEvents=new J;_pointerDirectionDelta;_pointerPositionAtLastDirectionChange;_lastKnownPointerPosition;_rootElement;_ownerSVGElement=null;_rootElementTapHighlight;_pointerMoveSubscription=j$1.EMPTY;_pointerUpSubscription=j$1.EMPTY;_scrollSubscription=j$1.EMPTY;_resizeSubscription=j$1.EMPTY;_lastTouchEventTime;_dragStartTime;_boundaryElement=null;_nativeInteractionsEnabled=!0;_initialDomRect;_previewRect;_boundaryRect;_previewTemplate;_placeholderTemplate;_handles=[];_disabledHandles=/* @__PURE__ */ new Set;_dropContainer;_direction=`ltr`;_parentDragRef=null;_cachedShadowRoot;lockAxis=null;dragStartDelay=0;previewClass;scale=1;get disabled(){return this._disabled||!!(this._dropContainer&&this._dropContainer.disabled)}set disabled(n){n!==this._disabled&&(this._disabled=n,this._toggleNativeDragInteractions(),this._handles.forEach(t=>me(t,n)))}_disabled=!1;beforeStarted=new J;started=new J;released=new J;ended=new J;entered=new J;exited=new J;dropped=new J;moved=this._moveEvents;data;constrainPosition;constructor(n,t,e,a,r,s,o){this._config=t,this._document=e,this._ngZone=a,this._viewportRuler=r,this._dragDropRegistry=s,this._renderer=o,this.withRootElement(n).withParent(t.parentDragRef||null),this._parentPositions=new ei(e),s.registerDragItem(this)}getPlaceholderElement(){return this._placeholder}getRootElement(){return this._rootElement}getVisibleElement(){return this.isDragging()?this.getPlaceholderElement():this.getRootElement()}withHandles(n){this._handles=n.map(e=>Z(e)),this._handles.forEach(e=>me(e,this.disabled)),this._toggleNativeDragInteractions();let t=/* @__PURE__ */ new Set;return this._disabledHandles.forEach(e=>{this._handles.indexOf(e)>-1&&t.add(e)}),this._disabledHandles=t,this}withPreviewTemplate(n){return this._previewTemplate=n,this}withPlaceholderTemplate(n){return this._placeholderTemplate=n,this}withRootElement(n){let t=Z(n);if(t!==this._rootElement){this._removeRootElementListeners();let e=this._renderer;this._rootElementCleanups=this._ngZone.runOutsideAngular(()=>[e.listen(t,`mousedown`,this._pointerDown,mr),e.listen(t,`touchstart`,this._pointerDown,Ss),e.listen(t,`dragstart`,this._nativeDragStart,mr)]),this._initialTransform=void 0,this._rootElement=t}return typeof SVGElement<`u`&&this._rootElement instanceof SVGElement&&(this._ownerSVGElement=this._rootElement.ownerSVGElement),this}withBoundaryElement(n){return this._boundaryElement=n?Z(n):null,this._resizeSubscription.unsubscribe(),n&&(this._resizeSubscription=this._viewportRuler.change(10).subscribe(()=>this._containInsideBoundaryOnResize())),this}withParent(n){return this._parentDragRef=n,this}dispose(){this._removeRootElementListeners(),this.isDragging()&&this._rootElement?.remove(),this._marker?.remove(),this._destroyPreview(),this._destroyPlaceholder(),this._dragDropRegistry.removeDragItem(this),this._removeListeners(),this.beforeStarted.complete(),this.started.complete(),this.released.complete(),this.ended.complete(),this.entered.complete(),this.exited.complete(),this.dropped.complete(),this._moveEvents.complete(),this._handles=[],this._disabledHandles.clear(),this._dropContainer=void 0,this._resizeSubscription.unsubscribe(),this._parentPositions.clear(),this._boundaryElement=this._rootElement=this._ownerSVGElement=this._placeholderTemplate=this._previewTemplate=this._marker=this._parentDragRef=null}isDragging(){return this._hasStartedDragging()&&this._dragDropRegistry.isDragging(this)}reset(){this._rootElement.style.transform=this._initialTransform||``,this._activeTransform={x:0,y:0},this._passiveTransform={x:0,y:0}}resetToBoundary(){if(this._boundaryElement&&this._rootElement&&ws(this._boundaryElement.getBoundingClientRect(),this._rootElement.getBoundingClientRect())){let n=this._boundaryElement.getBoundingClientRect(),t=this._rootElement.getBoundingClientRect(),e=0,a=0;t.left<n.left?e=n.left-t.left:t.right>n.right&&(e=n.right-t.right),t.top<n.top?a=n.top-t.top:t.bottom>n.bottom&&(a=n.bottom-t.bottom);let r=this._activeTransform.x,s=this._activeTransform.y,o=r+e,c=s+a;this._rootElement.style.transform=Ce(o,c),this._activeTransform={x:o,y:c},this._passiveTransform={x:o,y:c}}}disableHandle(n){!this._disabledHandles.has(n)&&this._handles.indexOf(n)>-1&&(this._disabledHandles.add(n),me(n,!0))}enableHandle(n){this._disabledHandles.has(n)&&(this._disabledHandles.delete(n),me(n,this.disabled))}withDirection(n){return this._direction=n,this}_withDropContainer(n){this._dropContainer=n}getFreeDragPosition(){let n=this.isDragging()?this._activeTransform:this._passiveTransform;return{x:n.x,y:n.y}}setFreeDragPosition(n){return this._activeTransform={x:0,y:0},this._passiveTransform.x=n.x,this._passiveTransform.y=n.y,this._dropContainer||this._applyRootElementTransform(n.x,n.y),this}withPreviewContainer(n){return this._previewContainer=n,this}_sortFromLastPointerPosition(){let n=this._lastKnownPointerPosition;n&&this._dropContainer&&this._updateActiveDropContainer(this._getConstrainedPointerPosition(n),n)}_removeListeners(){this._pointerMoveSubscription.unsubscribe(),this._pointerUpSubscription.unsubscribe(),this._scrollSubscription.unsubscribe(),this._cleanupShadowRootSelectStart?.(),this._cleanupShadowRootSelectStart=void 0}_destroyPreview(){this._preview?.destroy(),this._preview=null}_destroyPlaceholder(){this._anchor?.remove(),this._placeholder?.remove(),this._placeholderRef?.destroy(),this._placeholder=this._anchor=this._placeholderRef=null}_pointerDown=n=>{if(this.beforeStarted.next(),this._handles.length){let t=this._getTargetHandle(n);t&&!this._disabledHandles.has(t)&&!this.disabled&&this._initializeDragSequence(t,n)}else this.disabled||this._initializeDragSequence(this._rootElement,n)};_pointerMove=n=>{let t=this._getPointerPositionOnPage(n);if(!this._hasStartedDragging()){if(Math.abs(t.x-this._pickupPositionOnPage.x)+Math.abs(t.y-this._pickupPositionOnPage.y)>=this._config.dragStartThreshold){let o=Date.now()>=this._dragStartTime+this._getDragStartDelay(n),c=this._dropContainer;if(!o){this._endDragSequence(n);return}(!c||!c.isDragging()&&!c.isReceiving())&&(n.cancelable&&n.preventDefault(),this._hasStartedDragging.set(!0),this._ngZone.run(()=>this._startDragSequence(n)))}return}n.cancelable&&n.preventDefault();let e=this._getConstrainedPointerPosition(t);if(this._hasMoved=!0,this._lastKnownPointerPosition=t,this._updatePointerDirectionDelta(e),this._dropContainer)this._updateActiveDropContainer(e,t);else{let a=this.constrainPosition?this._initialDomRect:this._pickupPositionOnPage,r=this._activeTransform;r.x=e.x-a.x+this._passiveTransform.x,r.y=e.y-a.y+this._passiveTransform.y,this._applyRootElementTransform(r.x,r.y)}this._moveEvents.observers.length&&this._ngZone.run(()=>{this._moveEvents.next({source:this,pointerPosition:e,event:n,distance:this._getDragDistance(e),delta:this._pointerDirectionDelta})})};_pointerUp=n=>{this._endDragSequence(n)};_endDragSequence(n){if(this._dragDropRegistry.isDragging(this)&&(this._removeListeners(),this._dragDropRegistry.stopDragging(this),this._toggleNativeDragInteractions(),this._handles&&(this._rootElement.style.webkitTapHighlightColor=this._rootElementTapHighlight),!!this._hasStartedDragging()))if(this.released.next({source:this,event:n}),this._dropContainer)this._dropContainer._stopScrolling(),this._animatePreviewToPlaceholder().then(()=>{this._cleanupDragArtifacts(n),this._cleanupCachedDimensions(),this._dragDropRegistry.stopDragging(this)});else{this._passiveTransform.x=this._activeTransform.x;let t=this._getPointerPositionOnPage(n);this._passiveTransform.y=this._activeTransform.y,this._ngZone.run(()=>{this.ended.next({source:this,distance:this._getDragDistance(t),dropPoint:t,event:n})}),this._cleanupCachedDimensions(),this._dragDropRegistry.stopDragging(this)}}_startDragSequence(n){ye(n)&&(this._lastTouchEventTime=Date.now()),this._toggleNativeDragInteractions();let t=this._getShadowRoot(),e=this._dropContainer;if(t&&this._ngZone.runOutsideAngular(()=>{this._cleanupShadowRootSelectStart=this._renderer.listen(t,`selectstart`,Ts,Cs)}),e){let a=this._rootElement,r=a.parentNode,s=this._placeholder=this._createPlaceholderElement(),o=this._marker=this._marker||this._document.createComment(``);r.insertBefore(o,a),this._initialTransform=a.style.transform||``,this._preview=new Ui(this._document,this._rootElement,this._direction,this._initialDomRect,this._previewTemplate||null,this.previewClass||null,this._pickupPositionOnPage,this._initialTransform,this._config.zIndex||1e3,this._renderer),this._preview.attach(this._getPreviewInsertionPoint(r,t)),sr(a,!1,hr),this._document.body.appendChild(r.replaceChild(s,a)),this.started.next({source:this,event:n}),e.start(),this._initialContainer=e,this._initialIndex=e.getItemIndex(this)}else this.started.next({source:this,event:n}),this._initialContainer=this._initialIndex=void 0;this._parentPositions.cache(e?e.getScrollableParents():[])}_initializeDragSequence(n,t){this._parentDragRef&&t.stopPropagation();let e=this.isDragging(),a=ye(t),r=!a&&t.button!==0,s=this._rootElement,o=j(t),c=!a&&this._lastTouchEventTime&&this._lastTouchEventTime+Ds>Date.now(),m=a?Pe(t):Re(t);if(o&&o.draggable&&t.type===`mousedown`&&t.preventDefault(),e||r||c||m)return;if(this._handles.length){let kt=s.style;this._rootElementTapHighlight=kt.webkitTapHighlightColor||``,kt.webkitTapHighlightColor=`transparent`}this._hasMoved=!1,this._hasStartedDragging.set(this._hasMoved),this._removeListeners(),this._initialDomRect=this._rootElement.getBoundingClientRect(),this._pointerMoveSubscription=this._dragDropRegistry.pointerMove.subscribe(this._pointerMove),this._pointerUpSubscription=this._dragDropRegistry.pointerUp.subscribe(this._pointerUp),this._scrollSubscription=this._dragDropRegistry.scrolled(this._getShadowRoot()).subscribe(kt=>this._updateOnScroll(kt)),this._boundaryElement&&(this._boundaryRect=Zi(this._boundaryElement));let _=this._previewTemplate;this._pickupPositionInElement=_&&_.template&&!_.matchSize?{x:0,y:0}:this._getPointerPositionInElement(this._initialDomRect,n,t);let tt=this._pickupPositionOnPage=this._lastKnownPointerPosition=this._getPointerPositionOnPage(t);this._pointerDirectionDelta={x:0,y:0},this._pointerPositionAtLastDirectionChange={x:tt.x,y:tt.y},this._dragStartTime=Date.now(),this._dragDropRegistry.startDragging(this,t)}_cleanupDragArtifacts(n){sr(this._rootElement,!0,hr),this._marker.parentNode.replaceChild(this._rootElement,this._marker),this._destroyPreview(),this._destroyPlaceholder(),this._initialDomRect=this._boundaryRect=this._previewRect=this._initialTransform=void 0,this._ngZone.run(()=>{let t=this._dropContainer,e=t.getItemIndex(this),a=this._getPointerPositionOnPage(n),r=this._getDragDistance(a),s=t._isOverContainer(a.x,a.y);this.ended.next({source:this,distance:r,dropPoint:a,event:n}),this.dropped.next({item:this,currentIndex:e,previousIndex:this._initialIndex,container:t,previousContainer:this._initialContainer,isPointerOverContainer:s,distance:r,dropPoint:a,event:n}),t.drop(this,e,this._initialIndex,this._initialContainer,s,r,a,n),this._dropContainer=this._initialContainer})}_updateActiveDropContainer({x:n,y:t},{x:e,y:a}){let r=this._initialContainer._getSiblingContainerFromPosition(this,n,t);!r&&this._dropContainer!==this._initialContainer&&this._initialContainer._isOverContainer(n,t)&&(r=this._initialContainer),r&&r!==this._dropContainer&&this._ngZone.run(()=>{let s=this._dropContainer.getItemIndex(this),o=this._dropContainer.getItemAtIndex(s+1)?.getVisibleElement()||null;this.exited.next({item:this,container:this._dropContainer}),this._dropContainer.exit(this),this._conditionallyInsertAnchor(r,this._dropContainer,o),this._dropContainer=r,this._dropContainer.enter(this,n,t,r===this._initialContainer&&r.sortingDisabled?this._initialIndex:void 0),this.entered.next({item:this,container:r,currentIndex:r.getItemIndex(this)})}),this.isDragging()&&(this._dropContainer._startScrollingIfNecessary(e,a),this._dropContainer._sortItem(this,n,t,this._pointerDirectionDelta),this.constrainPosition?this._applyPreviewTransform(n,t):this._applyPreviewTransform(n-this._pickupPositionInElement.x,t-this._pickupPositionInElement.y))}_animatePreviewToPlaceholder(){if(!this._hasMoved)return Promise.resolve();let n=this._placeholder.getBoundingClientRect();this._preview.addClass(`cdk-drag-animating`),this._applyPreviewTransform(n.left,n.top);let t=this._preview.getTransitionDuration();return t===0?Promise.resolve():this._ngZone.runOutsideAngular(()=>new Promise(e=>{let a=o=>{(!o||this._preview&&j(o)===this._preview.element&&o.propertyName===`transform`)&&(s(),e(),clearTimeout(r))},r=setTimeout(a,t*1.5),s=this._preview.addEventListener(`transitionend`,a)}))}_createPlaceholderElement(){let n=this._placeholderTemplate,t=n?n.template:null,e;return t?(this._placeholderRef=n.viewContainer.createEmbeddedView(t,n.context),this._placeholderRef.detectChanges(),e=fr(this._placeholderRef,this._document)):e=Hi(this._rootElement),e.style.pointerEvents=`none`,e.classList.add(dr),e}_getPointerPositionInElement(n,t,e){let a=t===this._rootElement?null:t,r=a?a.getBoundingClientRect():n,s=ye(e)?e.targetTouches[0]:e,o=this._getViewportScrollPosition(),c=s.pageX-r.left-o.left,m=s.pageY-r.top-o.top;return{x:r.left-n.left+c,y:r.top-n.top+m}}_getPointerPositionOnPage(n){let t=this._getViewportScrollPosition(),e=ye(n)?n.targetTouches[0]||n.changedTouches[0]||{pageX:0,pageY:0}:n,a=e.pageX-t.left,r=e.pageY-t.top;if(this._ownerSVGElement){let s=this._ownerSVGElement.getScreenCTM();if(s){let o=this._ownerSVGElement.createSVGPoint();return o.x=a,o.y=r,o.matrixTransform(s.inverse())}}return{x:a,y:r}}_getConstrainedPointerPosition(n){let t=this._dropContainer?this._dropContainer.lockAxis:null,{x:e,y:a}=this.constrainPosition?this.constrainPosition(n,this,this._initialDomRect,this._pickupPositionInElement):n;if(this.lockAxis===`x`||t===`x`?a=this._pickupPositionOnPage.y-(this.constrainPosition?this._pickupPositionInElement.y:0):(this.lockAxis===`y`||t===`y`)&&(e=this._pickupPositionOnPage.x-(this.constrainPosition?this._pickupPositionInElement.x:0)),this._boundaryRect){let{x:r,y:s}=this.constrainPosition?{x:0,y:0}:this._pickupPositionInElement,o=this._boundaryRect,{width:c,height:m}=this._getPreviewRect(),_=o.top+s,tt=o.bottom-(m-s),kt=o.left+r,gi=o.right-(c-r);e=pr(e,kt,gi),a=pr(a,_,tt)}return{x:e,y:a}}_updatePointerDirectionDelta(n){let{x:t,y:e}=n,a=this._pointerDirectionDelta,r=this._pointerPositionAtLastDirectionChange,s=Math.abs(t-r.x),o=Math.abs(e-r.y);return s>this._config.pointerDirectionChangeThreshold&&(a.x=t>r.x?1:-1,r.x=t),o>this._config.pointerDirectionChangeThreshold&&(a.y=e>r.y?1:-1,r.y=e),a}_toggleNativeDragInteractions(){if(!this._rootElement||!this._handles)return;let n=this._handles.length>0||!this.isDragging();n!==this._nativeInteractionsEnabled&&(this._nativeInteractionsEnabled=n,me(this._rootElement,n))}_removeRootElementListeners(){this._rootElementCleanups?.forEach(n=>n()),this._rootElementCleanups=void 0}_applyRootElementTransform(n,t){let e=1/this.scale,a=Ce(n*e,t*e),r=this._rootElement.style;this._initialTransform??=r.transform&&r.transform!=`none`?r.transform:``,r.transform=ii(a,this._initialTransform)}_applyPreviewTransform(n,t){let e=this._previewTemplate?.template?void 0:this._initialTransform,a=Ce(n,t);this._preview.setTransform(ii(a,e))}_getDragDistance(n){let t=this._pickupPositionOnPage;return t?{x:n.x-t.x,y:n.y-t.y}:{x:0,y:0}}_cleanupCachedDimensions(){this._boundaryRect=this._previewRect=void 0,this._parentPositions.clear()}_containInsideBoundaryOnResize(){let{x:n,y:t}=this._passiveTransform;if(n===0&&t===0||this.isDragging()||!this._boundaryElement)return;let e=this._rootElement.getBoundingClientRect(),a=this._boundaryElement.getBoundingClientRect();if(a.width===0&&a.height===0||e.width===0&&e.height===0)return;let r=a.left-e.left,s=e.right-a.right,o=a.top-e.top,c=e.bottom-a.bottom;a.width>e.width?(r>0&&(n+=r),s>0&&(n-=s)):n=0,a.height>e.height?(o>0&&(t+=o),c>0&&(t-=c)):t=0,(n!==this._passiveTransform.x||t!==this._passiveTransform.y)&&this.setFreeDragPosition({y:t,x:n})}_getDragStartDelay(n){let t=this.dragStartDelay;return typeof t==`number`?t:ye(n)?t.touch:t?t.mouse:0}_updateOnScroll(n){let t=this._parentPositions.handleScroll(n);if(t){let e=j(n);this._boundaryRect&&e!==this._boundaryElement&&e.contains(this._boundaryElement)&&Se(this._boundaryRect,t.top,t.left),this._pickupPositionOnPage.x+=t.left,this._pickupPositionOnPage.y+=t.top,this._dropContainer||(this._activeTransform.x-=t.left,this._activeTransform.y-=t.top,this._applyRootElementTransform(this._activeTransform.x,this._activeTransform.y))}}_getViewportScrollPosition(){return this._parentPositions.positions.get(this._document)?.scrollPosition||this._parentPositions.getViewportScrollPosition()}_getShadowRoot(){return this._cachedShadowRoot===void 0&&(this._cachedShadowRoot=yi(this._rootElement)),this._cachedShadowRoot}_getPreviewInsertionPoint(n,t){let e=this._previewContainer||`global`;if(e===`parent`)return n;if(e===`global`){let a=this._document;return t||a.fullscreenElement||a.webkitFullscreenElement||a.body}return Z(e)}_getPreviewRect(){return(!this._previewRect||!this._previewRect.width&&!this._previewRect.height)&&(this._previewRect=this._preview?this._preview.getBoundingClientRect():this._initialDomRect),this._previewRect}_nativeDragStart=n=>{if(this._handles.length){let t=this._getTargetHandle(n);t&&!this._disabledHandles.has(t)&&!this.disabled&&n.preventDefault()}else this.disabled||n.preventDefault()};_getTargetHandle(n){return this._handles.find(t=>n.target&&(n.target===t||t.contains(n.target)))}_conditionallyInsertAnchor(n,t,e){if(n===this._initialContainer)this._anchor?.remove(),this._anchor=null;else if(t===this._initialContainer&&t.hasAnchor){let a=this._anchor??=Hi(this._placeholder);a.classList.remove(dr),a.classList.add(`cdk-drag-anchor`),a.style.transform=``,e?e.before(a):Z(t.element).appendChild(a)}}};function pr(i,n,t){return Math.max(n,Math.min(t,i))}function ye(i){return i.type[0]===`t`}function Ts(i){i.preventDefault()}function vr(i,n,t){let e=gr(n,i.length-1),a=gr(t,i.length-1);if(e===a)return;let r=i[e],s=a<e?-1:1;for(let o=e;o!==a;o+=s)i[o]=i[o+s];i[a]=r}function gr(i,n){return Math.max(0,Math.min(n,i))}var ni=class{_dragDropRegistry;_element;_sortPredicate;_itemPositions=[];_activeDraggables;orientation=`vertical`;direction=`ltr`;constructor(n){this._dragDropRegistry=n}_previousSwap={drag:null,delta:0,overlaps:!1};start(n){this.withItems(n)}sort(n,t,e,a){let r=this._itemPositions,s=this._getItemIndexFromPointerPosition(n,t,e,a);if(s===-1&&r.length>0)return null;let o=this.orientation===`horizontal`,c=r.findIndex(at=>at.drag===n),m=r[s],_=r[c].clientRect,tt=m.clientRect,kt=c>s?1:-1,gi=this._getItemOffsetPx(_,tt,kt),ss=this._getSiblingOffsetPx(c,r,kt),os=r.slice();return vr(r,c,s),r.forEach((at,ls)=>{if(os[ls]===at)return;let mn=at.drag===n,_i=mn?gi:ss,dn=mn?n.getPlaceholderElement():at.drag.getRootElement();at.offset+=_i;let hn=Math.round(at.offset*(1/at.drag.scale));o?(dn.style.transform=ii(`translate3d(${hn}px, 0, 0)`,at.initialTransform),Se(at.clientRect,0,_i)):(dn.style.transform=ii(`translate3d(0, ${hn}px, 0)`,at.initialTransform),Se(at.clientRect,_i,0))}),this._previousSwap.overlaps=Wi(tt,t,e),this._previousSwap.drag=m.drag,this._previousSwap.delta=o?a.x:a.y,{previousIndex:c,currentIndex:s}}enter(n,t,e,a){let r=this._activeDraggables,s=r.indexOf(n),o=n.getPlaceholderElement();s>-1&&r.splice(s,1);let c=a==null||a<0?this._getItemIndexFromPointerPosition(n,t,e):a,m=r[c];if(m===n&&(m=r[c+1]),!m&&(c==null||c===-1||c<r.length-1)&&this._shouldEnterAsFirstChild(t,e)&&(m=r[0]),m&&!this._dragDropRegistry.isDragging(m)){let _=m.getRootElement();_.parentElement.insertBefore(o,_),r.splice(c,0,n)}else this._element.appendChild(o),r.push(n);o.style.transform=``,this._cacheItemPositions()}withItems(n){this._activeDraggables=n.slice(),this._cacheItemPositions()}withSortPredicate(n){this._sortPredicate=n}reset(){this._activeDraggables?.forEach(n=>{let t=n.getRootElement();if(t){let e=this._itemPositions.find(a=>a.drag===n)?.initialTransform;t.style.transform=e||``}}),this._itemPositions=[],this._activeDraggables=[],this._previousSwap.drag=null,this._previousSwap.delta=0,this._previousSwap.overlaps=!1}getActiveItemsSnapshot(){return this._activeDraggables}getItemIndex(n){return this._getVisualItemPositions().findIndex(t=>t.drag===n)}getItemAtIndex(n){return this._getVisualItemPositions()[n]?.drag||null}updateOnScroll(n,t){this._itemPositions.forEach(({clientRect:e})=>{Se(e,n,t)}),this._itemPositions.forEach(({drag:e})=>{this._dragDropRegistry.isDragging(e)&&e._sortFromLastPointerPosition()})}withElementContainer(n){this._element=n}_cacheItemPositions(){let n=this.orientation===`horizontal`;this._itemPositions=this._activeDraggables.map(t=>{let e=t.getVisibleElement();return{drag:t,offset:0,initialTransform:e.style.transform||``,clientRect:Zi(e)}}).sort((t,e)=>n?t.clientRect.left-e.clientRect.left:t.clientRect.top-e.clientRect.top)}_getVisualItemPositions(){return this.orientation===`horizontal`&&this.direction===`rtl`?this._itemPositions.slice().reverse():this._itemPositions}_getItemOffsetPx(n,t,e){let a=this.orientation===`horizontal`,r=a?t.left-n.left:t.top-n.top;return e===-1&&(r+=a?t.width-n.width:t.height-n.height),r}_getSiblingOffsetPx(n,t,e){let a=this.orientation===`horizontal`,r=t[n].clientRect,s=t[n+e*-1],o=r[a?`width`:`height`]*e;if(s){let c=a?`left`:`top`,m=a?`right`:`bottom`;e===-1?o-=s.clientRect[c]-r[m]:o+=r[c]-s.clientRect[m]}return o}_shouldEnterAsFirstChild(n,t){if(!this._activeDraggables.length)return!1;let e=this._itemPositions,a=this.orientation===`horizontal`;if(e[0].drag!==this._activeDraggables[0]){let s=e[e.length-1].clientRect;return a?n>=s.right:t>=s.bottom}else{let s=e[0].clientRect;return a?n<=s.left:t<=s.top}}_getItemIndexFromPointerPosition(n,t,e,a){let r=this.orientation===`horizontal`,s=this._itemPositions.findIndex(({drag:o,clientRect:c})=>{if(o===n)return!1;if(a){let m=r?a.x:a.y;if(o===this._previousSwap.drag&&this._previousSwap.overlaps&&m===this._previousSwap.delta)return!1}return r?t>=Math.floor(c.left)&&t<Math.floor(c.right):e>=Math.floor(c.top)&&e<Math.floor(c.bottom)});return s===-1||!this._sortPredicate(s,n)?-1:s}};var qi=class{_document;_dragDropRegistry;_element;_sortPredicate;_rootNode;_activeItems;_previousSwap={drag:null,deltaX:0,deltaY:0,overlaps:!1};_relatedNodes=[];constructor(n,t){this._document=n,this._dragDropRegistry=t}start(n){let t=this._element.childNodes;this._relatedNodes=[];for(let e=0;e<t.length;e++){let a=t[e];this._relatedNodes.push([a,a.nextSibling])}this.withItems(n)}sort(n,t,e,a){let r=this._getItemIndexFromPointerPosition(n,t,e),s=this._previousSwap;if(r===-1||this._activeItems[r]===n)return null;let o=this._activeItems[r];if(s.drag===o&&s.overlaps&&s.deltaX===a.x&&s.deltaY===a.y)return null;let c=this.getItemIndex(n),m=n.getPlaceholderElement(),_=o.getRootElement();r>c?_.after(m):_.before(m),vr(this._activeItems,c,r);let tt=this._getRootNode().elementFromPoint(t,e);return s.deltaX=a.x,s.deltaY=a.y,s.drag=o,s.overlaps=_===tt||_.contains(tt),{previousIndex:c,currentIndex:r}}enter(n,t,e,a){let r=this._activeItems.indexOf(n);r>-1&&this._activeItems.splice(r,1);let s=a==null||a<0?this._getItemIndexFromPointerPosition(n,t,e):a;s===-1&&(s=this._getClosestItemIndexToPointer(n,t,e));let o=this._activeItems[s];o&&!this._dragDropRegistry.isDragging(o)?(this._activeItems.splice(s,0,n),o.getRootElement().before(n.getPlaceholderElement())):(this._activeItems.push(n),this._element.appendChild(n.getPlaceholderElement()))}withItems(n){this._activeItems=n.slice()}withSortPredicate(n){this._sortPredicate=n}reset(){let n=this._element,t=this._previousSwap;for(let e=this._relatedNodes.length-1;e>-1;e--){let[a,r]=this._relatedNodes[e];a.parentNode===n&&a.nextSibling!==r&&(r===null?n.appendChild(a):r.parentNode===n&&n.insertBefore(a,r))}this._relatedNodes=[],this._activeItems=[],t.drag=null,t.deltaX=t.deltaY=0,t.overlaps=!1}getActiveItemsSnapshot(){return this._activeItems}getItemIndex(n){return this._activeItems.indexOf(n)}getItemAtIndex(n){return this._activeItems[n]||null}updateOnScroll(){this._activeItems.forEach(n=>{this._dragDropRegistry.isDragging(n)&&n._sortFromLastPointerPosition()})}withElementContainer(n){n!==this._element&&(this._element=n,this._rootNode=void 0)}_getItemIndexFromPointerPosition(n,t,e){let a=this._getRootNode().elementFromPoint(Math.floor(t),Math.floor(e)),r=a?this._activeItems.findIndex(s=>{let o=s.getRootElement();return a===o||o.contains(a)}):-1;return r===-1||!this._sortPredicate(r,n)?-1:r}_getRootNode(){return this._rootNode||(this._rootNode=yi(this._element)||this._document),this._rootNode}_getClosestItemIndexToPointer(n,t,e){if(this._activeItems.length===0)return-1;if(this._activeItems.length===1)return 0;let a=1/0,r=-1;for(let s=0;s<this._activeItems.length;s++){let o=this._activeItems[s];if(o!==n){let{x:c,y:m}=o.getRootElement().getBoundingClientRect(),_=Math.hypot(t-c,e-m);_<a&&(a=_,r=s)}}return r}};var _r=.05;var wr=.05;var mt=(function(i){return i[i.NONE=0]=`NONE`,i[i.UP=1]=`UP`,i[i.DOWN=2]=`DOWN`,i})(mt||{});var K=(function(i){return i[i.NONE=0]=`NONE`,i[i.LEFT=1]=`LEFT`,i[i.RIGHT=2]=`RIGHT`,i})(K||{});function xr(i,n){return new $i(n,i.get(Yi),i.get(Qo$1),i.get(Ie),i.get(Ht))}var $i=class{_dragDropRegistry;_ngZone;_viewportRuler;element;disabled=!1;sortingDisabled=!1;lockAxis=null;autoScrollDisabled=!1;autoScrollStep=2;hasAnchor=!1;enterPredicate=()=>!0;sortPredicate=()=>!0;beforeStarted=new J;entered=new J;exited=new J;dropped=new J;sorted=new J;receivingStarted=new J;receivingStopped=new J;data;_container;_isDragging=!1;_parentPositions;_sortStrategy;_domRect;_draggables=[];_siblings=[];_activeSiblings=/* @__PURE__ */ new Set;_viewportScrollSubscription=j$1.EMPTY;_verticalScrollDirection=mt.NONE;_horizontalScrollDirection=K.NONE;_scrollNode;_stopScrollTimers=new J;_cachedShadowRoot=null;_document;_scrollableElements=[];_initialScrollSnap;_direction=`ltr`;constructor(n,t,e,a,r){this._dragDropRegistry=t,this._ngZone=a,this._viewportRuler=r;let s=this.element=Z(n);this._document=e,this.withOrientation(`vertical`).withElementContainer(s),t.registerDropContainer(this),this._parentPositions=new ei(e)}dispose(){this._stopScrolling(),this._stopScrollTimers.complete(),this._viewportScrollSubscription.unsubscribe(),this.beforeStarted.complete(),this.entered.complete(),this.exited.complete(),this.dropped.complete(),this.sorted.complete(),this.receivingStarted.complete(),this.receivingStopped.complete(),this._activeSiblings.clear(),this._scrollNode=null,this._parentPositions.clear(),this._dragDropRegistry.removeDropContainer(this)}isDragging(){return this._isDragging}start(){this._draggingStarted(),this._notifyReceivingSiblings()}enter(n,t,e,a){this._draggingStarted(),a==null&&this.sortingDisabled&&(a=this._draggables.indexOf(n)),this._sortStrategy.enter(n,t,e,a),this._cacheParentPositions(),this._notifyReceivingSiblings(),this.entered.next({item:n,container:this,currentIndex:this.getItemIndex(n)})}exit(n){this._reset(),this.exited.next({item:n,container:this})}drop(n,t,e,a,r,s,o,c){this._reset(),this.dropped.next({item:n,currentIndex:t,previousIndex:e,container:this,previousContainer:a,isPointerOverContainer:r,distance:s,dropPoint:o,event:c})}withItems(n){let t=this._draggables;return this._draggables=n,n.forEach(e=>e._withDropContainer(this)),this.isDragging()&&(t.filter(a=>a.isDragging()).every(a=>n.indexOf(a)===-1)?this._reset():this._sortStrategy.withItems(this._draggables)),this}withDirection(n){return this._direction=n,this._sortStrategy instanceof ni&&(this._sortStrategy.direction=n),this}connectedTo(n){return this._siblings=n.slice(),this}withOrientation(n){if(n===`mixed`)this._sortStrategy=new qi(this._document,this._dragDropRegistry);else{let t=new ni(this._dragDropRegistry);t.direction=this._direction,t.orientation=n,this._sortStrategy=t}return this._sortStrategy.withElementContainer(this._container),this._sortStrategy.withSortPredicate((t,e)=>this.sortPredicate(t,e,this)),this}withScrollableParents(n){let t=this._container;return this._scrollableElements=n.indexOf(t)===-1?[t,...n]:n.slice(),this}withElementContainer(n){if(n===this._container)return this;Z(this.element);let e=this._scrollableElements.indexOf(this._container),a=this._scrollableElements.indexOf(n);return e>-1&&this._scrollableElements.splice(e,1),a>-1&&this._scrollableElements.splice(a,1),this._sortStrategy&&this._sortStrategy.withElementContainer(n),this._cachedShadowRoot=null,this._scrollableElements.unshift(n),this._container=n,this}getScrollableParents(){return this._scrollableElements}getItemIndex(n){return this._isDragging?this._sortStrategy.getItemIndex(n):this._draggables.indexOf(n)}getItemAtIndex(n){return this._isDragging?this._sortStrategy.getItemAtIndex(n):this._draggables[n]||null}isReceiving(){return this._activeSiblings.size>0}_sortItem(n,t,e,a){if(this.sortingDisabled||!this._domRect||!rr(this._domRect,_r,t,e))return;let r=this._sortStrategy.sort(n,t,e,a);r&&this.sorted.next({previousIndex:r.previousIndex,currentIndex:r.currentIndex,container:this,item:n})}_startScrollingIfNecessary(n,t){if(this.autoScrollDisabled)return;let e,a=mt.NONE,r=K.NONE;if(this._parentPositions.positions.forEach((s,o)=>{o===this._document||!s.clientRect||e||rr(s.clientRect,_r,n,t)&&([a,r]=Ms(o,s.clientRect,this._direction,n,t),(a||r)&&(e=o))}),!a&&!r){let{width:s,height:o}=this._viewportRuler.getViewportSize(),c={width:s,height:o,top:0,right:s,bottom:o,left:0};a=kr(c,t),r=yr(c,n),e=window}e&&(a!==this._verticalScrollDirection||r!==this._horizontalScrollDirection||e!==this._scrollNode)&&(this._verticalScrollDirection=a,this._horizontalScrollDirection=r,this._scrollNode=e,(a||r)&&e?this._ngZone.runOutsideAngular(this._startScrollInterval):this._stopScrolling())}_stopScrolling(){this._stopScrollTimers.next()}_draggingStarted(){let n=this._container.style;this.beforeStarted.next(),this._isDragging=!0,this._initialScrollSnap=n.msScrollSnapType||n.scrollSnapType||``,n.scrollSnapType=n.msScrollSnapType=`none`,this._sortStrategy.start(this._draggables),this._cacheParentPositions(),this._viewportScrollSubscription.unsubscribe(),this._listenToScrollEvents()}_cacheParentPositions(){this._parentPositions.cache(this._scrollableElements),this._domRect=this._parentPositions.positions.get(this._container).clientRect}_reset(){this._isDragging=!1;let n=this._container.style;n.scrollSnapType=n.msScrollSnapType=this._initialScrollSnap,this._siblings.forEach(t=>t._stopReceiving(this)),this._sortStrategy.reset(),this._stopScrolling(),this._viewportScrollSubscription.unsubscribe(),this._parentPositions.clear()}_startScrollInterval=()=>{this._stopScrolling(),Ig(0,Cg).pipe(im(this._stopScrollTimers)).subscribe(()=>{let n=this._scrollNode,t=this.autoScrollStep;this._verticalScrollDirection===mt.UP?n.scrollBy(0,-t):this._verticalScrollDirection===mt.DOWN&&n.scrollBy(0,t),this._horizontalScrollDirection===K.LEFT?n.scrollBy(-t,0):this._horizontalScrollDirection===K.RIGHT&&n.scrollBy(t,0)})};_isOverContainer(n,t){return this._domRect!=null&&Wi(this._domRect,n,t)}_getSiblingContainerFromPosition(n,t,e){return this._siblings.find(a=>a._canReceive(n,t,e))}_canReceive(n,t,e){if(!this._domRect||!Wi(this._domRect,t,e)||!this.enterPredicate(n,this))return!1;let a=this._getShadowRoot().elementFromPoint(t,e);return a?a===this._container||this._container.contains(a):!1}_startReceiving(n,t){let e=this._activeSiblings;!e.has(n)&&t.every(a=>this.enterPredicate(a,this)||this._draggables.indexOf(a)>-1)&&(e.add(n),this._cacheParentPositions(),this._listenToScrollEvents(),this.receivingStarted.next({initiator:n,receiver:this,items:t}))}_stopReceiving(n){this._activeSiblings.delete(n),this._viewportScrollSubscription.unsubscribe(),this.receivingStopped.next({initiator:n,receiver:this})}_listenToScrollEvents(){this._viewportScrollSubscription=this._dragDropRegistry.scrolled(this._getShadowRoot()).subscribe(n=>{if(this.isDragging()){let t=this._parentPositions.handleScroll(n);t&&this._sortStrategy.updateOnScroll(t.top,t.left)}else this.isReceiving()&&this._cacheParentPositions()})}_getShadowRoot(){if(!this._cachedShadowRoot){let n=yi(this._container);this._cachedShadowRoot=n||this._document}return this._cachedShadowRoot}_notifyReceivingSiblings(){let n=this._sortStrategy.getActiveItemsSnapshot().filter(t=>t.isDragging());this._siblings.forEach(t=>t._startReceiving(this,n))}};function kr(i,n){let{top:t,bottom:e,height:a}=i,r=a*wr;return n>=t-r&&n<=t+r?mt.UP:n>=e-r&&n<=e+r?mt.DOWN:mt.NONE}function yr(i,n){let{left:t,right:e,width:a}=i,r=a*wr;return n>=t-r&&n<=t+r?K.LEFT:n>=e-r&&n<=e+r?K.RIGHT:K.NONE}function Ms(i,n,t,e,a){let r=kr(n,a),s=yr(n,e),o=mt.NONE,c=K.NONE;if(r){let m=i.scrollTop;r===mt.UP?m>0&&(o=mt.UP):i.scrollHeight-m>i.clientHeight&&(o=mt.DOWN)}if(s){let m=i.scrollLeft;t===`rtl`?s===K.RIGHT?m<0&&(c=K.RIGHT):i.scrollWidth+m>i.clientWidth&&(c=K.LEFT):s===K.LEFT?m>0&&(c=K.LEFT):i.scrollWidth-m>i.clientWidth&&(c=K.RIGHT)}return[o,c]}var Ns=(()=>{class i{_injector=b(te);createDrag(t,e){return br(this._injector,t,e)}createDropList(t){return xr(this._injector,t)}static ɵfac=function(e){return new(e||i)};static ɵprov=Or$1({token:i,factory:i.ɵfac})}return i})();var ur=new A$1(`CDK_DRAG_PARENT`);var Is=new A$1(`CdkDragHandle`);var Sr=new A$1(`CDK_DRAG_CONFIG`);var Cr=new A$1(`CdkDropList`);var Dr=(()=>{class i{element=b(kr$1);dropContainer=b(Cr,{optional:!0,skipSelf:!0});_ngZone=b(Ie);_viewContainerRef=b(ji$1);_dir=b(vt,{optional:!0});_changeDetectorRef=b(Z0);_selfHandle=b(Is,{optional:!0,self:!0});_parentDrag=b(ur,{optional:!0,skipSelf:!0});_dragDropRegistry=b(Yi);_destroyed=new J;_handles=new Qn([]);_previewTemplate=null;_placeholderTemplate=null;_dragRef;data;lockAxis=null;rootElementSelector;boundaryElement;dragStartDelay;freeDragPosition;get disabled(){return this._disabled||!!(this.dropContainer&&this.dropContainer.disabled)}set disabled(t){this._disabled=t,this._dragRef.disabled=this._disabled}_disabled=!1;constrainPosition;previewClass;previewContainer;scale=1;started=new Ge;released=new Ge;ended=new Ge;entered=new Ge;exited=new Ge;dropped=new Ge;moved=new _(t=>{let e=this._dragRef.moved.pipe(_e$1(a=>({source:this,pointerPosition:a.pointerPosition,event:a.event,delta:a.delta,distance:a.distance}))).subscribe(t);return()=>{e.unsubscribe()}});_injector=b(te);constructor(){let t=this.dropContainer,e=b(Sr,{optional:!0});this._dragRef=br(this._injector,this.element,{dragStartThreshold:e&&e.dragStartThreshold!=null?e.dragStartThreshold:5,pointerDirectionChangeThreshold:e&&e.pointerDirectionChangeThreshold!=null?e.pointerDirectionChangeThreshold:5,zIndex:e?.zIndex}),this._dragRef.data=this,this._dragDropRegistry.registerDirectiveNode(this.element.nativeElement,this),e&&this._assignDefaults(e),t&&(t.addItem(this),t._dropListRef.beforeStarted.pipe(im(this._destroyed)).subscribe(()=>{this._dragRef.scale=this.scale})),this._syncInputs(this._dragRef),this._handleEvents(this._dragRef)}getPlaceholderElement(){return this._dragRef.getPlaceholderElement()}getRootElement(){return this._dragRef.getRootElement()}reset(){this._dragRef.reset()}resetToBoundary(){this._dragRef.resetToBoundary()}getFreeDragPosition(){return this._dragRef.getFreeDragPosition()}setFreeDragPosition(t){this._dragRef.setFreeDragPosition(t)}ngAfterViewInit(){Uv(()=>{this._updateRootElement(),this._setupHandlesListener(),this._dragRef.scale=this.scale,this.freeDragPosition&&this._dragRef.setFreeDragPosition(this.freeDragPosition)},{injector:this._injector})}ngOnChanges(t){let e=t.rootElementSelector,a=t.freeDragPosition;e&&!e.firstChange&&this._updateRootElement(),this._dragRef.scale=this.scale,a&&!a.firstChange&&this.freeDragPosition&&this._dragRef.setFreeDragPosition(this.freeDragPosition)}ngOnDestroy(){this.dropContainer&&this.dropContainer.removeItem(this),this._dragDropRegistry.removeDirectiveNode(this.element.nativeElement),this._ngZone.runOutsideAngular(()=>{this._handles.complete(),this._destroyed.next(),this._destroyed.complete(),this._dragRef.dispose()})}_addHandle(t){let e=this._handles.getValue();e.push(t),this._handles.next(e)}_removeHandle(t){let e=this._handles.getValue(),a=e.indexOf(t);a>-1&&(e.splice(a,1),this._handles.next(e))}_setPreviewTemplate(t){this._previewTemplate=t}_resetPreviewTemplate(t){t===this._previewTemplate&&(this._previewTemplate=null)}_setPlaceholderTemplate(t){this._placeholderTemplate=t}_resetPlaceholderTemplate(t){t===this._placeholderTemplate&&(this._placeholderTemplate=null)}_updateRootElement(){let t=this.element.nativeElement,e=t;this.rootElementSelector&&(e=t.closest!==void 0?t.closest(this.rootElementSelector):t.parentElement?.closest(this.rootElementSelector)),this._dragRef.withRootElement(e||t)}_getBoundaryElement(){let t=this.boundaryElement;return t?typeof t==`string`?this.element.nativeElement.closest(t):Z(t):null}_syncInputs(t){t.beforeStarted.subscribe(()=>{if(!t.isDragging()){let e=this._dir,a=this.dragStartDelay,r=this._placeholderTemplate?{template:this._placeholderTemplate.templateRef,context:this._placeholderTemplate.data,viewContainer:this._viewContainerRef}:null,s=this._previewTemplate?{template:this._previewTemplate.templateRef,context:this._previewTemplate.data,matchSize:this._previewTemplate.matchSize,viewContainer:this._viewContainerRef}:null;t.disabled=this.disabled,t.lockAxis=this.lockAxis,t.scale=this.scale,t.dragStartDelay=typeof a==`object`&&a?a:q$1(a),t.constrainPosition=this.constrainPosition,t.previewClass=this.previewClass,t.withBoundaryElement(this._getBoundaryElement()).withPlaceholderTemplate(r).withPreviewTemplate(s).withPreviewContainer(this.previewContainer||`global`),e&&t.withDirection(e.value)}}),t.beforeStarted.pipe(ln$1(1)).subscribe(()=>{if(this._parentDrag){t.withParent(this._parentDrag._dragRef);return}let e=this.element.nativeElement.parentElement;for(;e;){let a=this._dragDropRegistry.getDragDirectiveForNode(e);if(a){t.withParent(a._dragRef);break}e=e.parentElement}})}_handleEvents(t){t.started.subscribe(e=>{this.started.emit({source:this,event:e.event}),this._changeDetectorRef.markForCheck()}),t.released.subscribe(e=>{this.released.emit({source:this,event:e.event})}),t.ended.subscribe(e=>{this.ended.emit({source:this,distance:e.distance,dropPoint:e.dropPoint,event:e.event}),this._changeDetectorRef.markForCheck()}),t.entered.subscribe(e=>{this.entered.emit({container:e.container.data,item:this,currentIndex:e.currentIndex})}),t.exited.subscribe(e=>{this.exited.emit({container:e.container.data,item:this})}),t.dropped.subscribe(e=>{this.dropped.emit({previousIndex:e.previousIndex,currentIndex:e.currentIndex,previousContainer:e.previousContainer.data,container:e.container.data,isPointerOverContainer:e.isPointerOverContainer,item:this,distance:e.distance,dropPoint:e.dropPoint,event:e.event})})}_assignDefaults(t){let{lockAxis:e,dragStartDelay:a,constrainPosition:r,previewClass:s,boundaryElement:o,draggingDisabled:c,rootElementSelector:m,previewContainer:_}=t;this.disabled=c??!1,this.dragStartDelay=a||0,this.lockAxis=e||null,r&&(this.constrainPosition=r),s&&(this.previewClass=s),o&&(this.boundaryElement=o),m&&(this.rootElementSelector=m),_&&(this.previewContainer=_)}_setupHandlesListener(){this._handles.pipe(am(t=>{let e=t.map(a=>a.element);this._selfHandle&&this.rootElementSelector&&e.push(this.element),this._dragRef.withHandles(e)}),om(t=>zg(...t.map(e=>e._stateChanges.pipe(ru$1(e))))),im(this._destroyed)).subscribe(t=>{let e=this._dragRef,a=t.element.nativeElement;t.disabled?e.disableHandle(a):e.enableHandle(a)})}static ɵfac=function(e){return new(e||i)};static ɵdir=qE({type:i,selectors:[[``,`cdkDrag`,``]],hostAttrs:[1,`cdk-drag`],hostVars:4,hostBindings:function(e,a){e&2&&Hh(`cdk-drag-disabled`,a.disabled)(`cdk-drag-dragging`,a._dragRef.isDragging())},inputs:{data:[0,`cdkDragData`,`data`],lockAxis:[0,`cdkDragLockAxis`,`lockAxis`],rootElementSelector:[0,`cdkDragRootElement`,`rootElementSelector`],boundaryElement:[0,`cdkDragBoundary`,`boundaryElement`],dragStartDelay:[0,`cdkDragStartDelay`,`dragStartDelay`],freeDragPosition:[0,`cdkDragFreeDragPosition`,`freeDragPosition`],disabled:[2,`cdkDragDisabled`,`disabled`,K0],constrainPosition:[0,`cdkDragConstrainPosition`,`constrainPosition`],previewClass:[0,`cdkDragPreviewClass`,`previewClass`],previewContainer:[0,`cdkDragPreviewContainer`,`previewContainer`],scale:[2,`cdkDragScale`,`scale`,J0]},outputs:{started:`cdkDragStarted`,released:`cdkDragReleased`,ended:`cdkDragEnded`,entered:`cdkDragEntered`,exited:`cdkDragExited`,dropped:`cdkDragDropped`,moved:`cdkDragMoved`},exportAs:[`cdkDrag`],features:[Pw([{provide:ur,useExisting:i}]),uy]})}return i})();var Qi=new A$1(`CdkDropListGroup`);var Tr=(()=>{class i{_items=/* @__PURE__ */ new Set;disabled=!1;ngOnDestroy(){this._items.clear()}static ɵfac=function(e){return new(e||i)};static ɵdir=qE({type:i,selectors:[[``,`cdkDropListGroup`,``]],inputs:{disabled:[2,`cdkDropListGroupDisabled`,`disabled`,K0]},exportAs:[`cdkDropListGroup`],features:[Pw([{provide:Qi,useExisting:i}])]})}return i})();var ai=(()=>{class i{element=b(kr$1);_changeDetectorRef=b(Z0);_scrollDispatcher=b(Me);_dir=b(vt,{optional:!0});_group=b(Qi,{optional:!0,skipSelf:!0});_latestSortedRefs;_destroyed=new J;_scrollableParentsResolved=!1;static _dropLists=[];_dropListRef;connectedTo=[];data;orientation=`vertical`;id=b(it).getId(`cdk-drop-list-`);lockAxis=null;get disabled(){return this._disabled||!!this._group&&this._group.disabled}set disabled(t){this._dropListRef.disabled=this._disabled=t}_disabled=!1;sortingDisabled=!1;enterPredicate=()=>!0;sortPredicate=()=>!0;autoScrollDisabled=!1;autoScrollStep;elementContainerSelector=null;hasAnchor=!1;dropped=new Ge;entered=new Ge;exited=new Ge;sorted=new Ge;_unsortedItems=/* @__PURE__ */ new Set;constructor(){let t=b(Sr,{optional:!0}),e=b(te);this._dropListRef=xr(e,this.element),this._dropListRef.data=this,t&&this._assignDefaults(t),this._dropListRef.enterPredicate=(a,r)=>this.enterPredicate(a.data,r.data),this._dropListRef.sortPredicate=(a,r,s)=>this.sortPredicate(a,r.data,s.data),this._setupInputSyncSubscription(this._dropListRef),this._handleEvents(this._dropListRef),i._dropLists.push(this),this._group&&this._group._items.add(this)}addItem(t){this._unsortedItems.add(t),t._dragRef._withDropContainer(this._dropListRef),this._dropListRef.isDragging()&&this._syncItemsWithRef(this.getSortedItems().map(e=>e._dragRef))}removeItem(t){if(this._unsortedItems.delete(t),this._latestSortedRefs){let e=this._latestSortedRefs.indexOf(t._dragRef);e>-1&&(this._latestSortedRefs.splice(e,1),this._syncItemsWithRef(this._latestSortedRefs))}}getSortedItems(){return Array.from(this._unsortedItems).sort((t,e)=>t._dragRef.getVisibleElement().compareDocumentPosition(e._dragRef.getVisibleElement())&Node.DOCUMENT_POSITION_FOLLOWING?-1:1)}ngOnDestroy(){let t=i._dropLists.indexOf(this);t>-1&&i._dropLists.splice(t,1),this._group&&this._group._items.delete(this),this._latestSortedRefs=void 0,this._unsortedItems.clear(),this._dropListRef.dispose(),this._destroyed.next(),this._destroyed.complete()}_setupInputSyncSubscription(t){this._dir&&this._dir.change.pipe(ru$1(this._dir.value),im(this._destroyed)).subscribe(e=>t.withDirection(e)),t.beforeStarted.subscribe(()=>{let e=re(this.connectedTo).map(a=>{if(typeof a==`string`)return i._dropLists.find(s=>s.id===a);return a});if(this._group&&this._group._items.forEach(a=>{e.indexOf(a)===-1&&e.push(a)}),!this._scrollableParentsResolved){let a=this._scrollDispatcher.getAncestorScrollContainers(this.element).map(r=>r.getElementRef().nativeElement);this._dropListRef.withScrollableParents(a),this._scrollableParentsResolved=!0}if(this.elementContainerSelector){let a=this.element.nativeElement.querySelector(this.elementContainerSelector);t.withElementContainer(a)}t.disabled=this.disabled,t.lockAxis=this.lockAxis,t.sortingDisabled=this.sortingDisabled,t.autoScrollDisabled=this.autoScrollDisabled,t.autoScrollStep=q$1(this.autoScrollStep,2),t.hasAnchor=this.hasAnchor,t.connectedTo(e.filter(a=>a&&a!==this).map(a=>a._dropListRef)).withOrientation(this.orientation)})}_handleEvents(t){t.beforeStarted.subscribe(()=>{this._syncItemsWithRef(this.getSortedItems().map(e=>e._dragRef)),this._changeDetectorRef.markForCheck()}),t.entered.subscribe(e=>{this.entered.emit({container:this,item:e.item.data,currentIndex:e.currentIndex})}),t.exited.subscribe(e=>{this.exited.emit({container:this,item:e.item.data}),this._changeDetectorRef.markForCheck()}),t.sorted.subscribe(e=>{this.sorted.emit({previousIndex:e.previousIndex,currentIndex:e.currentIndex,container:this,item:e.item.data})}),t.dropped.subscribe(e=>{this.dropped.emit({previousIndex:e.previousIndex,currentIndex:e.currentIndex,previousContainer:e.previousContainer.data,container:e.container.data,item:e.item.data,isPointerOverContainer:e.isPointerOverContainer,distance:e.distance,dropPoint:e.dropPoint,event:e.event}),this._changeDetectorRef.markForCheck()}),zg(t.receivingStarted,t.receivingStopped).subscribe(()=>this._changeDetectorRef.markForCheck())}_assignDefaults(t){let{lockAxis:e,draggingDisabled:a,sortingDisabled:r,listAutoScrollDisabled:s,listOrientation:o}=t;this.disabled=a??!1,this.sortingDisabled=r??!1,this.autoScrollDisabled=s??!1,this.orientation=o||`vertical`,this.lockAxis=e||null}_syncItemsWithRef(t){this._latestSortedRefs=t,this._dropListRef.withItems(t)}static ɵfac=function(e){return new(e||i)};static ɵdir=qE({type:i,selectors:[[``,`cdkDropList`,``],[`cdk-drop-list`]],hostAttrs:[1,`cdk-drop-list`],hostVars:7,hostBindings:function(e,a){e&2&&(Th(`id`,a.id),Hh(`cdk-drop-list-disabled`,a.disabled)(`cdk-drop-list-dragging`,a._dropListRef.isDragging())(`cdk-drop-list-receiving`,a._dropListRef.isReceiving()))},inputs:{connectedTo:[0,`cdkDropListConnectedTo`,`connectedTo`],data:[0,`cdkDropListData`,`data`],orientation:[0,`cdkDropListOrientation`,`orientation`],id:`id`,lockAxis:[0,`cdkDropListLockAxis`,`lockAxis`],disabled:[2,`cdkDropListDisabled`,`disabled`,K0],sortingDisabled:[2,`cdkDropListSortingDisabled`,`sortingDisabled`,K0],enterPredicate:[0,`cdkDropListEnterPredicate`,`enterPredicate`],sortPredicate:[0,`cdkDropListSortPredicate`,`sortPredicate`],autoScrollDisabled:[2,`cdkDropListAutoScrollDisabled`,`autoScrollDisabled`,K0],autoScrollStep:[0,`cdkDropListAutoScrollStep`,`autoScrollStep`],elementContainerSelector:[0,`cdkDropListElementContainer`,`elementContainerSelector`],hasAnchor:[2,`cdkDropListHasAnchor`,`hasAnchor`,K0]},outputs:{dropped:`cdkDropListDropped`,entered:`cdkDropListEntered`,exited:`cdkDropListExited`,sorted:`cdkDropListSorted`},exportAs:[`cdkDropList`],features:[Pw([{provide:Qi,useValue:void 0},{provide:Cr,useExisting:i}])]})}return i})();var ri=(()=>{class i{static ɵfac=function(e){return new(e||i)};static ɵmod=$E({type:i});static ɵinj=Du({providers:[Ns],imports:[wi]})}return i})();var Es=new A$1(`ListOption`);var Xi=(()=>{class i{_elementRef=b(kr$1);static ɵfac=function(e){return new(e||i)};static ɵdir=qE({type:i,selectors:[[``,`matListItemTitle`,``]],hostAttrs:[1,`mat-mdc-list-item-title`,`mdc-list-item__primary-text`]})}return i})();var Ps=(()=>{class i{_elementRef=b(kr$1);static ɵfac=function(e){return new(e||i)};static ɵdir=qE({type:i,selectors:[[``,`matListItemLine`,``]],hostAttrs:[1,`mat-mdc-list-item-line`,`mdc-list-item__secondary-text`]})}return i})();var Ji=(()=>{class i{static ɵfac=function(e){return new(e||i)};static ɵdir=qE({type:i,selectors:[[``,`matListItemMeta`,``]],hostAttrs:[1,`mat-mdc-list-item-meta`,`mdc-list-item__end`]})}return i})();var Nr=(()=>{class i{_listOption=b(Es,{optional:!0});_isAlignedAtStart(){return!this._listOption||this._listOption?._getTogglePosition()===`after`}static ɵfac=function(e){return new(e||i)};static ɵdir=qE({type:i,hostVars:4,hostBindings:function(e,a){e&2&&Hh(`mdc-list-item__start`,a._isAlignedAtStart())(`mdc-list-item__end`,!a._isAlignedAtStart())}})}return i})();var Rs=(()=>{class i extends Nr{static ɵfac=(()=>{let t;return function(a){return(t||(t=Sy(i)))(a||i)}})();static ɵdir=qE({type:i,selectors:[[``,`matListItemAvatar`,``]],hostAttrs:[1,`mat-mdc-list-item-avatar`],features:[lh$1]})}return i})();var tn=(()=>{class i extends Nr{static ɵfac=(()=>{let t;return function(a){return(t||(t=Sy(i)))(a||i)}})();static ɵdir=qE({type:i,selectors:[[``,`matListItemIcon`,``]],hostAttrs:[1,`mat-mdc-list-item-icon`],features:[lh$1]})}return i})();var Os=new A$1(`MAT_LIST_CONFIG`);var De=(()=>{class i{_isNonInteractive=!0;get disableRipple(){return this._disableRipple}set disableRipple(t){this._disableRipple=lb(t)}_disableRipple=!1;get disabled(){return this._disabled()}set disabled(t){this._disabled.set(lb(t))}_disabled=Zo$1(!1);_defaultOptions=b(Os,{optional:!0});static ɵfac=function(e){return new(e||i)};static ɵdir=qE({type:i,hostVars:1,hostBindings:function(e,a){e&2&&Th(`aria-disabled`,a.disabled)},inputs:{disableRipple:`disableRipple`,disabled:`disabled`}})}return i})();var As=(()=>{class i{_elementRef=b(kr$1);_ngZone=b(Ie);_listBase=b(De,{optional:!0});_platform=b(A);_hostElement;_isButtonElement;_noopAnimations=_t$1();_avatars;_icons;set lines(t){this._explicitLines=q$1(t,null),this._updateItemLines(!1)}_explicitLines=null;get disableRipple(){return this.disabled||this._disableRipple||this._noopAnimations||!!this._listBase?.disableRipple}set disableRipple(t){this._disableRipple=lb(t)}_disableRipple=!1;get disabled(){return this._disabled()||!!this._listBase?.disabled}set disabled(t){this._disabled.set(lb(t))}_disabled=Zo$1(!1);_subscriptions=new j$1;_rippleRenderer=null;_hasUnscopedTextContent=!1;rippleConfig;get rippleDisabled(){return this.disableRipple||!!this.rippleConfig.disabled}constructor(){b(X).load(Ta);let t=b(eo$1,{optional:!0});this.rippleConfig=t||{},this._hostElement=this._elementRef.nativeElement,this._isButtonElement=this._hostElement.nodeName.toLowerCase()===`button`,this._listBase&&!this._listBase._isNonInteractive&&this._initInteractiveListItem(),this._isButtonElement&&!this._hostElement.hasAttribute(`type`)&&this._hostElement.setAttribute(`type`,`button`)}ngAfterViewInit(){this._monitorProjectedLinesAndTitle(),this._updateItemLines(!0)}ngOnDestroy(){this._subscriptions.unsubscribe(),this._rippleRenderer!==null&&this._rippleRenderer._removeTriggerEvents()}_hasIconOrAvatar(){return!!(this._avatars.length||this._icons.length)}_initInteractiveListItem(){this._hostElement.classList.add(`mat-mdc-list-item-interactive`),this._rippleRenderer=new $e(this,this._ngZone,this._hostElement,this._platform,b(te)),this._rippleRenderer.setupTriggerEvents(this._hostElement)}_monitorProjectedLinesAndTitle(){this._ngZone.runOutsideAngular(()=>{this._subscriptions.add(zg(this._lines.changes,this._titles.changes).subscribe(()=>this._updateItemLines(!1)))})}_updateItemLines(t){if(!this._lines||!this._titles||!this._unscopedContent)return;t&&this._checkDomForUnscopedTextContent();let e=this._explicitLines??this._inferLinesFromContent(),a=this._unscopedContent.nativeElement;if(this._hostElement.classList.toggle(`mat-mdc-list-item-single-line`,e<=1),this._hostElement.classList.toggle(`mdc-list-item--with-one-line`,e<=1),this._hostElement.classList.toggle(`mdc-list-item--with-two-lines`,e===2),this._hostElement.classList.toggle(`mdc-list-item--with-three-lines`,e===3),this._hasUnscopedTextContent){let r=this._titles.length===0&&e===1;a.classList.toggle(`mdc-list-item__primary-text`,r),a.classList.toggle(`mdc-list-item__secondary-text`,!r)}else a.classList.remove(`mdc-list-item__primary-text`),a.classList.remove(`mdc-list-item__secondary-text`)}_inferLinesFromContent(){let t=this._titles.length+this._lines.length;return this._hasUnscopedTextContent&&(t+=1),t}_checkDomForUnscopedTextContent(){this._hasUnscopedTextContent=Array.from(this._unscopedContent.nativeElement.childNodes).filter(t=>t.nodeType!==t.COMMENT_NODE).some(t=>!!(t.textContent&&t.textContent.trim()))}static ɵfac=function(e){return new(e||i)};static ɵdir=qE({type:i,contentQueries:function(e,a,r){if(e&1&&Oh(r,Rs,4)(r,tn,4),e&2){let s;ow(s=iw())&&(a._avatars=s),ow(s=iw())&&(a._icons=s)}},hostVars:4,hostBindings:function(e,a){e&2&&(Th(`aria-disabled`,a.disabled)(`disabled`,a._isButtonElement&&a.disabled||null),Hh(`mdc-list-item--disabled`,a.disabled))},inputs:{lines:`lines`,disableRipple:`disableRipple`,disabled:`disabled`}})}return i})();var Ir=(()=>{class i extends De{_isNonInteractive=!1;static ɵfac=(()=>{let t;return function(a){return(t||(t=Sy(i)))(a||i)}})();static ɵcmp=(function(){return HE({type:i,selectors:[[`mat-action-list`]],hostAttrs:[`role`,`group`,1,`mat-mdc-action-list`,`mat-mdc-list-base`,`mdc-list`],exportAs:[`matActionList`],features:[Pw([{provide:De,useExisting:i}]),lh$1],ngContentSelectors:[`*`],decls:1,vars:0,template:function(a,r){a&1&&(tw(),nw(0))},styles:[`.mdc-list {
  margin: 0;
  padding: 8px 0;
  list-style-type: none;
}
.mdc-list:focus {
  outline: none;
}

.mdc-list-item {
  display: flex;
  position: relative;
  justify-content: flex-start;
  overflow: hidden;
  padding: 0;
  align-items: stretch;
  cursor: pointer;
  padding-left: 16px;
  padding-right: 16px;
  background-color: var(--%NS%mat-list-list-item-container-color, transparent);
  border-radius: var(--%NS%mat-list-list-item-container-shape, var(--%NS%mat-sys-corner-none));
}
.mdc-list-item.mdc-list-item--selected {
  background-color: var(--%NS%mat-list-list-item-selected-container-color);
}
.mdc-list-item:focus {
  outline: 0;
}
.mdc-list-item.mdc-list-item--disabled {
  cursor: auto;
}
.mdc-list-item.mdc-list-item--with-one-line {
  height: var(--%NS%mat-list-list-item-one-line-container-height, 48px);
}
.mdc-list-item.mdc-list-item--with-one-line .mdc-list-item__start {
  align-self: center;
  margin-top: 0;
}
.mdc-list-item.mdc-list-item--with-one-line .mdc-list-item__end {
  align-self: center;
  margin-top: 0;
}
.mdc-list-item.mdc-list-item--with-two-lines {
  height: var(--%NS%mat-list-list-item-two-line-container-height, 64px);
}
.mdc-list-item.mdc-list-item--with-two-lines .mdc-list-item__start {
  align-self: flex-start;
  margin-top: 16px;
}
.mdc-list-item.mdc-list-item--with-two-lines .mdc-list-item__end {
  align-self: center;
  margin-top: 0;
}
.mdc-list-item.mdc-list-item--with-three-lines {
  height: var(--%NS%mat-list-list-item-three-line-container-height, 88px);
}
.mdc-list-item.mdc-list-item--with-three-lines .mdc-list-item__start {
  align-self: flex-start;
  margin-top: 16px;
}
.mdc-list-item.mdc-list-item--with-three-lines .mdc-list-item__end {
  align-self: flex-start;
  margin-top: 16px;
}
.mdc-list-item.mdc-list-item--%NS%selected::before, .mdc-list-item.mdc-list-item--%NS%selected:focus::before, .mdc-list-item:not(.mdc-list-item--selected):focus::before {
  position: absolute;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  top: 0;
  left: 0;
  content: "";
  pointer-events: none;
}

a.mdc-list-item {
  color: inherit;
  text-decoration: none;
}

.mdc-list-item__start {
  fill: currentColor;
  flex-shrink: 0;
  pointer-events: none;
}
.mdc-list-item--with-leading-icon .mdc-list-item__start {
  color: var(--%NS%mat-list-list-item-leading-icon-color, var(--%NS%mat-sys-on-surface-variant));
  width: var(--%NS%mat-list-list-item-leading-icon-size, 24px);
  height: var(--%NS%mat-list-list-item-leading-icon-size, 24px);
  margin-left: 16px;
  margin-right: 32px;
}
[dir=rtl] .mdc-list-item--with-leading-icon .mdc-list-item__start {
  margin-left: 32px;
  margin-right: 16px;
}
.mdc-list-item--%NS%with-leading-icon:hover .mdc-list-item__start {
  color: var(--%NS%mat-list-list-item-hover-leading-icon-color);
}
.mdc-list-item--with-leading-avatar .mdc-list-item__start {
  width: var(--%NS%mat-list-list-item-leading-avatar-size, 40px);
  height: var(--%NS%mat-list-list-item-leading-avatar-size, 40px);
  margin-left: 16px;
  margin-right: 16px;
  border-radius: 50%;
}
.mdc-list-item--with-leading-avatar .mdc-list-item__start, [dir=rtl] .mdc-list-item--with-leading-avatar .mdc-list-item__start {
  margin-left: 16px;
  margin-right: 16px;
  border-radius: 50%;
}

.mdc-list-item__end {
  flex-shrink: 0;
  pointer-events: none;
}
.mdc-list-item--with-trailing-meta .mdc-list-item__end {
  font-family: var(--%NS%mat-list-list-item-trailing-supporting-text-font, var(--%NS%mat-sys-label-small-font));
  line-height: var(--%NS%mat-list-list-item-trailing-supporting-text-line-height, var(--%NS%mat-sys-label-small-line-height));
  font-size: var(--%NS%mat-list-list-item-trailing-supporting-text-size, var(--%NS%mat-sys-label-small-size));
  font-weight: var(--%NS%mat-list-list-item-trailing-supporting-text-weight, var(--%NS%mat-sys-label-small-weight));
  letter-spacing: var(--%NS%mat-list-list-item-trailing-supporting-text-tracking, var(--%NS%mat-sys-label-small-tracking));
}
.mdc-list-item--with-trailing-icon .mdc-list-item__end {
  color: var(--%NS%mat-list-list-item-trailing-icon-color, var(--%NS%mat-sys-on-surface-variant));
  width: var(--%NS%mat-list-list-item-trailing-icon-size, 24px);
  height: var(--%NS%mat-list-list-item-trailing-icon-size, 24px);
}
.mdc-list-item--%NS%with-trailing-icon:hover .mdc-list-item__end {
  color: var(--%NS%mat-list-list-item-hover-trailing-icon-color);
}
.mdc-list-item.mdc-list-item--with-trailing-meta .mdc-list-item__end {
  color: var(--%NS%mat-list-list-item-trailing-supporting-text-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-list-item--selected.mdc-list-item--with-trailing-icon .mdc-list-item__end {
  color: var(--%NS%mat-list-list-item-selected-trailing-icon-color, var(--%NS%mat-sys-primary));
}

.mdc-list-item__content {
  text-overflow: ellipsis;
  white-space: nowrap;
  overflow: hidden;
  align-self: center;
  flex: 1;
  pointer-events: none;
}
.mdc-list-item--with-two-lines .mdc-list-item__content, .mdc-list-item--with-three-lines .mdc-list-item__content {
  align-self: stretch;
}

.mdc-list-item__primary-text {
  text-overflow: ellipsis;
  white-space: nowrap;
  overflow: hidden;
  color: var(--%NS%mat-list-list-item-label-text-color, var(--%NS%mat-sys-on-surface));
  font-family: var(--%NS%mat-list-list-item-label-text-font, var(--%NS%mat-sys-body-large-font));
  line-height: var(--%NS%mat-list-list-item-label-text-line-height, var(--%NS%mat-sys-body-large-line-height));
  font-size: var(--%NS%mat-list-list-item-label-text-size, var(--%NS%mat-sys-body-large-size));
  font-weight: var(--%NS%mat-list-list-item-label-text-weight, var(--%NS%mat-sys-body-large-weight));
  letter-spacing: var(--%NS%mat-list-list-item-label-text-tracking, var(--%NS%mat-sys-body-large-tracking));
}
.mdc-list-item:hover .mdc-list-item__primary-text {
  color: var(--%NS%mat-list-list-item-hover-label-text-color, var(--%NS%mat-sys-on-surface));
}
.mdc-list-item:focus .mdc-list-item__primary-text {
  color: var(--%NS%mat-list-list-item-focus-label-text-color, var(--%NS%mat-sys-on-surface));
}
.mdc-list-item--with-two-lines .mdc-list-item__primary-text, .mdc-list-item--with-three-lines .mdc-list-item__primary-text {
  display: block;
  margin-top: 0;
  line-height: normal;
  margin-bottom: -20px;
}
.mdc-list-item--with-two-lines .mdc-list-item__primary-text::before, .mdc-list-item--with-three-lines .mdc-list-item__primary-text::before {
  display: inline-block;
  width: 0;
  height: 28px;
  content: "";
  vertical-align: 0;
}
.mdc-list-item--with-two-lines .mdc-list-item__primary-text::after, .mdc-list-item--with-three-lines .mdc-list-item__primary-text::after {
  display: inline-block;
  width: 0;
  height: 20px;
  content: "";
  vertical-align: -20px;
}

.mdc-list-item__secondary-text {
  text-overflow: ellipsis;
  white-space: nowrap;
  overflow: hidden;
  display: block;
  margin-top: 0;
  color: var(--%NS%mat-list-list-item-supporting-text-color, var(--%NS%mat-sys-on-surface-variant));
  font-family: var(--%NS%mat-list-list-item-supporting-text-font, var(--%NS%mat-sys-body-medium-font));
  line-height: var(--%NS%mat-list-list-item-supporting-text-line-height, var(--%NS%mat-sys-body-medium-line-height));
  font-size: var(--%NS%mat-list-list-item-supporting-text-size, var(--%NS%mat-sys-body-medium-size));
  font-weight: var(--%NS%mat-list-list-item-supporting-text-weight, var(--%NS%mat-sys-body-medium-weight));
  letter-spacing: var(--%NS%mat-list-list-item-supporting-text-tracking, var(--%NS%mat-sys-body-medium-tracking));
}
.mdc-list-item__secondary-text::before {
  display: inline-block;
  width: 0;
  height: 20px;
  content: "";
  vertical-align: 0;
}
.mdc-list-item--with-three-lines .mdc-list-item__secondary-text {
  white-space: normal;
  line-height: 20px;
}
.mdc-list-item--with-overline .mdc-list-item__secondary-text {
  white-space: nowrap;
  line-height: auto;
}

.mdc-list-item--with-leading-radio.mdc-list-item,
.mdc-list-item--with-leading-checkbox.mdc-list-item,
.mdc-list-item--with-leading-icon.mdc-list-item,
.mdc-list-item--with-leading-avatar.mdc-list-item {
  padding-left: 0;
  padding-right: 16px;
}
[dir=rtl] .mdc-list-item--with-leading-radio.mdc-list-item,
[dir=rtl] .mdc-list-item--with-leading-checkbox.mdc-list-item,
[dir=rtl] .mdc-list-item--with-leading-icon.mdc-list-item,
[dir=rtl] .mdc-list-item--with-leading-avatar.mdc-list-item {
  padding-left: 16px;
  padding-right: 0;
}
.mdc-list-item--with-leading-radio.mdc-list-item--with-two-lines .mdc-list-item__primary-text,
.mdc-list-item--with-leading-checkbox.mdc-list-item--with-two-lines .mdc-list-item__primary-text,
.mdc-list-item--with-leading-icon.mdc-list-item--with-two-lines .mdc-list-item__primary-text,
.mdc-list-item--with-leading-avatar.mdc-list-item--with-two-lines .mdc-list-item__primary-text {
  display: block;
  margin-top: 0;
  line-height: normal;
  margin-bottom: -20px;
}
.mdc-list-item--with-leading-radio.mdc-list-item--with-two-lines .mdc-list-item__primary-text::before,
.mdc-list-item--with-leading-checkbox.mdc-list-item--with-two-lines .mdc-list-item__primary-text::before,
.mdc-list-item--with-leading-icon.mdc-list-item--with-two-lines .mdc-list-item__primary-text::before,
.mdc-list-item--with-leading-avatar.mdc-list-item--with-two-lines .mdc-list-item__primary-text::before {
  display: inline-block;
  width: 0;
  height: 32px;
  content: "";
  vertical-align: 0;
}
.mdc-list-item--with-leading-radio.mdc-list-item--with-two-lines .mdc-list-item__primary-text::after,
.mdc-list-item--with-leading-checkbox.mdc-list-item--with-two-lines .mdc-list-item__primary-text::after,
.mdc-list-item--with-leading-icon.mdc-list-item--with-two-lines .mdc-list-item__primary-text::after,
.mdc-list-item--with-leading-avatar.mdc-list-item--with-two-lines .mdc-list-item__primary-text::after {
  display: inline-block;
  width: 0;
  height: 20px;
  content: "";
  vertical-align: -20px;
}
.mdc-list-item--with-leading-radio.mdc-list-item--with-two-lines.mdc-list-item--with-trailing-meta .mdc-list-item__end,
.mdc-list-item--with-leading-checkbox.mdc-list-item--with-two-lines.mdc-list-item--with-trailing-meta .mdc-list-item__end,
.mdc-list-item--with-leading-icon.mdc-list-item--with-two-lines.mdc-list-item--with-trailing-meta .mdc-list-item__end,
.mdc-list-item--with-leading-avatar.mdc-list-item--with-two-lines.mdc-list-item--with-trailing-meta .mdc-list-item__end {
  display: block;
  margin-top: 0;
  line-height: normal;
}
.mdc-list-item--with-leading-radio.mdc-list-item--with-two-lines.mdc-list-item--with-trailing-meta .mdc-list-item__end::before,
.mdc-list-item--with-leading-checkbox.mdc-list-item--with-two-lines.mdc-list-item--with-trailing-meta .mdc-list-item__end::before,
.mdc-list-item--with-leading-icon.mdc-list-item--with-two-lines.mdc-list-item--with-trailing-meta .mdc-list-item__end::before,
.mdc-list-item--with-leading-avatar.mdc-list-item--with-two-lines.mdc-list-item--with-trailing-meta .mdc-list-item__end::before {
  display: inline-block;
  width: 0;
  height: 32px;
  content: "";
  vertical-align: 0;
}

.mdc-list-item--with-trailing-icon.mdc-list-item, [dir=rtl] .mdc-list-item--with-trailing-icon.mdc-list-item {
  padding-left: 0;
  padding-right: 0;
}
.mdc-list-item--with-trailing-icon .mdc-list-item__end {
  margin-left: 16px;
  margin-right: 16px;
}

.mdc-list-item--with-trailing-meta.mdc-list-item {
  padding-left: 16px;
  padding-right: 0;
}
[dir=rtl] .mdc-list-item--with-trailing-meta.mdc-list-item {
  padding-left: 0;
  padding-right: 16px;
}
.mdc-list-item--with-trailing-meta .mdc-list-item__end {
  -webkit-user-select: none;
  user-select: none;
  margin-left: 28px;
  margin-right: 16px;
}
[dir=rtl] .mdc-list-item--with-trailing-meta .mdc-list-item__end {
  margin-left: 16px;
  margin-right: 28px;
}
.mdc-list-item--with-trailing-meta.mdc-list-item--with-three-lines .mdc-list-item__end, .mdc-list-item--with-trailing-meta.mdc-list-item--with-two-lines .mdc-list-item__end {
  display: block;
  line-height: normal;
  align-self: flex-start;
  margin-top: 0;
}
.mdc-list-item--with-trailing-meta.mdc-list-item--with-three-lines .mdc-list-item__end::before, .mdc-list-item--with-trailing-meta.mdc-list-item--with-two-lines .mdc-list-item__end::before {
  display: inline-block;
  width: 0;
  height: 28px;
  content: "";
  vertical-align: 0;
}

.mdc-list-item--with-leading-radio .mdc-list-item__start,
.mdc-list-item--with-leading-checkbox .mdc-list-item__start {
  margin-left: 8px;
  margin-right: 24px;
}
[dir=rtl] .mdc-list-item--with-leading-radio .mdc-list-item__start,
[dir=rtl] .mdc-list-item--with-leading-checkbox .mdc-list-item__start {
  margin-left: 24px;
  margin-right: 8px;
}
.mdc-list-item--with-leading-radio.mdc-list-item--with-two-lines .mdc-list-item__start,
.mdc-list-item--with-leading-checkbox.mdc-list-item--with-two-lines .mdc-list-item__start {
  align-self: flex-start;
  margin-top: 8px;
}

.mdc-list-item--with-trailing-radio.mdc-list-item,
.mdc-list-item--with-trailing-checkbox.mdc-list-item {
  padding-left: 16px;
  padding-right: 0;
}
[dir=rtl] .mdc-list-item--with-trailing-radio.mdc-list-item,
[dir=rtl] .mdc-list-item--with-trailing-checkbox.mdc-list-item {
  padding-left: 0;
  padding-right: 16px;
}
.mdc-list-item--with-trailing-radio.mdc-list-item--with-leading-icon, .mdc-list-item--with-trailing-radio.mdc-list-item--with-leading-avatar,
.mdc-list-item--with-trailing-checkbox.mdc-list-item--with-leading-icon,
.mdc-list-item--with-trailing-checkbox.mdc-list-item--with-leading-avatar {
  padding-left: 0;
}
[dir=rtl] .mdc-list-item--with-trailing-radio.mdc-list-item--with-leading-icon, [dir=rtl] .mdc-list-item--with-trailing-radio.mdc-list-item--with-leading-avatar,
[dir=rtl] .mdc-list-item--with-trailing-checkbox.mdc-list-item--with-leading-icon,
[dir=rtl] .mdc-list-item--with-trailing-checkbox.mdc-list-item--with-leading-avatar {
  padding-right: 0;
}
.mdc-list-item--with-trailing-radio .mdc-list-item__end,
.mdc-list-item--with-trailing-checkbox .mdc-list-item__end {
  margin-left: 24px;
  margin-right: 8px;
}
[dir=rtl] .mdc-list-item--with-trailing-radio .mdc-list-item__end,
[dir=rtl] .mdc-list-item--with-trailing-checkbox .mdc-list-item__end {
  margin-left: 8px;
  margin-right: 24px;
}
.mdc-list-item--with-trailing-radio.mdc-list-item--with-three-lines .mdc-list-item__end,
.mdc-list-item--with-trailing-checkbox.mdc-list-item--with-three-lines .mdc-list-item__end {
  align-self: flex-start;
  margin-top: 8px;
}

.mdc-list-group__subheader {
  margin: 0.75rem 16px;
}

.mdc-list-item--disabled .mdc-list-item__start,
.mdc-list-item--disabled .mdc-list-item__content,
.mdc-list-item--disabled .mdc-list-item__end {
  opacity: 1;
}
.mdc-list-item--disabled .mdc-list-item__primary-text,
.mdc-list-item--disabled .mdc-list-item__secondary-text {
  opacity: var(--%NS%mat-list-list-item-disabled-label-text-opacity, 0.3);
}
.mdc-list-item--disabled.mdc-list-item--with-leading-icon .mdc-list-item__start {
  color: var(--%NS%mat-list-list-item-disabled-leading-icon-color, var(--%NS%mat-sys-on-surface));
  opacity: var(--%NS%mat-list-list-item-disabled-leading-icon-opacity, 0.38);
}
.mdc-list-item--disabled.mdc-list-item--with-trailing-icon .mdc-list-item__end {
  color: var(--%NS%mat-list-list-item-disabled-trailing-icon-color, var(--%NS%mat-sys-on-surface));
  opacity: var(--%NS%mat-list-list-item-disabled-trailing-icon-opacity, 0.38);
}

.mat-mdc-list-item.mat-mdc-list-item-both-leading-and-trailing, [dir=rtl] .mat-mdc-list-item.mat-mdc-list-item-both-leading-and-trailing {
  padding-left: 0;
  padding-right: 0;
}

.mdc-list-item.mdc-list-item--disabled .mdc-list-item__primary-text {
  color: var(--%NS%mat-list-list-item-disabled-label-text-color, var(--%NS%mat-sys-on-surface));
}

.mdc-list-item:hover::before {
  background-color: var(--%NS%mat-list-list-item-hover-state-layer-color, var(--%NS%mat-sys-on-surface));
  opacity: var(--%NS%mat-list-list-item-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}

.mdc-list-item.mdc-list-item--%NS%disabled::before {
  background-color: var(--%NS%mat-list-list-item-disabled-state-layer-color, var(--%NS%mat-sys-on-surface));
  opacity: var(--%NS%mat-list-list-item-disabled-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}

.mdc-list-item:focus::before {
  background-color: var(--%NS%mat-list-list-item-focus-state-layer-color, var(--%NS%mat-sys-on-surface));
  opacity: var(--%NS%mat-list-list-item-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}

.mdc-list-item--disabled .mdc-radio,
.mdc-list-item--disabled .mdc-checkbox {
  opacity: var(--%NS%mat-list-list-item-disabled-label-text-opacity, 0.3);
}

.mdc-list-item--with-leading-avatar .mat-mdc-list-item-avatar {
  border-radius: var(--%NS%mat-list-list-item-leading-avatar-shape, var(--%NS%mat-sys-corner-full));
  background-color: var(--%NS%mat-list-list-item-leading-avatar-color, var(--%NS%mat-sys-primary-container));
}

.mat-mdc-list-item-icon {
  font-size: var(--%NS%mat-list-list-item-leading-icon-size, 24px);
}

@media (forced-colors: active) {
  a.mdc-list-item--%NS%activated::after {
    content: "";
    position: absolute;
    top: 50%;
    right: 16px;
    transform: translateY(-50%);
    width: 10px;
    height: 0;
    border-bottom: solid 10px;
    border-radius: 10px;
  }
  a.mdc-list-item--activated [dir=rtl]::after {
    right: auto;
    left: 16px;
  }
}

.mat-mdc-list-base {
  display: block;
}
.mat-mdc-list-base .mdc-list-item__start,
.mat-mdc-list-base .mdc-list-item__end,
.mat-mdc-list-base .mdc-list-item__content {
  pointer-events: auto;
}

.mat-mdc-list-item,
.mat-mdc-list-option {
  width: 100%;
  box-sizing: border-box;
  -webkit-tap-highlight-color: transparent;
}
.mat-mdc-list-item:not(.mat-mdc-list-item-interactive),
.mat-mdc-list-option:not(.mat-mdc-list-item-interactive) {
  cursor: default;
}
.mat-mdc-list-item .mat-divider-inset,
.mat-mdc-list-option .mat-divider-inset {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
}
.mat-mdc-list-item .mat-mdc-list-item-avatar ~ .mat-divider-inset,
.mat-mdc-list-option .mat-mdc-list-item-avatar ~ .mat-divider-inset {
  margin-left: 72px;
}
[dir=rtl] .mat-mdc-list-item .mat-mdc-list-item-avatar ~ .mat-divider-inset,
[dir=rtl] .mat-mdc-list-option .mat-mdc-list-item-avatar ~ .mat-divider-inset {
  margin-right: 72px;
}

.mat-mdc-list-item-interactive::before {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  content: "";
  opacity: 0;
  pointer-events: none;
  border-radius: inherit;
}

.mat-mdc-list-item > .mat-focus-indicator {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
}
.mat-mdc-list-item:focus-visible > .mat-focus-indicator::before {
  content: "";
}

.mat-mdc-list-item.mdc-list-item--with-three-lines .mat-mdc-list-item-line.mdc-list-item__secondary-text {
  white-space: nowrap;
  line-height: normal;
}
.mat-mdc-list-item.mdc-list-item--with-three-lines .mat-mdc-list-item-unscoped-content.mdc-list-item__secondary-text {
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
}

mat-action-list button {
  background: none;
  color: inherit;
  border: none;
  font: inherit;
  outline: inherit;
  -webkit-tap-highlight-color: transparent;
  text-align: start;
}
mat-action-list button::-moz-focus-inner {
  border: 0;
}

.mdc-list-item--with-leading-icon .mdc-list-item__start {
  margin-inline-start: var(--%NS%mat-list-list-item-leading-icon-start-space, 16px);
  margin-inline-end: var(--%NS%mat-list-list-item-leading-icon-end-space, 16px);
}

.mat-mdc-nav-list .mat-mdc-list-item {
  border-radius: var(--%NS%mat-list-active-indicator-shape, var(--%NS%mat-sys-corner-full));
  --%NS%mat-focus-indicator-border-radius: var(--%NS%mat-list-active-indicator-shape, var(--%NS%mat-sys-corner-full));
}
.mat-mdc-nav-list .mat-mdc-list-item.mdc-list-item--activated {
  background-color: var(--%NS%mat-list-active-indicator-color, var(--%NS%mat-sys-secondary-container));
}
`],encapsulation:2})})()}return i})();var de=(()=>{class i extends As{_lines;_titles;_meta;_unscopedContent;_itemText;get activated(){return this._activated}set activated(t){this._activated=lb(t)}_activated=!1;_getAriaCurrent(){return this._hostElement.nodeName===`A`&&this._activated?`page`:null}_hasBothLeadingAndTrailing(){return this._meta.length!==0&&(this._avatars.length!==0||this._icons.length!==0)}static ɵfac=(()=>{let t;return function(a){return(t||(t=Sy(i)))(a||i)}})();static ɵcmp=(function(){let t=[`unscopedContent`],e=[`text`],a=[[[``,`matListItemAvatar`,``],[``,`matListItemIcon`,``]],[[``,`matListItemTitle`,``]],[[``,`matListItemLine`,``]],`*`,[[``,`matListItemMeta`,``]],[[`mat-divider`]]];return HE({type:i,selectors:[[`mat-list-item`],[`a`,`mat-list-item`,``],[`button`,`mat-list-item`,``]],contentQueries:function(o,c,m){if(o&1&&Oh(m,Ps,5)(m,Xi,5)(m,Ji,5),o&2){let _;ow(_=iw())&&(c._lines=_),ow(_=iw())&&(c._titles=_),ow(_=iw())&&(c._meta=_)}},viewQuery:function(o,c){if(o&1&&kh(t,5)(e,5),o&2){let m;ow(m=iw())&&(c._unscopedContent=m.first),ow(m=iw())&&(c._itemText=m.first)}},hostAttrs:[1,`mat-mdc-list-item`,`mdc-list-item`],hostVars:13,hostBindings:function(o,c){o&2&&(Th(`aria-current`,c._getAriaCurrent()),Hh(`mdc-list-item--activated`,c.activated)(`mdc-list-item--with-leading-avatar`,c._avatars.length!==0)(`mdc-list-item--with-leading-icon`,c._icons.length!==0)(`mdc-list-item--with-trailing-meta`,c._meta.length!==0)(`mat-mdc-list-item-both-leading-and-trailing`,c._hasBothLeadingAndTrailing())(`_mat-animation-noopable`,c._noopAnimations))},inputs:{activated:`activated`},exportAs:[`matListItem`],features:[lh$1],ngContentSelectors:[`[matListItemAvatar],[matListItemIcon]`,`[matListItemTitle]`,`[matListItemLine]`,`*`,`[matListItemMeta]`,`mat-divider`],decls:10,vars:0,consts:[[`unscopedContent`,``],[1,`mdc-list-item__content`],[1,`mat-mdc-list-item-unscoped-content`,3,`cdkObserveContent`],[1,`mat-focus-indicator`]],template:function(o,c){o&1&&(tw(a),nw(0),_i(1,`span`,1),nw(2,1),nw(3,2),_i(4,`span`,2,0),Ah$1(`cdkObserveContent`,function(){return c._updateItemLines(!0)}),nw(6,3),ol()(),nw(7,4),nw(8,5),_h(9,`div`,3))},dependencies:[zp],encapsulation:2})})()}return i})();var si=(()=>{class i extends De{_isNonInteractive=!1;static ɵfac=(()=>{let t;return function(a){return(t||(t=Sy(i)))(a||i)}})();static ɵcmp=(function(){return HE({type:i,selectors:[[`mat-nav-list`]],hostAttrs:[`role`,`navigation`,1,`mat-mdc-nav-list`,`mat-mdc-list-base`,`mdc-list`],exportAs:[`matNavList`],features:[Pw([{provide:De,useExisting:i}]),lh$1],ngContentSelectors:[`*`],decls:1,vars:0,template:function(a,r){a&1&&(tw(),nw(0))},styles:[`.mdc-list {
  margin: 0;
  padding: 8px 0;
  list-style-type: none;
}
.mdc-list:focus {
  outline: none;
}

.mdc-list-item {
  display: flex;
  position: relative;
  justify-content: flex-start;
  overflow: hidden;
  padding: 0;
  align-items: stretch;
  cursor: pointer;
  padding-left: 16px;
  padding-right: 16px;
  background-color: var(--%NS%mat-list-list-item-container-color, transparent);
  border-radius: var(--%NS%mat-list-list-item-container-shape, var(--%NS%mat-sys-corner-none));
}
.mdc-list-item.mdc-list-item--selected {
  background-color: var(--%NS%mat-list-list-item-selected-container-color);
}
.mdc-list-item:focus {
  outline: 0;
}
.mdc-list-item.mdc-list-item--disabled {
  cursor: auto;
}
.mdc-list-item.mdc-list-item--with-one-line {
  height: var(--%NS%mat-list-list-item-one-line-container-height, 48px);
}
.mdc-list-item.mdc-list-item--with-one-line .mdc-list-item__start {
  align-self: center;
  margin-top: 0;
}
.mdc-list-item.mdc-list-item--with-one-line .mdc-list-item__end {
  align-self: center;
  margin-top: 0;
}
.mdc-list-item.mdc-list-item--with-two-lines {
  height: var(--%NS%mat-list-list-item-two-line-container-height, 64px);
}
.mdc-list-item.mdc-list-item--with-two-lines .mdc-list-item__start {
  align-self: flex-start;
  margin-top: 16px;
}
.mdc-list-item.mdc-list-item--with-two-lines .mdc-list-item__end {
  align-self: center;
  margin-top: 0;
}
.mdc-list-item.mdc-list-item--with-three-lines {
  height: var(--%NS%mat-list-list-item-three-line-container-height, 88px);
}
.mdc-list-item.mdc-list-item--with-three-lines .mdc-list-item__start {
  align-self: flex-start;
  margin-top: 16px;
}
.mdc-list-item.mdc-list-item--with-three-lines .mdc-list-item__end {
  align-self: flex-start;
  margin-top: 16px;
}
.mdc-list-item.mdc-list-item--%NS%selected::before, .mdc-list-item.mdc-list-item--%NS%selected:focus::before, .mdc-list-item:not(.mdc-list-item--selected):focus::before {
  position: absolute;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  top: 0;
  left: 0;
  content: "";
  pointer-events: none;
}

a.mdc-list-item {
  color: inherit;
  text-decoration: none;
}

.mdc-list-item__start {
  fill: currentColor;
  flex-shrink: 0;
  pointer-events: none;
}
.mdc-list-item--with-leading-icon .mdc-list-item__start {
  color: var(--%NS%mat-list-list-item-leading-icon-color, var(--%NS%mat-sys-on-surface-variant));
  width: var(--%NS%mat-list-list-item-leading-icon-size, 24px);
  height: var(--%NS%mat-list-list-item-leading-icon-size, 24px);
  margin-left: 16px;
  margin-right: 32px;
}
[dir=rtl] .mdc-list-item--with-leading-icon .mdc-list-item__start {
  margin-left: 32px;
  margin-right: 16px;
}
.mdc-list-item--%NS%with-leading-icon:hover .mdc-list-item__start {
  color: var(--%NS%mat-list-list-item-hover-leading-icon-color);
}
.mdc-list-item--with-leading-avatar .mdc-list-item__start {
  width: var(--%NS%mat-list-list-item-leading-avatar-size, 40px);
  height: var(--%NS%mat-list-list-item-leading-avatar-size, 40px);
  margin-left: 16px;
  margin-right: 16px;
  border-radius: 50%;
}
.mdc-list-item--with-leading-avatar .mdc-list-item__start, [dir=rtl] .mdc-list-item--with-leading-avatar .mdc-list-item__start {
  margin-left: 16px;
  margin-right: 16px;
  border-radius: 50%;
}

.mdc-list-item__end {
  flex-shrink: 0;
  pointer-events: none;
}
.mdc-list-item--with-trailing-meta .mdc-list-item__end {
  font-family: var(--%NS%mat-list-list-item-trailing-supporting-text-font, var(--%NS%mat-sys-label-small-font));
  line-height: var(--%NS%mat-list-list-item-trailing-supporting-text-line-height, var(--%NS%mat-sys-label-small-line-height));
  font-size: var(--%NS%mat-list-list-item-trailing-supporting-text-size, var(--%NS%mat-sys-label-small-size));
  font-weight: var(--%NS%mat-list-list-item-trailing-supporting-text-weight, var(--%NS%mat-sys-label-small-weight));
  letter-spacing: var(--%NS%mat-list-list-item-trailing-supporting-text-tracking, var(--%NS%mat-sys-label-small-tracking));
}
.mdc-list-item--with-trailing-icon .mdc-list-item__end {
  color: var(--%NS%mat-list-list-item-trailing-icon-color, var(--%NS%mat-sys-on-surface-variant));
  width: var(--%NS%mat-list-list-item-trailing-icon-size, 24px);
  height: var(--%NS%mat-list-list-item-trailing-icon-size, 24px);
}
.mdc-list-item--%NS%with-trailing-icon:hover .mdc-list-item__end {
  color: var(--%NS%mat-list-list-item-hover-trailing-icon-color);
}
.mdc-list-item.mdc-list-item--with-trailing-meta .mdc-list-item__end {
  color: var(--%NS%mat-list-list-item-trailing-supporting-text-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-list-item--selected.mdc-list-item--with-trailing-icon .mdc-list-item__end {
  color: var(--%NS%mat-list-list-item-selected-trailing-icon-color, var(--%NS%mat-sys-primary));
}

.mdc-list-item__content {
  text-overflow: ellipsis;
  white-space: nowrap;
  overflow: hidden;
  align-self: center;
  flex: 1;
  pointer-events: none;
}
.mdc-list-item--with-two-lines .mdc-list-item__content, .mdc-list-item--with-three-lines .mdc-list-item__content {
  align-self: stretch;
}

.mdc-list-item__primary-text {
  text-overflow: ellipsis;
  white-space: nowrap;
  overflow: hidden;
  color: var(--%NS%mat-list-list-item-label-text-color, var(--%NS%mat-sys-on-surface));
  font-family: var(--%NS%mat-list-list-item-label-text-font, var(--%NS%mat-sys-body-large-font));
  line-height: var(--%NS%mat-list-list-item-label-text-line-height, var(--%NS%mat-sys-body-large-line-height));
  font-size: var(--%NS%mat-list-list-item-label-text-size, var(--%NS%mat-sys-body-large-size));
  font-weight: var(--%NS%mat-list-list-item-label-text-weight, var(--%NS%mat-sys-body-large-weight));
  letter-spacing: var(--%NS%mat-list-list-item-label-text-tracking, var(--%NS%mat-sys-body-large-tracking));
}
.mdc-list-item:hover .mdc-list-item__primary-text {
  color: var(--%NS%mat-list-list-item-hover-label-text-color, var(--%NS%mat-sys-on-surface));
}
.mdc-list-item:focus .mdc-list-item__primary-text {
  color: var(--%NS%mat-list-list-item-focus-label-text-color, var(--%NS%mat-sys-on-surface));
}
.mdc-list-item--with-two-lines .mdc-list-item__primary-text, .mdc-list-item--with-three-lines .mdc-list-item__primary-text {
  display: block;
  margin-top: 0;
  line-height: normal;
  margin-bottom: -20px;
}
.mdc-list-item--with-two-lines .mdc-list-item__primary-text::before, .mdc-list-item--with-three-lines .mdc-list-item__primary-text::before {
  display: inline-block;
  width: 0;
  height: 28px;
  content: "";
  vertical-align: 0;
}
.mdc-list-item--with-two-lines .mdc-list-item__primary-text::after, .mdc-list-item--with-three-lines .mdc-list-item__primary-text::after {
  display: inline-block;
  width: 0;
  height: 20px;
  content: "";
  vertical-align: -20px;
}

.mdc-list-item__secondary-text {
  text-overflow: ellipsis;
  white-space: nowrap;
  overflow: hidden;
  display: block;
  margin-top: 0;
  color: var(--%NS%mat-list-list-item-supporting-text-color, var(--%NS%mat-sys-on-surface-variant));
  font-family: var(--%NS%mat-list-list-item-supporting-text-font, var(--%NS%mat-sys-body-medium-font));
  line-height: var(--%NS%mat-list-list-item-supporting-text-line-height, var(--%NS%mat-sys-body-medium-line-height));
  font-size: var(--%NS%mat-list-list-item-supporting-text-size, var(--%NS%mat-sys-body-medium-size));
  font-weight: var(--%NS%mat-list-list-item-supporting-text-weight, var(--%NS%mat-sys-body-medium-weight));
  letter-spacing: var(--%NS%mat-list-list-item-supporting-text-tracking, var(--%NS%mat-sys-body-medium-tracking));
}
.mdc-list-item__secondary-text::before {
  display: inline-block;
  width: 0;
  height: 20px;
  content: "";
  vertical-align: 0;
}
.mdc-list-item--with-three-lines .mdc-list-item__secondary-text {
  white-space: normal;
  line-height: 20px;
}
.mdc-list-item--with-overline .mdc-list-item__secondary-text {
  white-space: nowrap;
  line-height: auto;
}

.mdc-list-item--with-leading-radio.mdc-list-item,
.mdc-list-item--with-leading-checkbox.mdc-list-item,
.mdc-list-item--with-leading-icon.mdc-list-item,
.mdc-list-item--with-leading-avatar.mdc-list-item {
  padding-left: 0;
  padding-right: 16px;
}
[dir=rtl] .mdc-list-item--with-leading-radio.mdc-list-item,
[dir=rtl] .mdc-list-item--with-leading-checkbox.mdc-list-item,
[dir=rtl] .mdc-list-item--with-leading-icon.mdc-list-item,
[dir=rtl] .mdc-list-item--with-leading-avatar.mdc-list-item {
  padding-left: 16px;
  padding-right: 0;
}
.mdc-list-item--with-leading-radio.mdc-list-item--with-two-lines .mdc-list-item__primary-text,
.mdc-list-item--with-leading-checkbox.mdc-list-item--with-two-lines .mdc-list-item__primary-text,
.mdc-list-item--with-leading-icon.mdc-list-item--with-two-lines .mdc-list-item__primary-text,
.mdc-list-item--with-leading-avatar.mdc-list-item--with-two-lines .mdc-list-item__primary-text {
  display: block;
  margin-top: 0;
  line-height: normal;
  margin-bottom: -20px;
}
.mdc-list-item--with-leading-radio.mdc-list-item--with-two-lines .mdc-list-item__primary-text::before,
.mdc-list-item--with-leading-checkbox.mdc-list-item--with-two-lines .mdc-list-item__primary-text::before,
.mdc-list-item--with-leading-icon.mdc-list-item--with-two-lines .mdc-list-item__primary-text::before,
.mdc-list-item--with-leading-avatar.mdc-list-item--with-two-lines .mdc-list-item__primary-text::before {
  display: inline-block;
  width: 0;
  height: 32px;
  content: "";
  vertical-align: 0;
}
.mdc-list-item--with-leading-radio.mdc-list-item--with-two-lines .mdc-list-item__primary-text::after,
.mdc-list-item--with-leading-checkbox.mdc-list-item--with-two-lines .mdc-list-item__primary-text::after,
.mdc-list-item--with-leading-icon.mdc-list-item--with-two-lines .mdc-list-item__primary-text::after,
.mdc-list-item--with-leading-avatar.mdc-list-item--with-two-lines .mdc-list-item__primary-text::after {
  display: inline-block;
  width: 0;
  height: 20px;
  content: "";
  vertical-align: -20px;
}
.mdc-list-item--with-leading-radio.mdc-list-item--with-two-lines.mdc-list-item--with-trailing-meta .mdc-list-item__end,
.mdc-list-item--with-leading-checkbox.mdc-list-item--with-two-lines.mdc-list-item--with-trailing-meta .mdc-list-item__end,
.mdc-list-item--with-leading-icon.mdc-list-item--with-two-lines.mdc-list-item--with-trailing-meta .mdc-list-item__end,
.mdc-list-item--with-leading-avatar.mdc-list-item--with-two-lines.mdc-list-item--with-trailing-meta .mdc-list-item__end {
  display: block;
  margin-top: 0;
  line-height: normal;
}
.mdc-list-item--with-leading-radio.mdc-list-item--with-two-lines.mdc-list-item--with-trailing-meta .mdc-list-item__end::before,
.mdc-list-item--with-leading-checkbox.mdc-list-item--with-two-lines.mdc-list-item--with-trailing-meta .mdc-list-item__end::before,
.mdc-list-item--with-leading-icon.mdc-list-item--with-two-lines.mdc-list-item--with-trailing-meta .mdc-list-item__end::before,
.mdc-list-item--with-leading-avatar.mdc-list-item--with-two-lines.mdc-list-item--with-trailing-meta .mdc-list-item__end::before {
  display: inline-block;
  width: 0;
  height: 32px;
  content: "";
  vertical-align: 0;
}

.mdc-list-item--with-trailing-icon.mdc-list-item, [dir=rtl] .mdc-list-item--with-trailing-icon.mdc-list-item {
  padding-left: 0;
  padding-right: 0;
}
.mdc-list-item--with-trailing-icon .mdc-list-item__end {
  margin-left: 16px;
  margin-right: 16px;
}

.mdc-list-item--with-trailing-meta.mdc-list-item {
  padding-left: 16px;
  padding-right: 0;
}
[dir=rtl] .mdc-list-item--with-trailing-meta.mdc-list-item {
  padding-left: 0;
  padding-right: 16px;
}
.mdc-list-item--with-trailing-meta .mdc-list-item__end {
  -webkit-user-select: none;
  user-select: none;
  margin-left: 28px;
  margin-right: 16px;
}
[dir=rtl] .mdc-list-item--with-trailing-meta .mdc-list-item__end {
  margin-left: 16px;
  margin-right: 28px;
}
.mdc-list-item--with-trailing-meta.mdc-list-item--with-three-lines .mdc-list-item__end, .mdc-list-item--with-trailing-meta.mdc-list-item--with-two-lines .mdc-list-item__end {
  display: block;
  line-height: normal;
  align-self: flex-start;
  margin-top: 0;
}
.mdc-list-item--with-trailing-meta.mdc-list-item--with-three-lines .mdc-list-item__end::before, .mdc-list-item--with-trailing-meta.mdc-list-item--with-two-lines .mdc-list-item__end::before {
  display: inline-block;
  width: 0;
  height: 28px;
  content: "";
  vertical-align: 0;
}

.mdc-list-item--with-leading-radio .mdc-list-item__start,
.mdc-list-item--with-leading-checkbox .mdc-list-item__start {
  margin-left: 8px;
  margin-right: 24px;
}
[dir=rtl] .mdc-list-item--with-leading-radio .mdc-list-item__start,
[dir=rtl] .mdc-list-item--with-leading-checkbox .mdc-list-item__start {
  margin-left: 24px;
  margin-right: 8px;
}
.mdc-list-item--with-leading-radio.mdc-list-item--with-two-lines .mdc-list-item__start,
.mdc-list-item--with-leading-checkbox.mdc-list-item--with-two-lines .mdc-list-item__start {
  align-self: flex-start;
  margin-top: 8px;
}

.mdc-list-item--with-trailing-radio.mdc-list-item,
.mdc-list-item--with-trailing-checkbox.mdc-list-item {
  padding-left: 16px;
  padding-right: 0;
}
[dir=rtl] .mdc-list-item--with-trailing-radio.mdc-list-item,
[dir=rtl] .mdc-list-item--with-trailing-checkbox.mdc-list-item {
  padding-left: 0;
  padding-right: 16px;
}
.mdc-list-item--with-trailing-radio.mdc-list-item--with-leading-icon, .mdc-list-item--with-trailing-radio.mdc-list-item--with-leading-avatar,
.mdc-list-item--with-trailing-checkbox.mdc-list-item--with-leading-icon,
.mdc-list-item--with-trailing-checkbox.mdc-list-item--with-leading-avatar {
  padding-left: 0;
}
[dir=rtl] .mdc-list-item--with-trailing-radio.mdc-list-item--with-leading-icon, [dir=rtl] .mdc-list-item--with-trailing-radio.mdc-list-item--with-leading-avatar,
[dir=rtl] .mdc-list-item--with-trailing-checkbox.mdc-list-item--with-leading-icon,
[dir=rtl] .mdc-list-item--with-trailing-checkbox.mdc-list-item--with-leading-avatar {
  padding-right: 0;
}
.mdc-list-item--with-trailing-radio .mdc-list-item__end,
.mdc-list-item--with-trailing-checkbox .mdc-list-item__end {
  margin-left: 24px;
  margin-right: 8px;
}
[dir=rtl] .mdc-list-item--with-trailing-radio .mdc-list-item__end,
[dir=rtl] .mdc-list-item--with-trailing-checkbox .mdc-list-item__end {
  margin-left: 8px;
  margin-right: 24px;
}
.mdc-list-item--with-trailing-radio.mdc-list-item--with-three-lines .mdc-list-item__end,
.mdc-list-item--with-trailing-checkbox.mdc-list-item--with-three-lines .mdc-list-item__end {
  align-self: flex-start;
  margin-top: 8px;
}

.mdc-list-group__subheader {
  margin: 0.75rem 16px;
}

.mdc-list-item--disabled .mdc-list-item__start,
.mdc-list-item--disabled .mdc-list-item__content,
.mdc-list-item--disabled .mdc-list-item__end {
  opacity: 1;
}
.mdc-list-item--disabled .mdc-list-item__primary-text,
.mdc-list-item--disabled .mdc-list-item__secondary-text {
  opacity: var(--%NS%mat-list-list-item-disabled-label-text-opacity, 0.3);
}
.mdc-list-item--disabled.mdc-list-item--with-leading-icon .mdc-list-item__start {
  color: var(--%NS%mat-list-list-item-disabled-leading-icon-color, var(--%NS%mat-sys-on-surface));
  opacity: var(--%NS%mat-list-list-item-disabled-leading-icon-opacity, 0.38);
}
.mdc-list-item--disabled.mdc-list-item--with-trailing-icon .mdc-list-item__end {
  color: var(--%NS%mat-list-list-item-disabled-trailing-icon-color, var(--%NS%mat-sys-on-surface));
  opacity: var(--%NS%mat-list-list-item-disabled-trailing-icon-opacity, 0.38);
}

.mat-mdc-list-item.mat-mdc-list-item-both-leading-and-trailing, [dir=rtl] .mat-mdc-list-item.mat-mdc-list-item-both-leading-and-trailing {
  padding-left: 0;
  padding-right: 0;
}

.mdc-list-item.mdc-list-item--disabled .mdc-list-item__primary-text {
  color: var(--%NS%mat-list-list-item-disabled-label-text-color, var(--%NS%mat-sys-on-surface));
}

.mdc-list-item:hover::before {
  background-color: var(--%NS%mat-list-list-item-hover-state-layer-color, var(--%NS%mat-sys-on-surface));
  opacity: var(--%NS%mat-list-list-item-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}

.mdc-list-item.mdc-list-item--%NS%disabled::before {
  background-color: var(--%NS%mat-list-list-item-disabled-state-layer-color, var(--%NS%mat-sys-on-surface));
  opacity: var(--%NS%mat-list-list-item-disabled-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}

.mdc-list-item:focus::before {
  background-color: var(--%NS%mat-list-list-item-focus-state-layer-color, var(--%NS%mat-sys-on-surface));
  opacity: var(--%NS%mat-list-list-item-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}

.mdc-list-item--disabled .mdc-radio,
.mdc-list-item--disabled .mdc-checkbox {
  opacity: var(--%NS%mat-list-list-item-disabled-label-text-opacity, 0.3);
}

.mdc-list-item--with-leading-avatar .mat-mdc-list-item-avatar {
  border-radius: var(--%NS%mat-list-list-item-leading-avatar-shape, var(--%NS%mat-sys-corner-full));
  background-color: var(--%NS%mat-list-list-item-leading-avatar-color, var(--%NS%mat-sys-primary-container));
}

.mat-mdc-list-item-icon {
  font-size: var(--%NS%mat-list-list-item-leading-icon-size, 24px);
}

@media (forced-colors: active) {
  a.mdc-list-item--%NS%activated::after {
    content: "";
    position: absolute;
    top: 50%;
    right: 16px;
    transform: translateY(-50%);
    width: 10px;
    height: 0;
    border-bottom: solid 10px;
    border-radius: 10px;
  }
  a.mdc-list-item--activated [dir=rtl]::after {
    right: auto;
    left: 16px;
  }
}

.mat-mdc-list-base {
  display: block;
}
.mat-mdc-list-base .mdc-list-item__start,
.mat-mdc-list-base .mdc-list-item__end,
.mat-mdc-list-base .mdc-list-item__content {
  pointer-events: auto;
}

.mat-mdc-list-item,
.mat-mdc-list-option {
  width: 100%;
  box-sizing: border-box;
  -webkit-tap-highlight-color: transparent;
}
.mat-mdc-list-item:not(.mat-mdc-list-item-interactive),
.mat-mdc-list-option:not(.mat-mdc-list-item-interactive) {
  cursor: default;
}
.mat-mdc-list-item .mat-divider-inset,
.mat-mdc-list-option .mat-divider-inset {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
}
.mat-mdc-list-item .mat-mdc-list-item-avatar ~ .mat-divider-inset,
.mat-mdc-list-option .mat-mdc-list-item-avatar ~ .mat-divider-inset {
  margin-left: 72px;
}
[dir=rtl] .mat-mdc-list-item .mat-mdc-list-item-avatar ~ .mat-divider-inset,
[dir=rtl] .mat-mdc-list-option .mat-mdc-list-item-avatar ~ .mat-divider-inset {
  margin-right: 72px;
}

.mat-mdc-list-item-interactive::before {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  content: "";
  opacity: 0;
  pointer-events: none;
  border-radius: inherit;
}

.mat-mdc-list-item > .mat-focus-indicator {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
}
.mat-mdc-list-item:focus-visible > .mat-focus-indicator::before {
  content: "";
}

.mat-mdc-list-item.mdc-list-item--with-three-lines .mat-mdc-list-item-line.mdc-list-item__secondary-text {
  white-space: nowrap;
  line-height: normal;
}
.mat-mdc-list-item.mdc-list-item--with-three-lines .mat-mdc-list-item-unscoped-content.mdc-list-item__secondary-text {
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
}

mat-action-list button {
  background: none;
  color: inherit;
  border: none;
  font: inherit;
  outline: inherit;
  -webkit-tap-highlight-color: transparent;
  text-align: start;
}
mat-action-list button::-moz-focus-inner {
  border: 0;
}

.mdc-list-item--with-leading-icon .mdc-list-item__start {
  margin-inline-start: var(--%NS%mat-list-list-item-leading-icon-start-space, 16px);
  margin-inline-end: var(--%NS%mat-list-list-item-leading-icon-end-space, 16px);
}

.mat-mdc-nav-list .mat-mdc-list-item {
  border-radius: var(--%NS%mat-list-active-indicator-shape, var(--%NS%mat-sys-corner-full));
  --%NS%mat-focus-indicator-border-radius: var(--%NS%mat-list-active-indicator-shape, var(--%NS%mat-sys-corner-full));
}
.mat-mdc-nav-list .mat-mdc-list-item.mdc-list-item--activated {
  background-color: var(--%NS%mat-list-active-indicator-color, var(--%NS%mat-sys-secondary-container));
}
`],encapsulation:2})})()}return i})();var zs=new A$1(`MAT_DRAWER_DEFAULT_AUTOSIZE`,{providedIn:`root`,factory:()=>!1});var Er=new A$1(`MAT_DRAWER_CONTAINER`);var Te=(()=>{class i extends ke$1{_platform=b(A);_changeDetectorRef=b(Z0);_element=b(kr$1);_ngZone=b(Ie);_isInert=!1;_container=b(nn);ngAfterContentInit(){this._container._contentMarginChanges.subscribe(()=>this._changeDetectorRef.markForCheck())}_drawerToggled(t){t.opened?this._ngZone.runOutsideAngular(()=>{t._animationEnd.pipe(Kg(50),ln$1(1)).subscribe(()=>this._updateInert())}):this._updateInert()}_drawerModeChanged(){this._updateInert()}_updateInert(){let t=this._container._isShowingBackdrop();if(t!==this._isInert){let e=this._element.nativeElement;this._isInert=t,t?e.setAttribute(`inert`,`true`):e.removeAttribute(`inert`)}}_shouldBeHidden(){if(this._platform.isBrowser)return!1;let{start:t,end:e}=this._container;return t!=null&&t.mode!==`over`&&t.opened||e!=null&&e.mode!==`over`&&e.opened}static ɵfac=(()=>{let t;return function(a){return(t||(t=Sy(i)))(a||i)}})();static ɵcmp=(function(){return HE({type:i,selectors:[[`mat-drawer-content`]],hostAttrs:[1,`mat-drawer-content`],hostVars:6,hostBindings:function(a,r){a&2&&(Vh(`margin-left`,r._container._contentMargins.left,`px`)(`margin-right`,r._container._contentMargins.right,`px`),Hh(`mat-drawer-content-hidden`,r._shouldBeHidden()))},features:[Pw([{provide:ke$1,useExisting:i}]),lh$1],ngContentSelectors:[`*`],decls:1,vars:0,template:function(a,r){a&1&&(tw(),nw(0))},encapsulation:2})})()}return i})();var en=(()=>{class i{_elementRef=b(kr$1);_focusTrapFactory=b(Wn);_focusMonitor=b(he$1);_platform=b(A);_ngZone=b(Ie);_renderer=b(Ja$1);_interactivityChecker=b($n);_doc=b(Qo$1);_isAnimating=!1;_container=b(Er,{optional:!0});_focusTrap=null;_elementFocusedBeforeDrawerWasOpened=null;_eventCleanups;_isAttached=!1;_anchor=null;get position(){return this._position}set position(t){t=t===`end`?`end`:`start`,t!==this._position&&(this._isAttached&&this._updatePositionInParent(t),this._position=t,this.onPositionChanged.emit())}_position=`start`;get mode(){return this._mode}set mode(t){this._mode=t,this._updateFocusTrapState(),this._modeChanged.next(),this._getContent()?._drawerModeChanged()}_mode=`over`;get disableClose(){return this._disableClose}set disableClose(t){this._disableClose=lb(t)}_disableClose=!1;get autoFocus(){return this._autoFocus??(this.mode===`side`?`dialog`:`first-tabbable`)}set autoFocus(t){(t===`true`||t===`false`||t==null)&&(t=lb(t)),this._autoFocus=t}_autoFocus;get opened(){return this._opened()}set opened(t){this.toggle(lb(t))}_opened=Zo$1(!1);_openedVia=null;_animationStarted=new J;_animationEnd=new J;openedChange=new Ge(!0);_openedStream=this.openedChange.pipe(cn$1(t=>t),_e$1(()=>{}));openedStart=this._animationStarted.pipe(cn$1(()=>this.opened),os(void 0));_closedStream=this.openedChange.pipe(cn$1(t=>!t),_e$1(()=>{}));closedStart=this._animationStarted.pipe(cn$1(()=>!this.opened),os(void 0));_destroyed=new J;onPositionChanged=new Ge;_content;_modeChanged=new J;_injector=b(te);_changeDetectorRef=b(Z0);constructor(){this.openedChange.pipe(im(this._destroyed)).subscribe(t=>{t?(this._elementFocusedBeforeDrawerWasOpened=this._doc.activeElement,this._takeFocus()):this._isFocusWithinDrawer()&&this._restoreFocus(this._openedVia||`program`)}),this._eventCleanups=this._ngZone.runOutsideAngular(()=>{let t=this._renderer,e=this._elementRef.nativeElement;return[t.listen(e,`keydown`,a=>{a.keyCode===27&&!this.disableClose&&!Mt(a)&&this._ngZone.run(()=>{this.close(),a.stopPropagation(),a.preventDefault()})}),t.listen(e,`transitionend`,this._handleTransitionEvent),t.listen(e,`transitioncancel`,this._handleTransitionEvent)]}),this._animationEnd.subscribe(()=>{this.openedChange.emit(this.opened)})}_focusByCssSelector(t,e){let a=this._elementRef.nativeElement.querySelector(t);a&&(this._interactivityChecker.isFocusable(a)||(a.tabIndex=-1,this._ngZone.runOutsideAngular(()=>{let r=()=>{s(),o(),a.removeAttribute(`tabindex`)},s=this._renderer.listen(a,`blur`,r),o=this._renderer.listen(a,`mousedown`,r)})),a.focus(e))}_takeFocus(){if(!this._focusTrap)return;let t=this._elementRef.nativeElement;switch(this.autoFocus){case!1:case`dialog`:return;case!0:case`first-tabbable`:Uv(()=>{let e=this._isAnimating?{preventScroll:!0}:void 0;!this._focusTrap.focusInitialElement(e)&&typeof t.focus==`function`&&t.focus(e)},{injector:this._injector});break;case`first-heading`:this._focusByCssSelector(`h1, h2, h3, h4, h5, h6, [role="heading"]`);break;default:this._focusByCssSelector(this.autoFocus)}}_restoreFocus(t){this.autoFocus!==`dialog`&&(this._elementFocusedBeforeDrawerWasOpened?this._focusMonitor.focusVia(this._elementFocusedBeforeDrawerWasOpened,t):this._elementRef.nativeElement.blur(),this._elementFocusedBeforeDrawerWasOpened=null)}_isFocusWithinDrawer(){let t=this._doc.activeElement;return!!t&&this._elementRef.nativeElement.contains(t)}ngAfterViewInit(){this._isAttached=!0,this._position===`end`&&this._updatePositionInParent(`end`),this._platform.isBrowser&&(this._focusTrap=this._focusTrapFactory.create(this._elementRef.nativeElement),this._updateFocusTrapState())}ngOnDestroy(){this._eventCleanups.forEach(t=>t()),this._focusTrap?.destroy(),this._anchor?.remove(),this._anchor=null,this._animationStarted.complete(),this._animationEnd.complete(),this._modeChanged.complete(),this._destroyed.next(),this._destroyed.complete()}open(t){return this.toggle(!0,t)}close(){return this.toggle(!1)}_closeViaBackdropClick(){return this._setOpen(!1,!0,`mouse`)}toggle(t=!this.opened,e){t&&e&&(this._openedVia=e);let a=this._setOpen(t,!t&&this._isFocusWithinDrawer(),this._openedVia||`program`);return t||(this._openedVia=null),a}_setOpen(t,e,a){return t===this.opened?Promise.resolve(t?`open`:`close`):(this._opened.set(t),this._getContent()?._drawerToggled(this),this._container?._transitionsEnabled?this._isAnimating?(this._setIsAnimating(!1),this._simulateAnimation()):(this._setIsAnimating(!0),setTimeout(()=>this._animationStarted.next())):this._simulateAnimation(),this._elementRef.nativeElement.classList.toggle(`mat-drawer-opened`,t),!t&&e&&this._restoreFocus(a),this._changeDetectorRef.markForCheck(),this._updateFocusTrapState(),new Promise(r=>{this.openedChange.pipe(ln$1(1)).subscribe(s=>r(s?`open`:`close`))}))}_getContent(){return this._container?._content||this._container?._userContent}_setIsAnimating(t){t!==this._isAnimating&&(this._isAnimating=t,this._elementRef.nativeElement.classList.toggle(`mat-drawer-animating`,t))}_simulateAnimation(){setTimeout(()=>{this._animationStarted.next(),this._animationEnd.next()})}_getWidth(){return this._elementRef.nativeElement.offsetWidth||0}_updateFocusTrapState(){this._focusTrap&&(this._focusTrap.enabled=this.opened&&!!this._container?._isShowingBackdrop())}_updatePositionInParent(t){if(!this._platform.isBrowser)return;let e=this._elementRef.nativeElement,a=e.parentNode;t===`end`?(this._anchor||(this._anchor=this._doc.createComment(`mat-drawer-anchor`),a.insertBefore(this._anchor,e)),a.appendChild(e)):this._anchor&&this._anchor.parentNode.insertBefore(e,this._anchor)}_handleTransitionEvent=t=>{let e=this._elementRef.nativeElement;t.target===e&&this._ngZone.run(()=>{t.type===`transitionend`&&this._setIsAnimating(!1),this._animationEnd.next(t)})};static ɵfac=function(e){return new(e||i)};static ɵcmp=(function(){let t=[`content`];return HE({type:i,selectors:[[`mat-drawer`]],viewQuery:function(r,s){if(r&1&&kh(t,5),r&2){let o;ow(o=iw())&&(s._content=o.first)}},hostAttrs:[1,`mat-drawer`],hostVars:12,hostBindings:function(r,s){r&2&&(Th(`align`,null)(`tabIndex`,s.mode!==`side`?`-1`:null),Vh(`visibility`,!s._container&&!s.opened?`hidden`:null),Hh(`mat-drawer-end`,s.position===`end`)(`mat-drawer-over`,s.mode===`over`)(`mat-drawer-push`,s.mode===`push`)(`mat-drawer-side`,s.mode===`side`))},inputs:{position:`position`,mode:`mode`,disableClose:`disableClose`,autoFocus:`autoFocus`,opened:`opened`},outputs:{openedChange:`openedChange`,_openedStream:`opened`,openedStart:`openedStart`,_closedStream:`closed`,closedStart:`closedStart`,onPositionChanged:`positionChanged`},exportAs:[`matDrawer`],ngContentSelectors:[`*`],decls:3,vars:0,consts:[[`content`,``],[`cdkScrollable`,``,1,`mat-drawer-inner-container`]],template:function(r,s){r&1&&(tw(),_i(0,`div`,1,0),nw(2),ol())},dependencies:[ke$1],encapsulation:2})})()}return i})();var nn=(()=>{class i{_dir=b(vt,{optional:!0});_element=b(kr$1);_ngZone=b(Ie);_changeDetectorRef=b(Z0);_animationDisabled=_t$1();_transitionsEnabled=!1;_allDrawers;_drawers=new hi$1;_content;_userContent;get start(){return this._start}get end(){return this._end}get autosize(){return this._autosize}set autosize(t){this._autosize=lb(t)}_autosize=b(zs);get hasBackdrop(){return this._drawerHasBackdrop(this._start)||this._drawerHasBackdrop(this._end)}set hasBackdrop(t){this._backdropOverride=t==null?null:lb(t)}_backdropOverride=null;backdropClick=new Ge;_start=null;_end=null;_left=null;_right=null;_destroyed=new J;_doCheckSubject=new J;_contentMargins={left:null,right:null};_contentMarginChanges=new J;get scrollable(){return this._userContent||this._content}_injector=b(te);constructor(){let t=b(A),e=b(Ht);this._dir?.change.pipe(im(this._destroyed)).subscribe(()=>{this._validateDrawers(),this.updateContentMargins()}),e.change().pipe(im(this._destroyed)).subscribe(()=>this.updateContentMargins()),!this._animationDisabled&&t.isBrowser&&this._ngZone.runOutsideAngular(()=>{setTimeout(()=>{this._element.nativeElement.classList.add(`mat-drawer-transition`),this._transitionsEnabled=!0},200)})}ngAfterContentInit(){this._allDrawers.changes.pipe(ru$1(this._allDrawers),im(this._destroyed)).subscribe(t=>{this._drawers.reset(t.filter(e=>!e._container||e._container===this)),this._drawers.notifyOnChanges()}),this._drawers.changes.pipe(ru$1(null)).subscribe(()=>{this._validateDrawers(),this._drawers.forEach(t=>{this._watchDrawerToggle(t),this._watchDrawerPosition(t),this._watchDrawerMode(t)}),(!this._drawers.length||this._isDrawerOpen(this._start)||this._isDrawerOpen(this._end))&&this.updateContentMargins(),this._changeDetectorRef.markForCheck()}),this._ngZone.runOutsideAngular(()=>{this._doCheckSubject.pipe(xl(10),im(this._destroyed)).subscribe(()=>this.updateContentMargins())})}ngOnDestroy(){this._contentMarginChanges.complete(),this._doCheckSubject.complete(),this._drawers.destroy(),this._destroyed.next(),this._destroyed.complete()}open(){this._drawers.forEach(t=>t.open())}close(){this._drawers.forEach(t=>t.close())}updateContentMargins(){let t=0,e=0;if(this._left&&this._left.opened){if(this._left.mode==`side`)t+=this._left._getWidth();else if(this._left.mode==`push`){let a=this._left._getWidth();t+=a,e-=a}}if(this._right&&this._right.opened){if(this._right.mode==`side`)e+=this._right._getWidth();else if(this._right.mode==`push`){let a=this._right._getWidth();e+=a,t-=a}}t=t||null,e=e||null,(t!==this._contentMargins.left||e!==this._contentMargins.right)&&(this._contentMargins={left:t,right:e},this._ngZone.run(()=>this._contentMarginChanges.next(this._contentMargins)))}ngDoCheck(){this._autosize&&this._isPushed()&&this._ngZone.runOutsideAngular(()=>this._doCheckSubject.next())}_watchDrawerToggle(t){t._animationStarted.pipe(im(this._drawers.changes)).subscribe(()=>{this.updateContentMargins(),this._changeDetectorRef.markForCheck()}),t.mode!==`side`&&t.openedChange.pipe(im(this._drawers.changes)).subscribe(()=>this._setContainerClass(t.opened))}_watchDrawerPosition(t){t.onPositionChanged.pipe(im(this._drawers.changes)).subscribe(()=>{Uv({read:()=>this._validateDrawers()},{injector:this._injector})})}_watchDrawerMode(t){t._modeChanged.pipe(im(zg(this._drawers.changes,this._destroyed))).subscribe(()=>{this.updateContentMargins(),this._changeDetectorRef.markForCheck()})}_setContainerClass(t){let e=this._element.nativeElement.classList,a=`mat-drawer-container-has-open`;t?e.add(a):e.remove(a)}_validateDrawers(){this._start=this._end=null,this._drawers.forEach(t=>{t.position==`end`?(this._end,this._end=t):(this._start,this._start=t)}),this._right=this._left=null,this._dir&&this._dir.value===`rtl`?(this._left=this._end,this._right=this._start):(this._left=this._start,this._right=this._end)}_isPushed(){return this._isDrawerOpen(this._start)&&this._start.mode!=`over`||this._isDrawerOpen(this._end)&&this._end.mode!=`over`}_onBackdropClicked(){this.backdropClick.emit(),this._closeModalDrawersViaBackdrop()}_closeModalDrawersViaBackdrop(){[this._start,this._end].filter(t=>t&&!t.disableClose&&this._drawerHasBackdrop(t)).forEach(t=>t._closeViaBackdropClick())}_isShowingBackdrop(){return this._isDrawerOpen(this._start)&&this._drawerHasBackdrop(this._start)||this._isDrawerOpen(this._end)&&this._drawerHasBackdrop(this._end)}_isDrawerOpen(t){return t!=null&&t.opened}_drawerHasBackdrop(t){return this._backdropOverride==null?!!t&&t.mode!==`side`:this._backdropOverride}static ɵfac=function(e){return new(e||i)};static ɵcmp=(function(){let t=[[[`mat-drawer`],[`mat-sidenav`]],[[`mat-drawer-content`],[`mat-sidenav-content`]],`*`],e=[`mat-drawer, mat-sidenav`,`mat-drawer-content, mat-sidenav-content`,`*`];function a(s,o){if(s&1){let c=KD();_i(0,`div`,1),Ah$1(`click`,function(){qu(c);let _=XD();return Gu(_._onBackdropClicked())}),ol()}if(s&2){let c=XD();Hh(`mat-drawer-shown`,c._isShowingBackdrop())}}function r(s,o){s&1&&(_i(0,`mat-drawer-content`),nw(1,2),ol())}return HE({type:i,selectors:[[`mat-drawer-container`]],contentQueries:function(o,c,m){if(o&1&&Oh(m,Te,5)(m,en,5),o&2){let _;ow(_=iw())&&(c._content=_.first),ow(_=iw())&&(c._allDrawers=_)}},viewQuery:function(o,c){if(o&1&&kh(Te,5),o&2){let m;ow(m=iw())&&(c._userContent=m.first)}},hostAttrs:[1,`mat-drawer-container`],hostVars:2,hostBindings:function(o,c){o&2&&Hh(`mat-drawer-container-explicit-backdrop`,c._backdropOverride)},inputs:{autosize:`autosize`,hasBackdrop:`hasBackdrop`},outputs:{backdropClick:`backdropClick`},exportAs:[`matDrawerContainer`],features:[Pw([{provide:Er,useExisting:i}])],ngContentSelectors:e,decls:4,vars:2,consts:[[1,`mat-drawer-backdrop`,3,`mat-drawer-shown`],[1,`mat-drawer-backdrop`,3,`click`]],template:function(o,c){o&1&&(tw(t),VD(0,a,1,2,`div`,0),nw(1),nw(2,1),VD(3,r,2,0,`mat-drawer-content`)),o&2&&(BD(c.hasBackdrop?0:-1),lI(3),BD(c._content?-1:3))},dependencies:[Te],styles:[`.mat-drawer-container {
  position: relative;
  z-index: 1;
  color: var(--%NS%mat-sidenav-content-text-color, var(--%NS%mat-sys-on-background));
  background-color: var(--%NS%mat-sidenav-content-background-color, var(--%NS%mat-sys-background));
  box-sizing: border-box;
  display: block;
  overflow: hidden;
}
.mat-drawer-container[fullscreen] {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
}
.mat-drawer-container[fullscreen].mat-drawer-container-has-open {
  overflow: hidden;
}
.mat-drawer-container.mat-drawer-container-explicit-backdrop .mat-drawer-side {
  z-index: 3;
}
.mat-drawer-container.ng-animate-disabled .mat-drawer-backdrop,
.mat-drawer-container.ng-animate-disabled .mat-drawer-content, .ng-animate-disabled .mat-drawer-container .mat-drawer-backdrop,
.ng-animate-disabled .mat-drawer-container .mat-drawer-content {
  transition: none;
}

.mat-drawer-backdrop {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  display: block;
  z-index: 3;
  visibility: hidden;
}
.mat-drawer-backdrop.mat-drawer-shown {
  visibility: visible;
  background-color: var(--%NS%mat-sidenav-scrim-color, color-mix(in srgb, var(--%NS%mat-sys-neutral-variant20) 40%, transparent));
}
.mat-drawer-transition .mat-drawer-backdrop {
  transition-duration: 400ms;
  transition-timing-function: cubic-bezier(0.25, 0.8, 0.25, 1);
  transition-property: background-color, visibility;
}
@media (forced-colors: active) {
  .mat-drawer-backdrop {
    opacity: 0.5;
  }
}

.mat-drawer-content {
  position: relative;
  z-index: 1;
  display: block;
  height: 100%;
  overflow: auto;
}
.mat-drawer-content.mat-drawer-content-hidden {
  opacity: 0;
}
.mat-drawer-transition .mat-drawer-content {
  transition-duration: 400ms;
  transition-timing-function: cubic-bezier(0.25, 0.8, 0.25, 1);
  transition-property: transform, margin-left, margin-right;
}

.mat-drawer {
  position: relative;
  z-index: 4;
  color: var(--%NS%mat-sidenav-container-text-color, var(--%NS%mat-sys-on-surface-variant));
  box-shadow: var(--%NS%mat-sidenav-container-elevation-shadow, none);
  background-color: var(--%NS%mat-sidenav-container-background-color, var(--%NS%mat-sys-surface));
  border-top-right-radius: var(--%NS%mat-sidenav-container-shape, var(--%NS%mat-sys-corner-large));
  border-bottom-right-radius: var(--%NS%mat-sidenav-container-shape, var(--%NS%mat-sys-corner-large));
  width: var(--%NS%mat-sidenav-container-width, 360px);
  display: block;
  position: absolute;
  top: 0;
  bottom: 0;
  z-index: 3;
  outline: 0;
  box-sizing: border-box;
  overflow-y: auto;
  transform: translate3d(-100%, 0, 0);
}
@media (forced-colors: active) {
  .mat-drawer, [dir=rtl] .mat-drawer.mat-drawer-end {
    border-right: solid 1px currentColor;
  }
}
@media (forced-colors: active) {
  [dir=rtl] .mat-drawer, .mat-drawer.mat-drawer-end {
    border-left: solid 1px currentColor;
    border-right: none;
  }
}
.mat-drawer.mat-drawer-side {
  z-index: 2;
}
.mat-drawer.mat-drawer-end {
  right: 0;
  transform: translate3d(100%, 0, 0);
  border-top-left-radius: var(--%NS%mat-sidenav-container-shape, var(--%NS%mat-sys-corner-large));
  border-bottom-left-radius: var(--%NS%mat-sidenav-container-shape, var(--%NS%mat-sys-corner-large));
  border-top-right-radius: 0;
  border-bottom-right-radius: 0;
}
[dir=rtl] .mat-drawer {
  border-top-left-radius: var(--%NS%mat-sidenav-container-shape, var(--%NS%mat-sys-corner-large));
  border-bottom-left-radius: var(--%NS%mat-sidenav-container-shape, var(--%NS%mat-sys-corner-large));
  border-top-right-radius: 0;
  border-bottom-right-radius: 0;
  transform: translate3d(100%, 0, 0);
}
[dir=rtl] .mat-drawer.mat-drawer-end {
  border-top-right-radius: var(--%NS%mat-sidenav-container-shape, var(--%NS%mat-sys-corner-large));
  border-bottom-right-radius: var(--%NS%mat-sidenav-container-shape, var(--%NS%mat-sys-corner-large));
  border-top-left-radius: 0;
  border-bottom-left-radius: 0;
  left: 0;
  right: auto;
  transform: translate3d(-100%, 0, 0);
}
.mat-drawer-transition .mat-drawer {
  transition: transform 400ms cubic-bezier(0.25, 0.8, 0.25, 1);
}
.mat-drawer:not(.mat-drawer-opened):not(.mat-drawer-animating) {
  visibility: hidden;
  box-shadow: none;
}
.mat-drawer:not(.mat-drawer-opened):not(.mat-drawer-animating) .mat-drawer-inner-container {
  display: none;
}
.mat-drawer.mat-drawer-opened.mat-drawer-opened {
  transform: none;
}

.mat-drawer-side {
  box-shadow: none;
  border-right-color: var(--%NS%mat-sidenav-container-divider-color, transparent);
  border-right-width: 1px;
  border-right-style: solid;
}
.mat-drawer-side.mat-drawer-end {
  border-left-color: var(--%NS%mat-sidenav-container-divider-color, transparent);
  border-left-width: 1px;
  border-left-style: solid;
  border-right: none;
}
[dir=rtl] .mat-drawer-side {
  border-left-color: var(--%NS%mat-sidenav-container-divider-color, transparent);
  border-left-width: 1px;
  border-left-style: solid;
  border-right: none;
}
[dir=rtl] .mat-drawer-side.mat-drawer-end {
  border-right-color: var(--%NS%mat-sidenav-container-divider-color, transparent);
  border-right-width: 1px;
  border-right-style: solid;
  border-left: none;
}

.mat-drawer-inner-container {
  width: 100%;
  height: 100%;
  overflow: auto;
}

.mat-sidenav-fixed {
  position: fixed;
}
`],encapsulation:2})})()}return i})();var Fs=(i,n)=>n.label;function Bs(i,n){if(i&1&&(_i(0,`span`,6),Sw(1),ol()),i&2){let t=XD().$implicit;lI(),ll(`· `,t.hint)}}function Vs(i,n){i&1&&_h(0,`mat-pseudo-checkbox`,7)}function js(i,n){if(i&1){let t=KD();_i(0,`button`,4),Ah$1(`click`,function(){let a=qu(t).$implicit,r=XD();return Gu(r.store.setTheme(a.theme))}),_h(1,`mat-icon`,2),_i(2,`span`,5)(3,`span`),Sw(4),VD(5,Bs,2,1,`span`,6),ol(),VD(6,Vs,1,0,`mat-pseudo-checkbox`,7),ol()()}if(i&2){let t=n.$implicit;Hh(`theme-option-selected`,t.selected),Th(`aria-current`,t.selected?`true`:null),lI(),Ch(`svgIcon`,t.icon),lI(3),ll(` `,t.label,` `),lI(),BD(t.hint?5:-1),lI(),BD(t.selected?6:-1)}}var Pr=(()=>{class i{store=b(of);options=[{theme:{mode:`manual`,variant:`light`},label:`Light`,icon:`light_mode`},{theme:{mode:`manual`,variant:`dark`},label:`Dark`,icon:`dark_mode`},{theme:{mode:`auto`,variant:`light`},label:`System`,icon:`brightness_medium`}];currentOption=Xt$1(()=>{let t=this.store.theme();return this.options.find(e=>t?.mode===`manual`?Vn(e.theme,t):e.theme.mode===`auto`)});systemVariant=Xt$1(()=>this.store.theme()?.variant===`dark`?`dark`:`light`);menuOptions=Xt$1(()=>{let t=this.currentOption();return this.options.map(e=>m(l({},e),{selected:e===t,hint:e.theme.mode===`auto`?`${this.systemVariant()} now`:void 0}))});currentThemeTooltip=Xt$1(()=>{let t=this.currentOption();return t?t.theme.mode===`auto`?`Theme: ${t.label} (${this.systemVariant()} now)`:`Theme: ${t.label}`:`Theme`});static ɵfac=function(e){return new(e||i)};static ɵcmp=HE({type:i,selectors:[[`button-theme-switcher`]],decls:6,vars:3,consts:[[`themeMenu`,`matMenu`],[`mat-list-item`,``,`data-e2e`,`navigation__button-theme`,`matTooltipPosition`,`right`,3,`matTooltip`,`matMenuTriggerFor`],[3,`svgIcon`],[`mat-menu-item`,``,`data-e2e`,`theme-button`,1,`theme-option`,3,`theme-option-selected`],[`mat-menu-item`,``,`data-e2e`,`theme-button`,1,`theme-option`,3,`click`],[1,`theme-option-row`],[`data-e2e`,`theme-button-hint`,1,`theme-option-hint`],[`appearance`,`minimal`,`state`,`checked`,`aria-hidden`,`true`,`data-e2e`,`theme-button-check`]],template:function(e,a){if(e&1&&(_i(0,`button`,1),_h(1,`mat-icon`,2),ol(),_i(2,`mat-menu`,null,0),WD(4,js,7,7,`button`,3,Fs),ol()),e&2){let r=aw(3);Ch(`matTooltip`,a.currentThemeTooltip())(`matMenuTriggerFor`,r),lI(),Ch(`svgIcon`,a.currentOption()?.icon??``),lI(3),qD(a.menuOptions())}},dependencies:[Xt,ue,de,tn$1,ie,fe,en$1,ut],styles:[`[_nghost-%COMP%]{position:relative;overflow:hidden;width:100%;height:48px;display:block}.theme-option-row[_ngcontent-%COMP%]{display:flex;align-items:center;justify-content:space-between;gap:16px}.theme-option-hint[_ngcontent-%COMP%]{opacity:.6}.theme-option-selected[_ngcontent-%COMP%]:not(:hover,:focus){background-color:var(--%NS%mat-option-selected-state-layer-color, #abf853);color:var(--%NS%mat-option-selected-state-label-text-color, #2e4f00);--%NS%mat-pseudo-checkbox-minimal-selected-checkmark-color: var( --%NS%mat-option-selected-state-label-text-color, #2e4f00 )}
/*# sourceMappingURL=button-theme-switcher-2655KYPD.css.map */`]})}return i})();var Bt=(()=>{class i{transform(t){let e=Sh(t),a=typeof t==`string`?t:null,r=e?.state??a;if(e&&Zr$1(e))return`pause_circle`;if(!r)return`timer-logo`;switch(r){case w.active:return`play_circle`;case w.finished:return`check_circle`;case w.dropped:return`delete`;default:return Tn(r)}}static ɵfac=function(e){return new(e||i)};static ɵpipe=GE({name:`taskStateIcon`,type:i,pure:!0})}return i})();var Rr=(()=>{class i{document=b(Qo$1);setIcon(t){this.document.querySelector(`link[rel="icon"]`)?.setAttribute(`href`,t)}static ɵfac=function(e){return new(e||i)};static ɵprov=Or$1({token:i,factory:i.ɵfac})}return i})();var Hs=4e4;var Or=(()=>{class i{store=b(of);import(t){let e=t.target;if(!(e instanceof HTMLInputElement))return;let a=e?.files?.[0];if(!a)return;let r=new FileReader;r.addEventListener(`load`,()=>{typeof r.result==`string`&&this.store.loadTasks(ps$1(JSON.parse(r.result)))},{once:!0}),r.readAsText(a)}export(){let t=JSON.stringify(fs$1(this.store.tasks()),null,`  `),e=URL.createObjectURL(new Blob([t],{type:`application/json;charset=utf-8;`})),a=document.createElement(`a`);a.href=e,a.download=`timer-data.json`,a.click(),setTimeout(()=>URL.revokeObjectURL(e),Hs)}static ɵfac=function(e){return new(e||i)};static ɵprov=Or$1({token:i,factory:i.ɵfac})}return i})();var Ar=(()=>{class i{router=b(z);importExport=b(Or);favicon=b(Rr);store=b(of);routedDialogs=b(hs$1);taskState=w;constructor(){Nr$1([{hotkey:`?`,callback:()=>this.routedDialogs.navigate([`help`,`hotkeys`]),options:{meta:{name:`Show / hide this help menu`,group:`General`}}},{hotkey:Ui$1,callback:()=>this.router.navigate([`all`],{queryParamsHandling:`merge`}),options:{meta:{name:`Go to all tasks`,group:`Navigation`}}},{hotkey:Bi$1,callback:()=>this.router.navigate([w.active],{queryParamsHandling:`merge`}),options:{meta:{name:`Go to active tasks`,group:`Navigation`}}},{hotkey:zi$1,callback:()=>this.router.navigate([w.finished],{queryParamsHandling:`merge`}),options:{meta:{name:`Go to finished tasks`,group:`Navigation`}}}]),va(()=>{this.store.isAnyTaskActive()?this.favicon.setIcon(`assets/favicon-active.svg`):this.favicon.setIcon(`assets/favicon.svg`)})}import(t){this.importExport.import(t)}export(){this.importExport.export()}openHelp(){this.routedDialogs.navigate([`help`])}static ɵfac=function(e){return new(e||i)};static ɵcmp=HE({type:i,selectors:[[`app-root`]],decls:34,vars:18,consts:[[`rlaActive`,`routerLinkActive`],[`rlaFinished`,`routerLinkActive`],[`rlaDropped`,`routerLinkActive`],[`importExportMenu`,`matMenu`],[`mode`,`side`,3,`opened`,`disableClose`],[1,`drawer-container`,`list-centered-icons`],[`mat-list-item`,``,`routerLink`,`all`,`queryParamsHandling`,`merge`,`routerLinkActive`,`nav-link-active`,`data-e2e`,`navigation__button-tasks-all`,`matTooltip`,`All tasks`,1,`link-all`],[`src`,`assets/favicon.svg`,`alt`,`Timer`],[1,`states`],[`mat-list-item`,``,`routerLinkActive`,``,`queryParamsHandling`,`merge`,`matTooltip`,`Active tasks`,`data-e2e`,`navigation__button-tasks-active`,3,`activated`,`routerLink`],[3,`svgIcon`],[`mat-list-item`,``,`routerLinkActive`,``,`queryParamsHandling`,`merge`,`matTooltip`,`Finished tasks`,`data-e2e`,`navigation__button-tasks-finished`,3,`activated`,`routerLink`],[`mat-list-item`,``,`routerLinkActive`,``,`queryParamsHandling`,`merge`,`matTooltip`,`Dropped tasks`,`data-e2e`,`navigation__button-tasks-dropped`,3,`activated`,`routerLink`],[`mat-list-item`,``,`matTooltip`,`Help`,`data-e2e`,`navigation__button-help`,3,`click`],[`svgIcon`,`help`],[`mat-list-item`,``,`matTooltip`,`Import/Export`,`data-e2e`,`navigation__button-import-export`,3,`matMenuTriggerFor`],[`svgIcon`,`swap_vert`],[`mat-menu-item`,``,1,`import-label`],[`type`,`file`,`data-e2e`,`navigation__input-import`,3,`change`],[`mat-menu-item`,``,`data-e2e`,`navigation__button-export`,3,`click`],[`cdkDropListGroup`,``]],template:function(e,a){if(e&1&&(_i(0,`mat-drawer-container`)(1,`mat-drawer`,4)(2,`div`,5)(3,`mat-nav-list`)(4,`a`,6),_h(5,`img`,7),ol()(),_i(6,`mat-nav-list`,8)(7,`a`,9,0),_h(9,`mat-icon`,10),Hw(10,`taskStateIcon`),ol(),_i(11,`a`,11,1),_h(13,`mat-icon`,10),Hw(14,`taskStateIcon`),ol(),_i(15,`a`,12,2),_h(17,`mat-icon`,10),Hw(18,`taskStateIcon`),ol()(),_i(19,`mat-action-list`)(20,`button`,13),Ah$1(`click`,function(){return a.openHelp()}),_h(21,`mat-icon`,14),ol(),_i(22,`button`,15),_h(23,`mat-icon`,16),ol(),_i(24,`mat-menu`,null,3)(26,`label`,17)(27,`input`,18),Ah$1(`change`,function(s){return a.import(s)}),ol(),Sw(28,` Import `),ol(),_i(29,`button`,19),Ah$1(`click`,function(){return a.export()}),Sw(30,`Export`),ol()(),_h(31,`button-theme-switcher`),ol()()(),_i(32,`mat-drawer-content`,20),_h(33,`router-outlet`),ol()()),e&2){let r=aw(8),s=aw(12),o=aw(16),c=aw(25);lI(),Ch(`opened`,!0)(`disableClose`,!0),lI(6),Ch(`activated`,r.isActive)(`routerLink`,a.taskState.active),lI(2),Ch(`svgIcon`,$w(10,12,a.taskState.active)),lI(2),Ch(`activated`,s.isActive)(`routerLink`,a.taskState.finished),lI(2),Ch(`svgIcon`,$w(14,14,a.taskState.finished)),lI(2),Ch(`activated`,o.isActive)(`routerLink`,a.taskState.dropped),lI(2),Ch(`svgIcon`,$w(18,16,a.taskState.dropped)),lI(5),Ch(`matMenuTriggerFor`,c)}},dependencies:[nn,en,Te,en$1,ie,fe,si,de,Ir,ue,Xt,ri,Tr,_e,Hl,Br$1,Pr,Bt],styles:[`[_nghost-%COMP%]{flex:1;display:flex;flex-direction:column}.link-all[_ngcontent-%COMP%]   img[_ngcontent-%COMP%]{width:32px;height:32px;vertical-align:middle}mat-drawer[_ngcontent-%COMP%]{border-right:1px solid var(--%NS%mat-menu-divider-color)}mat-drawer-container[_ngcontent-%COMP%]{flex:1}mat-drawer-content[_ngcontent-%COMP%]{display:flex}.drawer-container[_ngcontent-%COMP%]{height:100%;display:flex;flex-direction:column;padding-bottom:1rem;box-sizing:border-box;overflow-x:hidden}.states[_ngcontent-%COMP%]{margin-top:auto;margin-bottom:auto}.import-label[_ngcontent-%COMP%]{position:relative;cursor:pointer}.import-label[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]{width:100%;height:100%;position:absolute;opacity:0;z-index:-1}
/*# sourceMappingURL=app-2CR3CYWN.css.map */`]})}return i})();var Lr=(i,n)=>{let t=i.params.state;return t&&bh(t)||t===`all`?!0:new le$1(b(z).parseUrl(`/active`))};var zr=i=>{if(b(of).tasks().has(i.params.taskId))return!0;let t=b(z),r=i.parent?.params??{},{state:e=`active`}=r,a=n(r,[`state`]);return t.createUrlTree([e,a],{queryParams:i.queryParams})};var an=i=>{let n=i.children.find(t=>t.outlet===g);return n?an(n):i.paramMap.get(`taskId`)};var Fr=(i,n)=>{let t=b(z),e=b(te),a=!an(i.root)!=!an(n.root);return!t.navigated||!a||!document.startViewTransition||matchMedia(`(prefers-reduced-motion: reduce)`).matches?!0:new Promise(r=>{document.startViewTransition(()=>(r(!0),new Promise(o=>Uv({read:()=>setTimeout(o)},{injector:e})))).ready.catch(()=>{})})};var Br=(i,n)=>Fr(b(z).routerState.snapshot,n);var Vr=(i,n,t,e)=>Fr(t,e);var Us=.3;var Gs=4;var qs=i=>i.split(/(\s+)/).map(n=>/\d/.test(n)&&!/^['=!^"]/.test(n)&&!n.endsWith(`$`)?`'${n}`:n).join(``);var oi=(()=>{class i{worker;ids=[];names=[];synced;lowerNames=[];lowered;queue=Promise.resolve();constructor(){b(ce$1).onDestroy(()=>this.worker?.terminate())}prepare(t){return this.enqueue(async()=>{await this.sync(t)})}release(){return this.enqueue(async()=>{this.worker?.terminate(),this.worker=void 0,this.ids=[],this.names=[],this.synced=void 0,this.lowerNames=[],this.lowered=void 0})}search(t,e){let a=this.exactMatches(t,e);return a.size?Promise.resolve(a):this.enqueue(async()=>{let s=await(await this.sync(e)).search(qs(t));return new Map(s.map(({refIndex:o,score:c})=>[this.ids[o],c??0]))})}exactMatches(t,e){this.lowered!==e&&(this.lowerNames=e.map(s=>s.name.toLowerCase()),this.lowered=e);let a=t.toLowerCase(),r=/* @__PURE__ */ new Map;return this.lowerNames.forEach((s,o)=>s.includes(a)&&r.set(e[o].id,0)),r}enqueue(t){let e=this.queue.then(t,t);return this.queue=e.catch(()=>{}),e}async sync(t){if(this.worker&&this.synced===t)return this.worker;let e=t.map(r=>r.name),a=e.length===this.names.length&&t.every((r,s)=>r.id===this.ids[s]&&e[s]===this.names[s]);if(this.worker&&a)return this.synced=t,this.worker;if(this.worker)await this.worker.setCollection(e);else{let{FuseWorker:r}=await import(`./chunk-Dqg7J6vJ.js`);this.worker=new r(e,{useExtendedSearch:!0,threshold:Us,ignoreLocation:!0,shouldSort:!1,includeScore:!0},{numWorkers:Gs,workerUrl:new URL(`assets/fuse.worker.mjs`,document.baseURI)})}return this.ids=t.map(r=>r.id),this.names=e,this.synced=t,this.worker}static ɵfac=function(e){return new(e||i)};static ɵprov=Or$1({token:i,factory:i.ɵfac})}return i})();var q=class extends Error{};var rn=`Times are ISO 8601 in the user's local time zone, with the UTC offset, for example "2026-11-05T09:30:00.000+01:00". Durations are in milliseconds.`;var jr=`Accepts an ISO 8601 date-time with an offset ("2026-11-05T09:30:00+01:00") or without one (local time), or a date ("2026-11-05", local midnight).`;var ci=`Sessions are numbered from 0, in the order get_task lists them.`;var jt=i=>ch(i);var Qr=i=>Ze(i)?jt(i):null;var _t=i=>JSON.stringify(i)??String(i);var ln=(i,n)=>{let t=i[n];if(typeof t!=`string`||!t.trim())throw new q(`Input "${n}" must be a non-empty string, got ${_t(t)}.`);return t.trim()};var Hr=(i,n,t)=>{let e=i[n];if(e==null)return t;if(typeof e!=`boolean`)throw new q(`Input "${n}" must be true or false, got ${_t(e)}.`);return e};var $s=(i,n,t,e,a)=>{let r=i[n];if(r==null)return t;if(typeof r!=`number`||!Number.isInteger(r)||r<e||r>a)throw new q(`Input "${n}" must be an integer from ${e} to ${a}, got ${_t(r)}.`);return r};var Wr=[w.active,w.finished,w.dropped];var Ur=(i,n,t)=>{let e=i[n];if(e==null)return;let a=t.find(r=>r===e);if(!a)throw new q(`Input "${n}" must be one of ${t.join(`, `)}, got ${_t(e)}.`);return a};var Zr=(i,n)=>{let t=typeof n==`string`?rh(n):void 0;if(!t)throw new q(`Input "${i}" must be an ISO 8601 date or date-time, got ${_t(n)}.`);return t.epochMilliseconds};var sn=(i,n)=>Zr(n,i[n]);var Qs=(i,n)=>{let t=i[n];return t==null?void 0:Zr(n,t)};var Y=(i,n)=>{let t=ln(i,`taskId`),e=n.tasks().get(t);if(!e)throw new q(`No task with id ${_t(t)}.`);return e};var Gr=(i,n)=>{let t=i.sessionIndex;if(typeof t!=`number`||!Number.isInteger(t)||t<0||t>=n.sessions.length)throw new q(`Task ${_t(n.id)} has no session ${_t(t)}; it has ${n.sessions.length} sessions, numbered from 0.`);return t};var Ct=(i,n)=>({id:i.id,name:i.name,state:i.state,running:Zr$1(i),totalMs:lu(i)(n),lastSessionStart:Qr(i.sessions.at(-1)?.start)});var Zs=(i,n,t,e)=>Math.max(0,Math.min(Ze(i.end)?i.end:e,t)-Math.max(i.start,n));var gt=(i,n)=>m(l({},i),{execute:async t=>{let e=b(of);try{return JSON.stringify(await n(t??{},e,Nn()))}catch(a){if(a instanceof q)return JSON.stringify({error:a.message});throw a}}});var Vt={type:`string`,description:`The task id, as returned by list_tasks.`};var qr={type:`integer`,minimum:0,description:ci};var li=i=>({type:`string`,description:i});var on={readOnlyHint:!0};var $r={consequentialHint:!0};var Kr=[gt({name:`list_tasks`,description:`Lists the time tracker tasks in the order the app shows them: tasks without sessions first, then running tasks, then the rest by most recent session start. With a "query" that finds names by typo, the closest names come first. "totalMs" is the time tracked so far, a running session counted up to now. "total" is the number of matching tasks, "tasks" holds at most "limit" of them. ${rn}`,inputSchema:{type:`object`,properties:{state:{type:`string`,enum:[`active`,`finished`,`dropped`,`all`],description:`Only tasks in this state. Default "active".`},query:{type:`string`,description:`Only tasks whose name contains this text, case-insensitive. When no name does, the tasks whose name matches every word of it, a typo allowed in each word without a digit. Operators: 'text includes it exactly, ^text starts with, text$ ends with, !text excludes, a | b is either.`},runningOnly:{type:`boolean`,description:`Only tasks with a running session. Default false.`},limit:{type:`integer`,minimum:1,maximum:500,description:`Most tasks to return. Default 50.`}}},annotations:on},async(i,n,t)=>{let e=Ur(i,`state`,[...Wr,`all`])??w.active,a=typeof i.query==`string`?i.query:void 0,r=Hr(i,`runningOnly`,!1),s=$s(i,`limit`,50,1,500),o=b(oi),c=a?.trim()?await o.search(a.trim(),n.allTasks()):void 0,m=Ah({state:e},n.allTasks(),c).filter(_=>!r||Zr$1(_));return{total:m.length,tasks:m.slice(0,s).map(_=>Ct(_,t))}}),gt({name:`get_task`,description:`Returns one task with all its sessions. "end" is null while the session runs, and its "durationMs" counts up to now. ${ci} ${rn}`,inputSchema:{type:`object`,properties:{taskId:Vt},required:[`taskId`]},annotations:on},(i,n,t)=>{let e=Y(i,n);return m(l({},Ct(e,t)),{sessions:e.sessions.map((a,r)=>({index:r,start:jt(a.start),end:Qr(a.end),durationMs:(Ze(a.end)?a.end:t)-a.start}))})}),gt({name:`get_time_report`,description:`Reports the time tracked per task between "from" (inclusive) and "to" (exclusive). A session that crosses an edge counts only for the part inside the range, and a running session counts up to now. Tasks with no time in the range are left out. Tasks are sorted by time, longest first. ${jr} ${rn}`,inputSchema:{type:`object`,properties:{from:li(`Start of the range, inclusive.`),to:li(`End of the range, exclusive. A bare date is the start of that day, so a "to" of 2026-11-06 covers all of 2026-11-05.`)},required:[`from`,`to`]},annotations:on},(i,n,t)=>{let e=sn(i,`from`),a=sn(i,`to`);if(a<=e)throw new q(`Input "to" (${jt(a)}) must be after "from" (${jt(e)}).`);let r=n.allTasks().map(s=>({id:s.id,name:s.name,totalMs:s.sessions.reduce((o,c)=>o+Zs(c,e,a,t),0)})).filter(s=>s.totalMs>0).sort((s,o)=>o.totalMs-s.totalMs||s.name.localeCompare(o.name));return{from:jt(e),to:jt(a),totalMs:r.reduce((s,o)=>s+o.totalMs,0),tasks:r}}),gt({name:`create_task`,description:`Creates an active task and opens it in the app. With "start" true, also starts a session now. Returns the new task, including its id.`,inputSchema:{type:`object`,properties:{name:{type:`string`,description:`The task name.`},start:{type:`boolean`,description:`Start a session right away. Default false.`}},required:[`name`]}},(i,n,t)=>{let e=ln(i,`name`),a=Hr(i,`start`,!1),r=n.createTask(e);return a&&n.startTask(r,t),Ct(Y({taskId:r},n),t)}),gt({name:`start_task`,description:`Starts a session on a task now. A finished or dropped task becomes active. Fails if the task already has a running session.`,inputSchema:{type:`object`,properties:{taskId:Vt},required:[`taskId`]}},(i,n,t)=>{let e=Y(i,n);if(Zr$1(e))throw new q(`Task ${_t(e.id)} is already running.`);return n.startTask(e.id,t),Ct(Y(i,n),t)}),gt({name:`stop_task`,description:`Ends the running session of a task now. Fails if the task is not running.`,inputSchema:{type:`object`,properties:{taskId:Vt},required:[`taskId`]}},(i,n,t)=>{let e=Y(i,n);if(!Zr$1(e))throw new q(`Task ${_t(e.id)} is not running.`);return n.stopTask(e.id,t),Ct(Y(i,n),t)}),gt({name:`rename_task`,description:`Changes the name of a task.`,inputSchema:{type:`object`,properties:{taskId:Vt,name:{type:`string`,description:`The new task name.`}},required:[`taskId`,`name`]}},(i,n,t)=>{let e=Y(i,n);return n.renameTask(e.id,ln(i,`name`)),Ct(Y(i,n),t)}),gt({name:`set_task_state`,description:`Moves a task to the active, finished or dropped list. Moving a running task to finished or dropped stops its running session.`,inputSchema:{type:`object`,properties:{taskId:Vt,state:{type:`string`,enum:[`active`,`finished`,`dropped`],description:`The new task state.`}},required:[`taskId`,`state`]}},(i,n,t)=>{let e=Y(i,n),a=Ur(i,`state`,Wr);if(!a)throw new q(`Input "state" is required.`);return n.updateTaskState(e.id,a),Ct(Y(i,n),t)}),gt({name:`edit_session`,description:`Changes the start and end of one session. Omit "end" to make the session running, which fails if another session of the task is running. "end" must not be before "start". ${ci} ${jr}`,inputSchema:{type:`object`,properties:{taskId:Vt,sessionIndex:qr,start:li(`The new session start.`),end:li(`The new session end. Omit for a running session.`)},required:[`taskId`,`sessionIndex`,`start`]}},(i,n,t)=>{let e=Y(i,n),a=Gr(i,e),r=sn(i,`start`),s=Qs(i,`end`);if(s!==void 0&&s<r)throw new q(`Input "end" (${jt(s)}) must not be before "start" (${jt(r)}).`);if(s===void 0&&e.sessions.some((o,c)=>c!==a&&Jr$1(o)))throw new q(`Task ${_t(e.id)} already has another running session.`);return n.editSession(e.id,a,{start:r,end:s}),Ct(Y(i,n),t)}),gt({name:`delete_session`,description:`Deletes one session of a task for good. Ask the user to confirm before you call this tool. Later sessions move down by one index. ${ci}`,inputSchema:{type:`object`,properties:{taskId:Vt,sessionIndex:qr},required:[`taskId`,`sessionIndex`]},annotations:$r},(i,n,t)=>{let e=Y(i,n),a=e.sessions[Gr(i,e)];return a&&n.deleteSession(e.id,su(a)),Ct(Y(i,n),t)}),gt({name:`delete_task`,description:`Deletes a task and all its sessions for good. Ask the user to confirm before you call this tool.`,inputSchema:{type:`object`,properties:{taskId:Vt},required:[`taskId`]},annotations:$r},(i,n)=>{let t=Y(i,n);return n.deleteTask(t.id),{deleted:{id:t.id,name:t.name}}})];var Ks=(()=>{class i{static ɵfac=function(e){return new(e||i)};static ɵdir=qE({type:i,selectors:[[`mat-toolbar-row`]],hostAttrs:[1,`mat-toolbar-row`],exportAs:[`matToolbarRow`]})}return i})();var mi=(()=>{class i{_elementRef=b(kr$1);_platform=b(A);_document=b(Qo$1);color;_toolbarRows;ngAfterViewInit(){this._platform.isBrowser&&(this._checkToolbarMixedModes(),this._toolbarRows.changes.subscribe(()=>this._checkToolbarMixedModes()))}_checkToolbarMixedModes(){this._toolbarRows.length}static ɵfac=function(e){return new(e||i)};static ɵcmp=(function(){let t=[`*`,[[`mat-toolbar-row`]]];return HE({type:i,selectors:[[`mat-toolbar`]],contentQueries:function(r,s,o){if(r&1&&Oh(o,Ks,5),r&2){let c;ow(c=iw())&&(s._toolbarRows=c)}},hostAttrs:[1,`mat-toolbar`],hostVars:6,hostBindings:function(r,s){r&2&&(vw(s.color?`mat-`+s.color:``),Hh(`mat-toolbar-multiple-rows`,s._toolbarRows.length>0)(`mat-toolbar-single-row`,s._toolbarRows.length===0))},inputs:{color:`color`},exportAs:[`matToolbar`],ngContentSelectors:[`*`,`mat-toolbar-row`],decls:2,vars:0,template:function(r,s){r&1&&(tw(t),nw(0),nw(1,1))},styles:[`.mat-toolbar {
  background: var(--%NS%mat-toolbar-container-background-color, var(--%NS%mat-sys-surface));
  color: var(--%NS%mat-toolbar-container-text-color, var(--%NS%mat-sys-on-surface));
}
.mat-toolbar, .mat-toolbar h1, .mat-toolbar h2, .mat-toolbar h3, .mat-toolbar h4, .mat-toolbar h5, .mat-toolbar h6 {
  font-family: var(--%NS%mat-toolbar-title-text-font, var(--%NS%mat-sys-title-large-font));
  font-size: var(--%NS%mat-toolbar-title-text-size, var(--%NS%mat-sys-title-large-size));
  line-height: var(--%NS%mat-toolbar-title-text-line-height, var(--%NS%mat-sys-title-large-line-height));
  font-weight: var(--%NS%mat-toolbar-title-text-weight, var(--%NS%mat-sys-title-large-weight));
  letter-spacing: var(--%NS%mat-toolbar-title-text-tracking, var(--%NS%mat-sys-title-large-tracking));
  margin: 0;
}
@media (forced-colors: active) {
  .mat-toolbar {
    outline: solid 1px;
  }
}
.mat-toolbar .mat-form-field-underline,
.mat-toolbar .mat-form-field-ripple,
.mat-toolbar .mat-focused .mat-form-field-ripple {
  background-color: currentColor;
}
.mat-toolbar .mat-form-field-label,
.mat-toolbar .mat-focused .mat-form-field-label,
.mat-toolbar .mat-select-value,
.mat-toolbar .mat-select-arrow,
.mat-toolbar .mat-form-field.mat-focused .mat-select-arrow {
  color: inherit;
}
.mat-toolbar .mat-input-element {
  caret-color: currentColor;
}
.mat-toolbar .mat-mdc-button-base.mat-mdc-button-base.mat-unthemed {
  --%NS%mat-button-text-label-text-color: var(--%NS%mat-toolbar-container-text-color, var(--%NS%mat-sys-on-surface));
  --%NS%mat-button-outlined-label-text-color: var(--%NS%mat-toolbar-container-text-color, var(--%NS%mat-sys-on-surface));
}

.mat-toolbar-row, .mat-toolbar-single-row {
  display: flex;
  box-sizing: border-box;
  padding: 0 16px;
  width: 100%;
  flex-direction: row;
  align-items: center;
  white-space: nowrap;
  height: var(--%NS%mat-toolbar-standard-height, 64px);
}
@media (max-width: 599px) {
  .mat-toolbar-row, .mat-toolbar-single-row {
    height: var(--%NS%mat-toolbar-mobile-height, 56px);
  }
}

.mat-toolbar-multiple-rows {
  display: flex;
  box-sizing: border-box;
  flex-direction: column;
  width: 100%;
  min-height: var(--%NS%mat-toolbar-standard-height, 64px);
}
@media (max-width: 599px) {
  .mat-toolbar-multiple-rows {
    min-height: var(--%NS%mat-toolbar-mobile-height, 56px);
  }
}
`],encapsulation:2})})()}return i})();var Yr=(()=>{class i{static ɵfac=function(e){return new(e||i)};static ɵmod=$E({type:i});static ɵinj=Du({imports:[Ut]})}return i})();var he=(()=>{class i{transform(t){switch(t){case w.active:return`Active`;case w.dropped:return`Dropped`;case w.finished:return`Finished`;case`all`:return`All`;case void 0:return`😵`;default:return Tn(t)}}static ɵfac=function(e){return new(e||i)};static ɵpipe=GE({name:`taskState`,type:i,pure:!0})}return i})();var Xs=6e3;var di=(()=>{class i{store=b(of);snackbar=b(ti);change(t,e){let a=ru(t),r=t.state;if(this.store.updateTaskState(t.id,e),!a||e===w.active)return;let s=new he().transform(e);this.snackbar.open(`Stopped \u201C${t.name}\u201D and moved it to ${s}`,`Undo`,{duration:Xs}).onAction().subscribe(()=>this.store.reopenTask(t.id,r,a.start))}static ɵfac=function(e){return new(e||i)};static ɵprov=Or$1({token:i,factory:i.ɵfac})}return i})();var Js=i=>[`tasks`,i,`rename`];function to(i,n){if(i&1){let t=KD();_i(0,`button`,9),_h(1,`mat-icon`,6),Hw(2,`taskStateIcon`),Sw(3),Hw(4,`taskState`),ol(),_i(5,`a`,10),Sw(6,` Rename `),ol(),_i(7,`button`,11),Ah$1(`click`,function(){qu(t);let a=XD(2);return Gu(a.deleteTask())}),Sw(8,` Delete `),ol()}if(i&2){let t=XD(),e=aw(6);Ch(`mat-menu-trigger-for`,e),lI(),Ch(`svgIcon`,$w(2,4,t.state)),lI(2),ll(` State: `,$w(4,6,t.state),` `),lI(2),Ch(`dialogLink`,jw(8,Js,t.id))}}function eo(i,n){if(i&1){let t=KD();_i(0,`button`,2),Ah$1(`click`,function(a){return qu(t),a.stopPropagation(),Gu(a.preventDefault())}),_h(1,`mat-icon`,3),ol(),_i(2,`mat-menu`,null,0),dh(4,to,9,10,`ng-template`,4),ol(),_i(5,`mat-menu`,null,1)(7,`button`,5),Ah$1(`click`,function(){qu(t);let a=XD();return Gu(a.changeTaskState(a.taskState.active))}),_h(8,`mat-icon`,6),Hw(9,`taskStateIcon`),Sw(10,`Change to active `),ol(),_i(11,`button`,7),Ah$1(`click`,function(){qu(t);let a=XD();return Gu(a.changeTaskState(a.taskState.finished))}),_h(12,`mat-icon`,6),Hw(13,`taskStateIcon`),Sw(14,`Change to finished `),ol(),_i(15,`button`,8),Ah$1(`click`,function(){qu(t);let a=XD();return Gu(a.changeTaskState(a.taskState.dropped))}),_h(16,`mat-icon`,6),Hw(17,`taskStateIcon`),Sw(18,`Change to dropped `),ol()()}if(i&2){let t=n,e=aw(3),a=XD();Ch(`matMenuTriggerFor`,e),lI(7),Ch(`disabled`,t.state===a.taskState.active)(`matTooltipDisabled`,t.state!==a.taskState.active),lI(),Ch(`svgIcon`,$w(9,10,a.taskState.active)),lI(3),Ch(`disabled`,t.state===a.taskState.finished)(`matTooltipDisabled`,t.state!==a.taskState.finished),lI(),Ch(`svgIcon`,$w(13,12,a.taskState.finished)),lI(3),Ch(`disabled`,t.state===a.taskState.dropped)(`matTooltipDisabled`,t.state!==a.taskState.dropped),lI(),Ch(`svgIcon`,$w(17,14,a.taskState.dropped))}}var hi=(()=>{class i{store=b(of);taskStateChanger=b(di);task=q0();taskState=w;deleteTask(){let t=this.task();t&&this.store.deleteTask(t.id)}changeTaskState(t){let e=this.task();e&&this.taskStateChanger.change(e,t)}static ɵfac=function(e){return new(e||i)};static ɵcmp=HE({type:i,selectors:[[`button-task-actions`]],inputs:{task:[1,`task`]},decls:1,vars:1,consts:[[`menu`,`matMenu`],[`statuses`,`matMenu`],[`type`,`button`,`mat-icon-button`,``,`data-e2e`,`button-task-actions__trigger`,3,`click`,`matMenuTriggerFor`],[`svgIcon`,`more_vert`],[`matMenuContent`,``],[`mat-menu-item`,``,`type`,`button`,`data-e2e`,`button-task-actions__state-option-active`,`disabledInteractive`,``,`matTooltip`,`Already active`,`matTooltipPosition`,`right`,3,`click`,`disabled`,`matTooltipDisabled`],[3,`svgIcon`],[`mat-menu-item`,``,`type`,`button`,`data-e2e`,`button-task-actions__state-option-finished`,`disabledInteractive`,``,`matTooltip`,`Already finished`,`matTooltipPosition`,`right`,3,`click`,`disabled`,`matTooltipDisabled`],[`mat-menu-item`,``,`type`,`button`,`data-e2e`,`button-task-actions__state-option-dropped`,`disabledInteractive`,``,`matTooltip`,`Already dropped`,`matTooltipPosition`,`right`,3,`click`,`disabled`,`matTooltipDisabled`],[`mat-menu-item`,``,`data-e2e`,`button-task-actions__selector-state`,3,`mat-menu-trigger-for`],[`mat-menu-item`,``,`type`,`button`,`data-e2e`,`button-task-actions__button-rename`,3,`dialogLink`],[`mat-menu-item`,``,`type`,`button`,`data-e2e`,`button-task-actions__button-delete`,3,`click`]],template:function(e,a){if(e&1&&VD(0,eo,19,16),e&2){let r;BD((r=a.task())?0:-1,r)}},dependencies:[ie,en$1,Jt,fe,Bl,ue,Xt,Uh,Bt,he],styles:[`[_nghost-%COMP%]{display:inline-block;flex:0 0 auto}mat-select[_ngcontent-%COMP%]{width:140px}
/*# sourceMappingURL=button-task-actions-64Q6NT3L.css.map */`]})}return i})();var pi=(()=>{class i{syncWidthTo=q0();elementRef=b(kr$1);destroyRef=b(ce$1);constructor(){Uv({read:()=>{let t=this.syncWidthTo();if(!t)return;let e=new ResizeObserver(a=>{let r=a.at(0)?.target.parentElement?.clientWidth,s=a.at(0)?.contentRect.width;if(!r||!s)return;let o=r-s;this.elementRef.nativeElement.style.paddingRight=`${16+o}px`});e.observe(t.getElementRef().nativeElement),this.destroyRef.onDestroy(()=>e.disconnect())}})}static ɵfac=function(e){return new(e||i)};static ɵdir=qE({type:i,selectors:[[`mat-toolbar`]],inputs:{syncWidthTo:[1,`syncWidthTo`]}})}return i})();var cn=i=>{if(!(i==null||i===``))return rh(decodeURIComponent(String(i)))};var io=(i,n)=>[`tasks`,i,`sessions`,n,`edit`];var no=(i,n)=>[`tasks`,i,`sessions`,n,`split`];function ao(i,n){if(i&1){let t=KD();_i(0,`a`,4),Sw(1,` Edit `),ol(),_i(2,`a`,5),Sw(3,` Split `),ol(),_i(4,`button`,6),Ah$1(`click`,function(){qu(t);let a=XD();return Gu(a.remove())}),Sw(5,`Delete`),ol(),_i(6,`a`,7),Sw(7,`Skip everything after`),ol(),_i(8,`a`,8),Sw(9,`Skip everything before`),ol()}if(i&2){let t=XD();Ch(`dialogLink`,Vw(5,io,t.task().id,t.sessionIndex())),lI(2),Ch(`dialogLink`,Vw(8,no,t.task().id,t.sessionIndex()))(`disabled`,t.isSplitDisabled()),lI(4),Ch(`queryParams`,t.skipAfterParams),lI(2),Ch(`queryParams`,t.skipBeforeParams)}}var Xr=(()=>{class i{store=b(of);task=q0.required();session=q0.required();sessionIndex=Xt$1(()=>this.task().sessions.indexOf(this.session()));isSplitDisabled=Xt$1(()=>Jr$1(this.session()));remove(){this.store.deleteSession(this.task().id,su(this.session()))}get skipBeforeParams(){return Dn({from:tu(this.session().start)})}get skipAfterParams(){return Dn({to:tu(this.session()?.end??Nn())})}static ɵfac=function(e){return new(e||i)};static ɵcmp=HE({type:i,selectors:[[`button-session-actions`]],inputs:{task:[1,`task`],session:[1,`session`]},decls:5,vars:1,consts:[[`menu`,`matMenu`],[`mat-icon-button`,``,3,`matMenuTriggerFor`],[`svgIcon`,`more_vert`],[`matMenuContent`,``],[`mat-menu-item`,``,`type`,`button`,`data-e2e`,`menu-session__button-edit`,3,`dialogLink`],[`mat-menu-item`,``,`type`,`button`,`data-e2e`,`menu-session__button-split`,3,`dialogLink`,`disabled`],[`mat-menu-item`,``,`type`,`button`,`data-e2e`,`menu-session__button-delete`,3,`click`],[`mat-menu-item`,``,`type`,`button`,`routerLink`,`.`,`queryParamsHandling`,`merge`,`data-e2e`,`menu-session__button-skip-after`,3,`queryParams`],[`mat-menu-item`,``,`type`,`button`,`routerLink`,`.`,`queryParamsHandling`,`merge`,`data-e2e`,`menu-session__button-skip-before`,3,`queryParams`]],template:function(e,a){if(e&1&&(_i(0,`button`,1),_h(1,`mat-icon`,2),ol(),_i(2,`mat-menu`,null,0),dh(4,ao,10,11,`ng-template`,3),ol()),e&2){let r=aw(3);Ch(`matMenuTriggerFor`,r)}},dependencies:[ie,Jt,fe,en$1,Bl,ue,_e,Uh],styles:[`[_nghost-%COMP%]{display:inline-block}
/*# sourceMappingURL=button-session-actions-DFM6E35U.css.map */`]})}return i})();var oo=(i,n)=>[i,n];function lo(i,n){i&1&&(_i(0,`th`,30),Sw(1,`Start`),ol())}function co(i,n){if(i&1&&(_i(0,`td`,31),Sw(1),Hw(2,`sessionTime`),ol()),i&2){let t=n.$implicit;lI(),ll(` `,$w(2,1,t.start),` `)}}function mo(i,n){i&1&&(_i(0,`td`,32),Sw(1,`Total`),ol())}function ho(i,n){i&1&&(_i(0,`th`,33),Sw(1,`End`),ol())}function po(i,n){if(i&1&&(_i(0,`td`,34),Sw(1),Hw(2,`sessionTime`),ol()),i&2){let t=n.$implicit;lI(),ll(` `,$w(2,1,t.end),` `)}}function go(i,n){i&1&&_h(0,`td`,35)}function _o(i,n){i&1&&(_i(0,`th`,36),Sw(1,`Duration`),ol())}function uo(i,n){if(i&1&&(_i(0,`td`,37),_h(1,`duration`,38),Hw(2,`map`),ol()),i&2){let t=n.$implicit,e=XD(2);lI(),Ch(`value`,Uw(2,1,t,e.sessionDuration))}}function fo(i,n){if(i&1&&(_i(0,`td`,39),_h(1,`duration`,38),Hw(2,`map`),ol()),i&2){let t=XD(),e=XD();lI(),Ch(`value`,Uw(2,1,t,e.taskDuration))}}function bo(i,n){i&1&&_h(0,`th`,40)}function vo(i,n){if(i&1&&(_i(0,`td`,41),_h(1,`button-session-actions`,42),ol()),i&2){let t=n.$implicit,e=XD();lI(),Ch(`session`,t)(`task`,e)}}function wo(i,n){i&1&&_h(0,`td`,43)}function xo(i,n){i&1&&_h(0,`tr`,44)}function ko(i,n){if(i&1&&_h(0,`tr`,45),i&2){let t=n.$implicit,e=XD();Ch(`cdkDragData`,Vw(1,oo,t,e.id))}}function yo(i,n){i&1&&_h(0,`tr`,46)}function So(i,n){if(i&1){let t=KD();_i(0,`button`,47),Ah$1(`click`,function(){qu(t);let a=XD(),r=XD();return Gu(r.start(a.id))}),_h(1,`mat-icon`,48),ol()}}function Co(i,n){if(i&1){let t=KD();_i(0,`button`,49),Ah$1(`click`,function(){qu(t);let a=XD(),r=XD();return Gu(r.stop(a.id))}),_h(1,`mat-icon`,50),ol()}}function Do(i,n){if(i&1&&(_i(0,`mat-toolbar`,1)(1,`button`,2),_h(2,`mat-icon`,3),ol(),_i(3,`h2`),_h(4,`mat-icon`,4),Hw(5,`taskStateIcon`),_i(6,`span`,5),Sw(7),ol()(),_h(8,`button-task-actions`,6),ol(),_i(9,`cdk-virtual-scroll-viewport`,7,0)(11,`table`,8),al(12,9),dh(13,lo,2,0,`th`,10)(14,co,3,3,`td`,11)(15,mo,2,0,`td`,12),cl(),al(16,13),dh(17,ho,2,0,`th`,14)(18,po,3,3,`td`,15)(19,go,1,0,`td`,16),cl(),al(20,17),dh(21,_o,2,0,`th`,18)(22,uo,3,4,`td`,19)(23,fo,3,4,`td`,20),cl(),al(24,21),dh(25,bo,1,0,`th`,22)(26,vo,2,2,`td`,23)(27,wo,1,0,`td`,24),cl(),dh(28,xo,1,0,`tr`,25)(29,ko,1,4,`tr`,26)(30,yo,1,0,`tr`,27),ol()(),VD(31,So,2,0,`button`,28),VD(32,Co,2,0,`button`,29)),i&2){let t=n,e=aw(10),a=XD();Ch(`syncWidthTo`,e),lI(4),Ch(`svgIcon`,$w(5,15,t)),lI(3),Gh(t.name),lI(),Ch(`task`,t),lI(),Ch(`itemSize`,52),lI(2),Ch(`dataSource`,a.sortSessions(t.sessions))(`trackBy`,a.trackSession)(`cdkDropListSortingDisabled`,!0),lI(17),Ch(`matHeaderRowDef`,a.displayedColumns)(`matHeaderRowDefSticky`,!0),lI(),Ch(`matRowDefColumns`,a.displayedColumns),lI(),Ch(`matFooterRowDef`,a.displayedColumns)(`matFooterRowDefSticky`,!0),lI(),BD(a.taskIsInProgress()===!1?31:-1),lI(),BD(a.taskIsInProgress()===!0?32:-1)}}var Jr=(()=>{class i{store=b(of);taskStateChanger=b(di);routedDialogs=b(hs$1);taskId=q0();from=q0(void 0,{transform:cn});to=q0(void 0,{transform:cn});currentTask=Xt$1(()=>{let t=this.taskId();if(!t)return;let e=this.store.tasks().get(t);if(e)return wh(e,{from:this.from(),to:this.to()})});taskIsInProgress=Xt$1(()=>Zr$1(this.currentTask()));viewport=G0(Ss$1);taskDuration=lu;sessionDuration=au;sortSessions=Rh;trackSession=(t,e)=>`${e.start}-${e.end??`running`}`;displayedColumns=[`start`,`end`,`duration`,`action`];constructor(){Nr$1([{hotkey:`S`,callback:()=>{let t=this.currentTask(),e=this.taskIsInProgress();t&&(e?this.stop(t.id):this.start(t.id))},options:{requireReset:!0,meta:{name:`Start/stop task`,group:`Open task`}}},{hotkey:$i$1,callback:()=>{let t=this.currentTask();t&&this.taskStateChanger.change(t,w.finished)},options:{meta:{name:`Mark as finished`,group:`Open task`}}},{hotkey:Vi$1,callback:()=>{let t=this.currentTask();t&&this.store.updateTaskState(t.id,w.active)},options:{meta:{name:`Mark as active`,group:`Open task`}}},{hotkey:Wi$1,callback:()=>{let t=this.currentTask();t&&this.routedDialogs.navigate([`tasks`,t.id,`rename`])},options:{ignoreInputs:!0,meta:{name:`Rename task`,group:`Open task`}}},{hotkey:Gi$1,callback:()=>{let t=this.currentTask();t&&this.store.deleteTask(t.id)},options:{meta:{name:`Delete task`,group:`Open task`}}}]),va(()=>{this.taskId(),this.viewport()?.scrollToIndex(0)})}start(t){this.store.startTask(t,Nn())}stop(t){this.store.stopTask(t,Nn())}static ɵfac=function(e){return new(e||i)};static ɵcmp=HE({type:i,selectors:[[`screen-task`]],viewQuery:function(e,a){e&1&&Ph(a.viewport,Ss$1,5),e&2&&sw()},inputs:{taskId:[1,`taskId`],from:[1,`from`],to:[1,`to`]},decls:1,vars:1,consts:[[`viewport`,``],[3,`syncWidthTo`],[`routerLink`,`./..`,`queryParamsHandling`,`merge`,`mat-icon-button`,``],[`svgIcon`,`arrow_back`],[`data-e2e`,`screen-task__state-icon`,1,`fix-icon-color`,3,`svgIcon`],[`data-e2e`,`screen-task__name`],[3,`task`],[`minBufferPx`,`200`,`maxBufferPx`,`2000`,3,`itemSize`],[`mat-table`,``,`cdkDropList`,``,3,`dataSource`,`trackBy`,`cdkDropListSortingDisabled`],[`matColumnDef`,`start`],[`mat-header-cell`,``,`class`,`header-start`,4,`matHeaderCellDef`],[`mat-cell`,``,`class`,`header-start`,`data-e2e`,`screen-task__session-start`,4,`matCellDef`],[`mat-footer-cell`,``,`class`,`header-start`,4,`matFooterCellDef`],[`matColumnDef`,`end`],[`mat-header-cell`,``,`class`,`header-end`,4,`matHeaderCellDef`],[`mat-cell`,``,`class`,`header-end`,`data-e2e`,`screen-task__session-end`,4,`matCellDef`],[`mat-footer-cell`,``,`class`,`header-end`,4,`matFooterCellDef`],[`matColumnDef`,`duration`],[`mat-header-cell`,``,`class`,`header-duration`,4,`matHeaderCellDef`],[`mat-cell`,``,`class`,`header-duration`,`data-e2e`,`screen-task__session-duration`,4,`matCellDef`],[`mat-footer-cell`,``,`class`,`header-duration`,`data-e2e`,`screen-task__task-duration`,4,`matFooterCellDef`],[`matColumnDef`,`action`],[`mat-header-cell`,``,`class`,`header-action`,4,`matHeaderCellDef`],[`mat-cell`,``,`class`,`header-action`,4,`matCellDef`],[`mat-footer-cell`,``,`class`,`header-action`,4,`matFooterCellDef`],[`mat-header-row`,``,4,`matHeaderRowDef`,`matHeaderRowDefSticky`],[`mat-row`,``,`data-e2e`,`screen-task__session-row`,`cdkDrag`,``,3,`cdkDragData`,4,`matRowDef`,`matRowDefColumns`],[`mat-footer-row`,``,4,`matFooterRowDef`,`matFooterRowDefSticky`],[`mat-fab`,``,`color`,`accent`,`matTooltip`,`Start`,`data-e2e`,`screen-task__button-start`],[`mat-fab`,``,`color`,`primary`,`matTooltip`,`Stop`,`data-e2e`,`screen-task__button-stop`],[`mat-header-cell`,``,1,`header-start`],[`mat-cell`,``,`data-e2e`,`screen-task__session-start`,1,`header-start`],[`mat-footer-cell`,``,1,`header-start`],[`mat-header-cell`,``,1,`header-end`],[`mat-cell`,``,`data-e2e`,`screen-task__session-end`,1,`header-end`],[`mat-footer-cell`,``,1,`header-end`],[`mat-header-cell`,``,1,`header-duration`],[`mat-cell`,``,`data-e2e`,`screen-task__session-duration`,1,`header-duration`],[3,`value`],[`mat-footer-cell`,``,`data-e2e`,`screen-task__task-duration`,1,`header-duration`],[`mat-header-cell`,``,1,`header-action`],[`mat-cell`,``,1,`header-action`],[`data-e2e`,`screen-task__button-session-action`,3,`session`,`task`],[`mat-footer-cell`,``,1,`header-action`],[`mat-header-row`,``],[`mat-row`,``,`data-e2e`,`screen-task__session-row`,`cdkDrag`,``,3,`cdkDragData`],[`mat-footer-row`,``],[`mat-fab`,``,`color`,`accent`,`matTooltip`,`Start`,`data-e2e`,`screen-task__button-start`,3,`click`],[`svgIcon`,`play_arrow`],[`mat-fab`,``,`color`,`primary`,`matTooltip`,`Stop`,`data-e2e`,`screen-task__button-stop`,3,`click`],[`svgIcon`,`pause`]],template:function(e,a){if(e&1&&VD(0,Do,33,17),e&2){let r;BD((r=a.currentTask())?0:-1,r)}},dependencies:[Yr,mi,ue,Xt,hi,Xr,Dr,ai,_e,Bl,Rg,Si,gs$1,Ss$1,Ro$1,so,co$1,yo$1,fo$1,lo$1,wo$1,uo$1,go$1,mo$1,po$1,ho$1,_o$1,Do$1,Co$1,Fo$1,pi,Bt,Oo$1,Ho$1],styles:[`[_nghost-%COMP%]{position:relative;flex:1;flex-direction:column;max-height:100vh;display:grid;grid-template-rows:auto 1fr}h2[_ngcontent-%COMP%]{display:grid;grid-template-columns:auto 1fr}h2[_ngcontent-%COMP%] > span[_ngcontent-%COMP%]{overflow:hidden;text-overflow:ellipsis}h2[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%]{position:relative;top:2px;margin-right:.25em}[mat-fab][_ngcontent-%COMP%]{position:absolute;bottom:var(--%NS%fab-offset);right:var(--%NS%fab-offset);left:50%}.session-tabular-data[_ngcontent-%COMP%]{display:grid;grid-template-columns:1fr 1fr 1fr}mat-toolbar[_ngcontent-%COMP%]{grid-row:1;display:grid;grid-template-columns:auto 1fr auto;overflow:clip}mat-toolbar[_ngcontent-%COMP%]   button-task-actions[_ngcontent-%COMP%]{margin-right:-16px}.header-start[_ngcontent-%COMP%], .header-end[_ngcontent-%COMP%]{width:50%}.header-duration[_ngcontent-%COMP%]{max-width:95px;min-width:95px}.header-action[_ngcontent-%COMP%]{max-width:40px;min-width:40px}.header-action.mat-mdc-header-cell[_ngcontent-%COMP%], .header-action.mat-mdc-cell[_ngcontent-%COMP%], .header-action.mat-mdc-footer-cell[_ngcontent-%COMP%]{padding-left:0;padding-right:0}cdk-virtual-scroll-viewport[_ngcontent-%COMP%]{grid-row:2}duration[_ngcontent-%COMP%]{--%NS%unit-font-size: 10px}
/*# sourceMappingURL=screen-task-UEZPXRNK.css.map */`]})}return i})();var ts=(()=>{class i{cdkVirtualForTypes=q0();static ngTemplateContextGuard(t,e){return!0}static ɵfac=function(e){return new(e||i)};static ɵdir=qE({type:i,selectors:[[``,`cdkVirtualFor`,``]],inputs:{cdkVirtualForTypes:[1,`cdkVirtualForTypes`]}})}return i})();var es=(()=>{class i{viewport=b(Ss$1);checkViewportSizeWhenValueChanges=q0();constructor(){va(()=>{this.checkViewportSizeWhenValueChanges(),this.viewport.checkViewportSize()})}static ɵfac=function(e){return new(e||i)};static ɵdir=qE({type:i,selectors:[[``,`checkViewportSizeWhenValueChanges`,``]],inputs:{checkViewportSizeWhenValueChanges:[1,`checkViewportSizeWhenValueChanges`]}})}return i})();var is=(()=>{class i{viewport=b(Ss$1);itemSize=q0();scrollToIndex=q0();previousIndex;constructor(){va(()=>{let t=this.scrollToIndex(),e=this.itemSize();if(!Ze(t)||t===-1||!e){this.previousIndex=t;return}let a=t*e,r=Ze(this.previousIndex)?void 0:`smooth`;setTimeout(()=>{this.viewport.scrollToOffset(a-this.viewport.getViewportSize()/2,r),this.previousIndex=t})})}static ɵfac=function(e){return new(e||i)};static ɵdir=qE({type:i,selectors:[[``,`scrollToIndex`,``]],inputs:{itemSize:[1,`itemSize`],scrollToIndex:[1,`scrollToIndex`]}})}return i})();var Io=()=>[import(`./chunk-DN7BLJtA.js`).then(i=>i.TasksFilterComponent)];var Eo=()=>[import(`./chunk-0eSJLEKl.js`).then(i=>i.EmptyStateComponent),_e,ue,Tg];var ns=()=>[`tasks`,`create`];var Po=i=>[i];var Ro=()=>[`active`];var Oo=(i,n)=>({dialog:i,primary:n});var Ao=i=>({outlets:i});var Lo=i=>[`/`,i];function zo(i,n){if(i&1){let t=KD();_i(0,`tasks-filter`,12),Ah$1(`keyup.esc`,function(){qu(t);let a=XD(3);return Gu(a.toggleFilter(!1))})(`hoveredBarChange`,function(a){qu(t);let r=XD(3);return Gu(r.hoveredBar.set(a))}),ol()}if(i&2){let t=XD(3);Ch(`chartModel`,t.chartModel())(`chartHighlightedTask`,t.chartHighlightedTask())(`filterRange`,t.filterRange())(`decodedFilterParams`,t.decodedFilterParams())}}function Fo(i,n){if(i&1&&VD(0,zo,1,4,`tasks-filter`,11),i&2){let t=XD(2);BD(t.searchOpened()?0:-1)}}function Bo(i,n){if(i&1&&(_h(0,`span`,26),Hw(1,`map`)),i&2){let t=XD().$implicit,e=XD(3);Vh(`background`,Uw(1,2,t.id,e.taskColor))}}function Vo(i,n){i&1&&(_i(0,`span`,23),Sw(1),ol()),i&2&&(lI(),Gh(n))}function jo(i,n){if(i&1){let t=KD();_i(0,`a`,17,2),Ah$1(`cdkDropListDropped`,function(a){let r=qu(t).$implicit,s=XD(3);return Gu(s.onDrop(a,r))})(`focusin`,function(){let a=qu(t).$implicit,r=XD(3);return Gu(r.focusedTaskId.set(a.id))})(`focusout`,function(){qu(t);let a=XD(3);return Gu(a.focusedTaskId.set(void 0))})(`pointerenter`,function(){let a=qu(t).$implicit,r=XD(3);return Gu(r.pointedTaskId.set(a.id))})(`pointerleave`,function(){qu(t);let a=XD(3);return Gu(a.pointedTaskId.set(void 0))}),_h(2,`mat-icon`,18),Hw(3,`map`),Hw(4,`taskStateIcon`),_i(5,`div`,19)(6,`span`,20),VD(7,Bo,2,5,`span`,21),_i(8,`span`,22),Sw(9),ol(),VD(10,Vo,2,1,`span`,23),ol(),_h(11,`duration`,24),Hw(12,`map`),ol(),_h(13,`button-task-actions`,25),ol()}if(i&2){let t,e=n.$implicit,a=aw(1),r=XD(3);Hh(`chart-highlighted`,r.chartHints()?.has(e.id))(`chart-dimmed`,r.chartHints()&&!r.chartHints()?.has(e.id)),Ch(`activated`,a.isActive)(`routerLink`,jw(22,Po,e.id)),lI(2),Hh(`running`,Uw(3,14,e,r.isTaskRunning)),Ch(`svgIcon`,$w(4,17,e)),lI(5),BD(r.searchOpened()?7:-1),lI(2),Gh(e.name),lI(),BD((t=r.chartHints()?.get(e.id))?10:-1,t),lI(),Ch(`value`,Uw(12,19,e,r.taskDuration)),lI(2),Ch(`task`,e)}}function Ho(i,n){if(i&1&&(_i(0,`cdk-virtual-scroll-viewport`,13,1)(2,`mat-nav-list`),dh(3,jo,14,24,`a`,14),ol()(),_i(4,`button`,15),_h(5,`mat-icon`,16),ol()),i&2){let t=XD(2);Ch(`itemSize`,48)(`scrollToIndex`,t.currentTaskIndex())(`checkViewportSizeWhenValueChanges`,t.listTasks()),lI(3),Ch(`cdkVirtualForOf`,t.listTasks())(`cdkVirtualForTrackBy`,t.taskId)(`cdkVirtualForTypes`,t.listTasks()),lI(),Ch(`dialogLink`,Fw(7,ns))}}function Wo(i,n){i&1&&Sw(0,` Create a task and it will show up here `)}function Uo(i,n){i&1&&Sw(0,` Create a task and it will show up here `)}function Go(i,n){i&1&&Sw(0,` You didn't finish any tasks yet `)}function qo(i,n){i&1&&Sw(0,` You didn't abandon any tasks yet `)}function $o(i,n){if(i&1&&(_i(0,`empty-state`),_h(1,`img`,27),_i(2,`span`,28),Sw(3,`No tasks`),ol(),_i(4,`span`,29),VD(5,Wo,1,0)(6,Uo,1,0)(7,Go,1,0)(8,qo,1,0),ol(),_i(9,`button`,30),Sw(10,` Create a task `),ol()()),i&2){let t,e=XD(4);lI(5),BD((t=e.state())===`all`?5:t===e.taskState.active?6:t===e.taskState.finished?7:t===e.taskState.dropped?8:-1),lI(4),Ch(`routerLink`,jw(9,Lo,jw(7,Ao,Vw(4,Oo,Fw(2,ns),Fw(3,Ro)))))}}function Qo(i,n){if(i&1){let t=KD();_i(0,`empty-state`),_h(1,`mat-icon`,31),_i(2,`span`,28),Sw(3,`Nothing found`),ol(),_i(4,`span`,29),Sw(5,`Could not find tasks matching the criteria`),ol(),_i(6,`button`,32),Ah$1(`click`,function(){qu(t);let a=XD(4);return Gu(a.toggleFilter(!1))}),Sw(7,`Reset filter`),ol()()}}function Zo(i,n){if(i&1&&VD(0,$o,11,11,`empty-state`)(1,Qo,8,0,`empty-state`),i&2){let t=XD(3);BD(t.searchOpened()===!1?0:1)}}function Ko(i,n){i&1&&(fh(0,Zo,2,1),PD(1,0,Eo),FD())}function Yo(i,n){if(i&1){let t=KD();_i(0,`section`,4)(1,`mat-toolbar`,7)(2,`h1`),al(3),Sw(4),Hw(5,`taskState`),cl(),Sw(6,` (`),_h(7,`duration`,8),Hw(8,`map`),Sw(9,`) `),ol(),_i(10,`button`,9,0),Ah$1(`click`,function(){qu(t);let a=XD();return Gu(a.toggleFilter())}),_h(12,`mat-icon`,10),ol()(),fh(13,Fo,1,1),PD(14,13,Io),FD(),VD(16,Ho,6,8)(17,Ko,3,0),ol()}if(i&2){let t=XD();lI(),Ch(`syncWidthTo`,t.viewport()),lI(3),ll(` `,$w(5,4,t.state()),` `),lI(3),Ch(`value`,Uw(8,6,n,t.tasksDuration)),lI(9),BD(t.listTasks().length?16:17)}}var Xo=100;var Jo=i=>new Promise(n=>setTimeout(n,i));var tl=()=>new Promise(i=>requestAnimationFrame(()=>i()));var as=(()=>{class i{store=b(of);nameSearch=b(oi);router=b(z);routedDialogs=b(hs$1);viewport=G0(Ss$1);injector=b(te);state=q0(void 0,{transform:In});search=q0();from=q0();to=q0();durationSort=q0();decodedFilterParams=Xt$1(()=>wn({search:this.search(),from:this.from(),to:this.to(),durationSort:this.durationSort()}));listSearch=nj(()=>this.decodedFilterParams().search,(t,e)=>!t||e.status===`error`||!e.value?void 0:Jo(Xo));taskFilterParams=Xt$1(()=>{let a=this.decodedFilterParams(),{search:t}=a,e=n(a,[`search`]);return m(l({},e),{state:this.state()})},{equal:Vn});nameMatches=Zo$1(void 0);currentTasks=Xt$1(()=>Ah(this.taskFilterParams(),this.store.allTasks(),this.nameMatches()));listedTasks=nj(()=>this.currentTasks(),tl);listTasks=Xt$1(()=>this.listedTasks.value()??[]);chartDays=Xt$1(()=>Pn(this.store.allTasks()));chartModel=Xt$1(()=>({days:this.chartDays(),allTasks:this.store.allTasks(),current:new Set(this.currentTasks().map(t=>t.id))}));filterRange=Xt$1(()=>[this.decodedFilterParams().from??null,this.decodedFilterParams().to??null]);filterPresent=Xt$1(()=>!!Object.keys(this.decodedFilterParams()).length);filterToggles=Zo$1(void 0);searchOpened=Xt$1(()=>{let t=this.filterPresent(),e=this.filterToggles();return e!==void 0?e:t});hoveredBar=Zo$1(null);chartHints=Xt$1(()=>{let t=this.searchOpened()?this.hoveredBar():null;if(!t)return null;let e=t.size===`hour`?`at ${oh(t.bar.start)}`:`on ${lh(t.bar.start)}`;return new Map([...t.bar.tasks].map(([a,r])=>[a,`${nh(r)} ${e}`]))});openTask=Zo$1(void 0);currentTaskIndex=Xt$1(()=>{let t=this.openTask()?.taskId();return t?this.listTasks().findIndex(e=>e.id===t):-1});isCurrentTaskOpened=Xt$1(()=>!!this.openTask());focusedTaskId=Zo$1(void 0);pointedTaskId=Zo$1(void 0);chartHighlightedTask=Xt$1(()=>this.pointedTaskId()??this.focusedTaskId()??this.openTask()?.taskId());constructor(){va(()=>{this.searchOpened()?this.nameSearch.prepare(this.store.allTasks()).catch(t=>console.error(t)):this.nameSearch.release().catch(t=>console.error(t))}),va(t=>{let e=(this.listSearch.value()??``).trim(),a=this.store.allTasks();if(!e)return void this.nameMatches.set(void 0);let r=!0;t(()=>r=!1),this.nameSearch.search(e,a).then(s=>r&&this.nameMatches.set(s),s=>console.error(s))}),Nr$1([{hotkey:`A`,callback:()=>this.routedDialogs.navigate([`tasks`,`create`]),options:{meta:{name:`Add task`,group:`General`}}},{hotkey:`J`,callback:()=>this.openAdjacentTask(1),options:{meta:{name:`Next/prev task`,group:`Navigation`}}},{hotkey:`K`,callback:()=>this.openAdjacentTask(-1),options:{meta:{name:`Next/prev task`,group:`Navigation`}}},{hotkey:Yi$1,callback:()=>this.toggleFilter(),options:{meta:{name:`Toggle search`,group:`General`}}}]),va(()=>{this.listTasks(),Uv({read:()=>{this.viewport()?.scrollToIndex(0)}},{injector:this.injector})})}taskDuration=lu;taskColor=En;tasksDuration=Dh;taskState=w;isTaskRunning=Zr$1;taskId=(t,e)=>e.id;openAdjacentTask(t){let e=this.state(),a=this.currentTasks(),r=a.findIndex(m=>m.id===this.openTask()?.taskId()),s=a.length,c=s?a[((r<0?t>0?-1:0:r)+t+s)%s]?.id:null;e&&c&&this.router.navigate([e,c],{queryParamsHandling:`merge`})}toggleFilter(t){this.filterToggles.update(()=>t??!this.searchOpened())}onDrop({item:{data:[t,e]}},a){t&&e&&this.store.moveSessionToTask(e,a.id,t)}static ɵfac=function(e){return new(e||i)};static ɵcmp=HE({type:i,selectors:[[`screen-tasks`]],viewQuery:function(e,a){e&1&&Ph(a.viewport,Ss$1,5),e&2&&sw()},inputs:{state:[1,`state`],search:[1,`search`],from:[1,`from`],to:[1,`to`],durationSort:[1,`durationSort`]},decls:4,vars:5,consts:[[`toggle`,``],[`scroll`,``],[`rla`,`routerLinkActive`],[1,`container`],[1,`tasks`],[1,`task`],[3,`activate`,`deactivate`],[3,`syncWidthTo`],[`data-e2e`,`screen-tasks__total`,1,`state-duration`,3,`value`],[`mat-icon-button`,``,`matTooltip`,`Toggle filter panel`,`data-e2e`,`screen-tasks__button-toggle-filter`,3,`click`],[`svgIcon`,`filter_list`],[3,`chartModel`,`chartHighlightedTask`,`filterRange`,`decodedFilterParams`],[3,`keyup.esc`,`hoveredBarChange`,`chartModel`,`chartHighlightedTask`,`filterRange`,`decodedFilterParams`],[3,`itemSize`,`scrollToIndex`,`checkViewportSizeWhenValueChanges`],[`mat-list-item`,``,`cdkDropList`,``,`data-e2e`,`screen-tasks__task-item`,`routerLinkActive`,``,`queryParamsHandling`,`merge`,3,`activated`,`routerLink`,`chart-highlighted`,`chart-dimmed`,`cdkDropListDropped`,`focusin`,`focusout`,`pointerenter`,`pointerleave`,4,`cdkVirtualFor`,`cdkVirtualForOf`,`cdkVirtualForTrackBy`,`cdkVirtualForTypes`],[`mat-fab`,``,`color`,`accent`,`data-e2e`,`button-add-task`,`matTooltip`,`Create a task`,3,`dialogLink`],[`svgIcon`,`add`],[`mat-list-item`,``,`cdkDropList`,``,`data-e2e`,`screen-tasks__task-item`,`routerLinkActive`,``,`queryParamsHandling`,`merge`,3,`cdkDropListDropped`,`focusin`,`focusout`,`pointerenter`,`pointerleave`,`activated`,`routerLink`],[`data-e2e`,`screen-tasks__task-state-icon`,`matListItemIcon`,``,3,`svgIcon`],[`matListItemTitle`,``,1,`item-title`],[1,`name-cell`],[`data-e2e`,`screen-tasks__task-color`,1,`task-color`,3,`background`],[`data-e2e`,`screen-tasks__task-name`,1,`name`],[`data-e2e`,`screen-tasks__task-chart-hint`,1,`chart-hint`],[`data-e2e`,`screen-tasks__task-duration`,3,`value`],[`matListItemMeta`,``,3,`task`],[`data-e2e`,`screen-tasks__task-color`,1,`task-color`],[`src`,`assets/favicon.svg`,`alt`,`Timer`,`illustration`,``],[`title`,``],[`subtitle`,``],[`mat-flat-button`,``,`type`,`button`,`queryParamsHandling`,`preserve`,`data-e2e`,`screen-tasks__button-add-task-empty-state`,1,`tertiary-button`,3,`routerLink`],[`color`,`accent`,`illustration`,``,`svgIcon`,`search`],[`mat-flat-button`,``,`type`,`button`,3,`click`]],template:function(e,a){if(e&1&&(_i(0,`div`,3),VD(1,Yo,18,9,`section`,4),_i(2,`section`,5)(3,`router-outlet`,6),Ah$1(`activate`,function(s){return a.openTask.set(s)})(`deactivate`,function(){return a.openTask.set(void 0)}),ol()()()),e&2){let r;Hh(`task-opened`,a.isCurrentTaskOpened()),lI(),BD((r=a.currentTasks())?1:-1,r),lI(),Hh(`task-hidden`,!a.isCurrentTaskOpened())}},dependencies:[Uh,_e,Br$1,Hl,Si,gs$1,Cs$1,Ss$1,mi,ue,Bl,Rg,si,tn,Xi,Ji,de,Xt,hi,ri,ai,es,is,ts,Fo$1,pi,he,Bt,Oo$1],styles:[`[_nghost-%COMP%]{display:contents}.container[_ngcontent-%COMP%]{display:grid;grid-template-rows:1fr;flex:1;--%NS%fab-offset: 1rem}@media(min-width:900px){.container[_ngcontent-%COMP%]:not(.task-opened){grid-template-areas:"left tasks right";grid-template-columns:1fr 50% 1fr}.container.task-opened[_ngcontent-%COMP%]{grid-template-areas:"tasks task";grid-template-columns:1fr 1fr}}@media(max-width:900px){.container[_ngcontent-%COMP%]{grid-template-columns:[tasks-start task-start] 1fr;grid-template-rows:[tasks-start task-start] 1fr}.container[_ngcontent-%COMP%]   .task[_ngcontent-%COMP%]{z-index:1}}mat-icon.running[_ngcontent-%COMP%]{background:var(--%NS%timer-logo-color)!important;color:var(--%NS%mat-app-background-color)!important;border-radius:100%}[matlistitemtitle][_ngcontent-%COMP%]{display:grid;grid-template-columns:1fr auto}.name-cell[_ngcontent-%COMP%]{display:flex;align-items:baseline;gap:10px;min-width:0}.name[_ngcontent-%COMP%]{overflow:hidden;text-overflow:ellipsis}.task-color[_ngcontent-%COMP%]{flex:none;width:10px;height:10px;border-radius:50%;align-self:center}.chart-hint[_ngcontent-%COMP%]{flex:none;font-size:13px;opacity:.7}.chart-highlighted[_ngcontent-%COMP%]{background:color-mix(in srgb,var(--%NS%timer-logo-color) 16%,transparent)}.chart-dimmed[_ngcontent-%COMP%]{opacity:.45}.tasks[_ngcontent-%COMP%]{grid-area:tasks;position:relative;max-height:100vh;display:flex;flex-direction:column;view-transition-name:task-list}.task[_ngcontent-%COMP%]{grid-area:task;display:flex;flex-direction:column;overflow:hidden;view-transition-name:task-panel}.tasks[_ngcontent-%COMP%], .task[_ngcontent-%COMP%]{background-color:var(--%NS%mat-sidenav-content-background-color, var(--%NS%mat-sys-background))}.task.task-hidden[_ngcontent-%COMP%]{display:none}mat-toolbar[_ngcontent-%COMP%]{flex:0 0 auto}[mat-fab][_ngcontent-%COMP%]{position:absolute;bottom:var(--%NS%fab-offset);right:var(--%NS%fab-offset);left:50%}h1[_ngcontent-%COMP%]{width:100%}.search-form[_ngcontent-%COMP%], h1[_ngcontent-%COMP%]{display:flex;align-items:center}.range-filter[_ngcontent-%COMP%]{margin-left:auto;flex:0 0 42.5px}.search-form[_ngcontent-%COMP%]{margin-left:auto}.state-duration[_ngcontent-%COMP%]{position:relative;top:1px}.filter-trigger-icon[_ngcontent-%COMP%]{position:relative;top:3px}cdk-virtual-scroll-viewport[_ngcontent-%COMP%]{flex:1}empty-state[_ngcontent-%COMP%]{margin:auto}.cdk-drop-list-dragging[_ngcontent-%COMP%]{position:relative}.cdk-drop-list-dragging[_ngcontent-%COMP%]:after{display:block;content:"";position:absolute;inset:0;border:dotted 2px grey}.item-content[_ngcontent-%COMP%]{display:flex;flex-direction:row;align-items:center}mat-nav-list[_ngcontent-%COMP%]{padding:0}.item-title[_ngcontent-%COMP%]{position:relative;top:1px}
/*# sourceMappingURL=screen-tasks-KB6O3CLT.css.map */`]})}return i})();({production:!1}).production;`Temporal`in globalThis||await import(`./chunk-BXFosEFK.js`);Ws(Ar,{providers:[qw(),oj(Kr),zl([{path:``,redirectTo:`active`,pathMatch:`full`},{path:`:state`,component:as,canActivate:[Lr],children:[{path:`:taskId`,component:Jr,canActivate:[zr,Br],canDeactivate:[Vr],runGuardsAndResolvers:`always`}]}],Xl()),jh([{path:`tasks`,children:[{path:`create`,loadComponent:()=>import(`./chunk-jF4FB1Ti.js`)},{path:`:taskId`,children:[{path:`rename`,loadComponent:()=>import(`./chunk-BNyWWHs7.js`)},{path:`sessions/:sessionIndex`,children:[{path:`split`,loadComponent:()=>import(`./chunk-Db0_rGZH.js`)},{path:`edit`,loadComponent:()=>import(`./chunk-GRVVFko3.js`)}]}]}]},{path:`help`,loadComponent:()=>import(`./chunk-DfrOpmoU.js`)},{path:`help/:tab`,loadComponent:()=>import(`./chunk-DfrOpmoU.js`)}]),{provide:Il,useFactory(){return{width:`600px`,autoFocus:!0}}},{provide:Nt,useValue:{disableTooltipInteractivity:!0}},er(`ngsw-worker.js`,{enabled:!rj(),registrationStrategy:`registerWhenStable:30000`}),es$1(),{provide:el,multi:!0,useFactory:()=>{let i=b(Bi),n=b(ce$1),t=b(ti);return()=>{i.isEnabled&&(Ig(On(60)).pipe(Qi$1(n)).subscribe(()=>i.checkForUpdate()),i.versionUpdates.pipe(Qi$1(n)).subscribe(e=>{e.type===`VERSION_READY`&&t.open(`New version available`,`Reload`).onAction().subscribe(()=>{location.reload()})}))}}},{provide:el,multi:!0,useFactory:()=>{let i=b(Dt),n=b(Hi$1);return()=>{i.addSvgIconResolver(t=>n.bypassSecurityTrustResourceUrl(`assets/icons/${t}.svg`))}}}]});
//# debugId=b1a88c46-9c3a-58f0-b6f5-7e41452dd0d3
//# sourceMappingURL=main-UDDPRXUM.js.map