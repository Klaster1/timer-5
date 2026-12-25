import{a as Nr$1,c as Ui$1,d as Yi$1,f as zi,i as Gi$1,l as Vi$1,n as Bi$1,t as $i$1,u as Wi$1}from"./chunk-BOXQ14-G.js";import{c as fe,f as tn$1,g as wn,i as Jt,l as ie,n as En,o as Pn,p as ut,r as In,s as en$1,t as Dn}from"./chunk-Be7XMOef.js";import{i as ue,n as Nt,r as Xt,t as Dt}from"./chunk-Cl9AnHpE.js";import"./chunk-DRzDHVCk.js";import{_ as wo,a as Oo,c as co$1,d as ho$1,f as lo,g as uo,h as so$1,i as Ho$1,l as fo,m as po$1,n as Do,o as Ro,p as mo$1,r as Fo$1,s as _o$1,t as Co,u as go$1,v as yo}from"./chunk-CxesZQUV.js";import"./chunk-BNhLsuX7.js";import{$ as su,A as ch,C as Ze,G as nh,H as lh,J as ps$1,K as of,L as hs$1,M as fs$1,N as g,O as au,T as _e,U as lu,V as le$1,X as rh,Z as ru,b as Xl,c as Jr,ct as zl$1,d as On,et as tu,f as Qi$1,g as Uh,h as Tn,i as Dh,it as w,k as bh,m as Sh,n as Ah,ot as wh,p as Rh,q as oh,r as Br$1,s as Hl$1,st as z,u as Nn,v as Vn,w as Zr$1,z as jh}from"./chunk-2baWA-M6.js";import{A as Pe,At as yi,B as Tg,C as Me$1,Ct as ue$1,Dt as vt,E as Ne,G as Wn,I as Si,J as X,K as Ws$1,L as Ss$1,Mt as zp,N as Rg,Ot as wi,Q as bl$1,R as Ta,St as ub,T as Mt,W as Ut,X as Z,Z as _t$1,_ as Ht,_t as q,a as A,at as he$1,ct as j,d as Cs$1,dt as ke$1,et as eo$1,ft as lb,g as Hi$1,it as gs$1,j as Re,l as Bl$1,n as $i$2,pt as le$2,q as Wt,r as $n,s as At,st as it,t as $e,tt as es,vt as re,y as Il$1,yt as se,z as Te$1}from"./chunk-CRZq0PWF.js";import{$n as ne,A as Gh,B as Ig,Bn as ji$1,Br as z0,Cn as fh,Cr as rw,Ct as Th,D as GD,Dr as sw,E as G0,F as Hh,Fn as ij,Fr as un,Ft as Ww,Gn as kt,Gt as Y0,H as J0,Hr as zE,I as Hr$1,In as il$1,It as X0,Jn as ln$1,Kn as lh$1,Kr as zw,Kt as YE,L as Hw,Ln as im,Lr as wu,Lt as XD,Mn as ie$1,N as Gu,Nr as tw,O as Ge,Or as te,Ot as VD,Pr as ul$1,Pt as WE,R as Ia,Rn as j$1,Rt as Xa,Tn as fy,Un as kh,Ur as zg,V as J,Vn as jw,Vr as zD,Wn as kr$1,X as Kg,Yn as lw,_ as Ch,a as A$1,ar as om,bn as en$2,br as rj,bt as Sr$1,c as Aw,cn as aw,cr as ow,ct as Oh,dt as QE,en as Zo,fn as cr$1,ft as Qg,g as Cg,gr as qw,hn as dh,hr as qv,i as $w,in as _i$1,ir as oj,jr as tl,jt as Vw,kn as hi$1,kt as Vh,l as Ay,lt as Ph,mn as dI,mr as qu,mt as Qn,nn as _e$1,nt as M,o as Ah$1,on as am,or as os,p as Bw,pn as cw,pr as qm,qn as ll$1,qt as Ye,rn as _h,s as Al$1,sr as ou,st as Og,t as $E,tn as _,tt as Lr$1,u as BD,un as cl$1,vt as Se$1,w as Ew,wt as UD,x as E,y as Dr$1,z as Ie,zn as jD,zr as xr$1}from"./chunk-DbulhV-q.js";import{n as m,r as n,t as l}from"./chunk-CKiV_VBu.js";var As=Math.pow(2,31)-1;var we=class{_overlayRef;instance;containerInstance;_afterDismissed=new J;_afterOpened=new J;_onAction=new J;_durationTimeoutId;_dismissedByAction=!1;constructor(n,t){this._overlayRef=t,this.containerInstance=n,n._onExit.subscribe(()=>this._finishDismiss())}dismiss(){this._afterDismissed.closed||this.containerInstance.exit(),clearTimeout(this._durationTimeoutId)}dismissWithAction(){this._onAction.closed||(this._dismissedByAction=!0,this._onAction.next(),this._onAction.complete(),this.dismiss()),clearTimeout(this._durationTimeoutId)}closeWithAction(){this.dismissWithAction()}_dismissAfter(n){this._durationTimeoutId=setTimeout(()=>this.dismiss(),Math.min(n,As))}_open(){this._afterOpened.closed||(this._afterOpened.next(),this._afterOpened.complete())}_finishDismiss(){this._overlayRef.dispose(),this._onAction.closed||this._onAction.complete(),this._afterDismissed.next({dismissedByAction:this._dismissedByAction}),this._afterDismissed.complete(),this._dismissedByAction=!1}afterDismissed(){return this._afterDismissed}afterOpened(){return this.containerInstance._onEnter}onAction(){return this._onAction}};var nr=new A$1(`MatSnackBarData`);var le=class{politeness=`polite`;announcementMessage=``;viewContainerRef;duration=0;panelClass;direction;data=null;horizontalPosition=`center`;verticalPosition=`bottom`};var Ls=(()=>{class i{static ɵfac=function(e){return new(e||i)};static ɵdir=zE({type:i,selectors:[[``,`matSnackBarLabel`,``]],hostAttrs:[1,`mat-mdc-snack-bar-label`,`mdc-snackbar__label`]})}return i})();var zs=(()=>{class i{static ɵfac=function(e){return new(e||i)};static ɵdir=zE({type:i,selectors:[[``,`matSnackBarActions`,``]],hostAttrs:[1,`mat-mdc-snack-bar-actions`,`mdc-snackbar__actions`]})}return i})();var Fs=(()=>{class i{static ɵfac=function(e){return new(e||i)};static ɵdir=zE({type:i,selectors:[[``,`matSnackBarAction`,``]],hostAttrs:[1,`mat-mdc-snack-bar-action`,`mdc-snackbar__action`]})}return i})();var Bs=(()=>{class i{snackBarRef=E(we);data=E(nr);action(){this.snackBarRef.dismissWithAction()}get hasAction(){return!!this.data.action}static ɵfac=function(e){return new(e||i)};static ɵcmp=(function(){function t(e,a){if(e&1){let r=XD();_i$1(0,`div`,1)(1,`button`,2),Ah$1(`click`,function(){qu(r);let o=tw();return Gu(o.action())}),Aw(2),il$1()()}if(e&2){let r=tw();dI(2),ul$1(` `,r.data.action,` `)}}return $E({type:i,selectors:[[`simple-snack-bar`]],hostAttrs:[1,`mat-mdc-simple-snack-bar`],exportAs:[`matSnackBar`],decls:3,vars:2,consts:[[`matSnackBarLabel`,``],[`matSnackBarActions`,``],[`matButton`,``,`matSnackBarAction`,``,3,`click`]],template:function(a,r){a&1&&(_i$1(0,`div`,0),Aw(1),il$1(),BD(2,t,3,1,`div`,1)),a&2&&(dI(),ul$1(` `,r.data.message,`
`),dI(),UD(r.hasAction?2:-1))},dependencies:[Tg,Ls,zs,Fs],styles:[`.mat-mdc-simple-snack-bar {
  display: flex;
}
.mat-mdc-simple-snack-bar .mat-mdc-snack-bar-label {
  max-height: 50vh;
  overflow: auto;
}
`],encapsulation:2})})()}return i})();var Fi=`_mat-snack-bar-enter`;var Bi=`_mat-snack-bar-exit`;var Vs=(()=>{class i extends le$2{_ngZone=E(Ie);_elementRef=E(Lr$1);_changeDetectorRef=E(Y0);_platform=E(A);_animationsDisabled=_t$1();snackBarConfig=E(le);_document=E(Dr$1);_trackedModals=/* @__PURE__ */ new Set;_enterFallback;_exitFallback;_injector=E(te);_announceDelay=150;_announceTimeoutId;_destroyed=!1;_portalOutlet;_onAnnounce=new J;_onExit=new J;_onEnter=new J;_animationState=`void`;_live;_label;_role;_liveElementId=E(it).getId(`mat-snack-bar-container-live-`);constructor(){super();let t=this.snackBarConfig;t.politeness===`assertive`&&!t.announcementMessage?this._live=`assertive`:t.politeness===`off`?this._live=`off`:this._live=`polite`,this._platform.FIREFOX&&(this._live===`polite`&&(this._role=`status`),this._live===`assertive`&&(this._role=`alert`))}attachComponentPortal(t){this._assertNotAttached();let e=this._portalOutlet.attachComponentPortal(t);return this._afterPortalAttached(),e}attachTemplatePortal(t){this._assertNotAttached();let e=this._portalOutlet.attachTemplatePortal(t);return this._afterPortalAttached(),e}attachDomPortal=t=>{this._assertNotAttached();let e=this._portalOutlet.attachDomPortal(t);return this._afterPortalAttached(),e};onAnimationEnd(t){t===Bi?this._completeExit():t===Fi&&(clearTimeout(this._enterFallback),this._ngZone.run(()=>{this._onEnter.next(),this._onEnter.complete()}))}enter(){this._destroyed||(this._animationState=`visible`,this._changeDetectorRef.markForCheck(),this._changeDetectorRef.detectChanges(),this._screenReaderAnnounce(),this._animationsDisabled?qv(()=>{this._ngZone.run(()=>queueMicrotask(()=>this.onAnimationEnd(Fi)))},{injector:this._injector}):(clearTimeout(this._enterFallback),this._enterFallback=setTimeout(()=>{this._elementRef.nativeElement.classList.add(`mat-snack-bar-fallback-visible`),this.onAnimationEnd(Fi)},200)))}exit(){return this._destroyed?Og(void 0):(this._ngZone.run(()=>{this._animationState=`hidden`,this._changeDetectorRef.markForCheck(),this._elementRef.nativeElement.setAttribute(`mat-exit`,``),clearTimeout(this._announceTimeoutId),this._animationsDisabled?qv(()=>{this._ngZone.run(()=>queueMicrotask(()=>this.onAnimationEnd(Bi)))},{injector:this._injector}):(clearTimeout(this._exitFallback),this._exitFallback=setTimeout(()=>this.onAnimationEnd(Bi),200))}),this._onExit)}ngOnDestroy(){this._destroyed=!0,this._clearFromModals(),this._completeExit()}_completeExit(){clearTimeout(this._exitFallback),queueMicrotask(()=>{this._onExit.next(),this._onExit.complete()})}_afterPortalAttached(){let t=this._elementRef.nativeElement,e=this.snackBarConfig.panelClass;e&&(Array.isArray(e)?e.forEach(s=>t.classList.add(s)):t.classList.add(e)),this._exposeToModals();let a=this._label.nativeElement,r=`mdc-snackbar__label`;a.classList.toggle(r,!a.querySelector(`.${r}`))}_exposeToModals(){let t=this._liveElementId,e=this._document.querySelectorAll(`body > .cdk-overlay-container [aria-modal="true"]`);for(let a=0;a<e.length;a++){let r=e[a],s=r.getAttribute(`aria-owns`);this._trackedModals.add(r),s?s.indexOf(t)===-1&&r.setAttribute(`aria-owns`,s+` `+t):r.setAttribute(`aria-owns`,t)}}_clearFromModals(){this._trackedModals.forEach(t=>{let e=t.getAttribute(`aria-owns`);if(e){let a=e.replace(this._liveElementId,``).trim();a.length>0?t.setAttribute(`aria-owns`,a):t.removeAttribute(`aria-owns`)}}),this._trackedModals.clear()}_assertNotAttached(){this._portalOutlet.hasAttached()}_screenReaderAnnounce(){this._announceTimeoutId||this._ngZone.runOutsideAngular(()=>{this._announceTimeoutId=setTimeout(()=>{if(this._destroyed)return;let t=this._elementRef.nativeElement,e=t.querySelector(`[aria-hidden]`),a=t.querySelector(`[aria-live]`);if(e&&a){let r=null;this._platform.isBrowser&&document.activeElement instanceof HTMLElement&&e.contains(document.activeElement)&&(r=document.activeElement),e.removeAttribute(`aria-hidden`),a.appendChild(e),r?.focus(),this._onAnnounce.next(),this._onAnnounce.complete()}},this._announceDelay)})}static ɵfac=function(e){return new(e||i)};static ɵcmp=(function(){let t=[`label`];function e(a,r){}return $E({type:i,selectors:[[`mat-snack-bar-container`]],viewQuery:function(r,s){if(r&1&&kh(Ne,7)(t,7),r&2){let o;sw(o=aw())&&(s._portalOutlet=o.first),sw(o=aw())&&(s._label=o.first)}},hostAttrs:[1,`mdc-snackbar`,`mat-mdc-snack-bar-container`],hostVars:6,hostBindings:function(r,s){r&1&&Ah$1(`animationend`,function(c){return s.onAnimationEnd(c.animationName)})(`animationcancel`,function(c){return s.onAnimationEnd(c.animationName)}),r&2&&Hh(`mat-snack-bar-container-enter`,s._animationState===`visible`)(`mat-snack-bar-container-exit`,s._animationState===`hidden`)(`mat-snack-bar-container-animations-enabled`,!s._animationsDisabled)},features:[lh$1],decls:6,vars:3,consts:[[`label`,``],[1,`mdc-snackbar__surface`,`mat-mdc-snackbar-surface`],[1,`mat-mdc-snack-bar-label`],[`aria-hidden`,`true`],[`cdkPortalOutlet`,``]],template:function(r,s){r&1&&(_i$1(0,`div`,1)(1,`div`,2,0)(3,`div`,3),dh(4,e,0,0,`ng-template`,4),il$1(),_h(5,`div`),il$1()()),r&2&&(dI(5),Th(`aria-live`,s._live)(`role`,s._role)(`id`,s._liveElementId))},dependencies:[Ne],styles:[`@keyframes _mat-snack-bar-enter {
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
`],encapsulation:2,changeDetection:1})})()}return i})();var qs=new A$1(`mat-snack-bar-default-options`,{providedIn:`root`,factory:()=>new le});var ce=(()=>{class i{_live=E(bl$1);_injector=E(te);_breakpointObserver=E($i$2);_parentSnackBar=E(i,{optional:!0,skipSelf:!0});_defaultConfig=E(qs);_animationsDisabled=_t$1();_snackBarRefAtThisLevel=null;simpleSnackBarComponent=Bs;snackBarContainerComponent=Vs;handsetCssClass=`mat-mdc-snack-bar-handset`;get _openedSnackBarRef(){let t=this._parentSnackBar;return t?t._openedSnackBarRef:this._snackBarRefAtThisLevel}set _openedSnackBarRef(t){this._parentSnackBar?this._parentSnackBar._openedSnackBarRef=t:this._snackBarRefAtThisLevel=t}openFromComponent(t,e){return this._attach(t,e)}openFromTemplate(t,e){return this._attach(t,e)}open(t,e=``,a){let r=l(l({},this._defaultConfig),a);return r.data={message:t,action:e},r.announcementMessage===t&&(r.announcementMessage=void 0),this.openFromComponent(this.simpleSnackBarComponent,r)}dismiss(){this._openedSnackBarRef&&this._openedSnackBarRef.dismiss()}ngOnDestroy(){this._snackBarRefAtThisLevel&&this._snackBarRefAtThisLevel.dismiss()}_attachSnackBarContainer(t,e){let a=e&&e.viewContainerRef&&e.viewContainerRef.injector,r=te.create({parent:a||this._injector,providers:[{provide:le,useValue:e}]}),s=new se(this.snackBarContainerComponent,e.viewContainerRef,r),o=t.attach(s);return o.instance.snackBarConfig=e,o.instance}_attach(t,e){let a=l(l(l({},new le),this._defaultConfig),e),r=this._createOverlay(a),s=this._attachSnackBarContainer(r,a),o=new we(s,r);if(t instanceof Sr$1){let c=new At(t,null,{$implicit:a.data,snackBarRef:o});o.instance=s.attachTemplatePortal(c)}else{let c=this._createInjector(a,o),m=new se(t,void 0,c);o.instance=s.attachComponentPortal(m).instance}return this._breakpointObserver.observe(ub.HandsetPortrait).pipe(im(r.detachments())).subscribe(c=>{r.overlayElement.classList.toggle(this.handsetCssClass,c.matches)}),a.announcementMessage&&s._onAnnounce.subscribe(()=>{this._live.announce(a.announcementMessage,a.politeness)}),this._animateSnackBar(o,a),this._openedSnackBarRef=o,this._openedSnackBarRef}_animateSnackBar(t,e){t.afterDismissed().subscribe(()=>{this._openedSnackBarRef==t&&(this._openedSnackBarRef=null),e.announcementMessage&&this._live.clear()}),e.duration&&e.duration>0&&t.afterOpened().subscribe(()=>t._dismissAfter(e.duration)),this._openedSnackBarRef?(this._openedSnackBarRef.afterDismissed().subscribe(()=>{t.containerInstance.enter()}),this._openedSnackBarRef.dismiss()):t.containerInstance.enter()}_createOverlay(t){let e=new Wt;e.direction=t.direction;let a=ue$1(this._injector),r=t.direction===`rtl`,s=t.horizontalPosition===`left`||t.horizontalPosition===`start`&&!r||t.horizontalPosition===`end`&&r,o=!s&&t.horizontalPosition!==`center`;return s?a.left(`0`):o?a.right(`0`):a.centerHorizontally(),t.verticalPosition===`top`?a.top(`0`):a.bottom(`0`),e.positionStrategy=a,e.disableAnimations=this._animationsDisabled,Te$1(this._injector,e)}_createInjector(t,e){let a=t&&t.viewContainerRef&&t.viewContainerRef.injector;return te.create({parent:a||this._injector,providers:[{provide:we,useValue:e},{provide:nr,useValue:t.data}]})}static ɵfac=function(e){return new(e||i)};static ɵprov=kr$1({token:i,factory:i.ɵfac})}return i})();var Vi=`Service workers are disabled or not supported by this browser`;var me=class{serviceWorker;worker;registration;events;constructor(n,t){if(this.serviceWorker=n,!n)this.worker=this.events=this.registration=new _(e=>e.error(new M(5601,!1)));else{let e=null,a=new J;this.worker=new _(m=>(e!==null&&m.next(e),a.subscribe(_=>m.next(_))));let r=()=>{let{controller:m}=n;m!==null&&(e=m,a.next(e))};n.addEventListener(`controllerchange`,r),r(),this.registration=this.worker.pipe(om(()=>n.getRegistration().then(m=>{if(!m)throw new M(5601,!1);return m})));let s=new J;this.events=s.asObservable();let o=m=>{let{data:_}=m;_?.type&&s.next(_)};n.addEventListener(`message`,o),t?.get(Hr$1,null,{optional:!0})?.onDestroy(()=>{n.removeEventListener(`controllerchange`,r),n.removeEventListener(`message`,o)})}}postMessage(n,t){return new Promise(e=>{this.worker.pipe(un(1)).subscribe(a=>{a.postMessage(l({action:n},t)),e()})})}postMessageWithOperation(n,t,e){let a=this.waitForOperationCompleted(e),r=this.postMessage(n,t);return Promise.all([r,a]).then(([,s])=>s)}generateNonce(){return Math.round(Math.random()*1e7)}eventsOfType(n){let t;return typeof n==`string`?t=e=>e.type===n:t=e=>n.includes(e.type),this.events.pipe(ln$1(t))}nextEventOfType(n){return this.eventsOfType(n).pipe(un(1))}waitForOperationCompleted(n){return new Promise((t,e)=>{this.eventsOfType(`OPERATION_COMPLETED`).pipe(ln$1(a=>a.nonce===n),un(1),_e$1(a=>{if(a.result!==void 0)return a.result;throw new Error(a.error)})).subscribe({next:t,error:e})})}get isEnabled(){return!!this.serviceWorker}};var js=(()=>{class i{sw;messages;notificationClicks;notificationCloses;pushSubscriptionChanges;subscription;get isEnabled(){return this.sw.isEnabled}pushManager=null;subscriptionChanges=new J;constructor(t){if(this.sw=t,!t.isEnabled){this.messages=Qg,this.notificationClicks=Qg,this.notificationCloses=Qg,this.pushSubscriptionChanges=Qg,this.subscription=Qg;return}this.messages=this.sw.eventsOfType(`PUSH`).pipe(_e$1(a=>a.data)),this.notificationClicks=this.sw.eventsOfType(`NOTIFICATION_CLICK`).pipe(_e$1(a=>a.data)),this.notificationCloses=this.sw.eventsOfType(`NOTIFICATION_CLOSE`).pipe(_e$1(a=>a.data)),this.pushSubscriptionChanges=this.sw.eventsOfType(`PUSH_SUBSCRIPTION_CHANGE`).pipe(_e$1(a=>a.data)),this.pushManager=this.sw.registration.pipe(_e$1(a=>a.pushManager));let e=this.pushManager.pipe(om(a=>a.getSubscription()));this.subscription=new _(a=>{let r=e.subscribe(a),s=this.subscriptionChanges.subscribe(a);return()=>{r.unsubscribe(),s.unsubscribe()}})}requestSubscription(t){if(!this.sw.isEnabled||this.pushManager===null)return Promise.reject(new Error(Vi));let e={userVisibleOnly:!0},a=this.decodeBase64(t.serverPublicKey.replace(/_/g,`/`).replace(/-/g,`+`)),r=new Uint8Array(new ArrayBuffer(a.length));for(let s=0;s<a.length;s++)r[s]=a.charCodeAt(s);return e.applicationServerKey=r,new Promise((s,o)=>{this.pushManager.pipe(om(c=>c.subscribe(e)),un(1)).subscribe({next:c=>{this.subscriptionChanges.next(c),s(c)},error:o})})}unsubscribe(){if(!this.sw.isEnabled)return Promise.reject(new Error(Vi));let t=e=>{if(e===null)throw new M(5602,!1);return e.unsubscribe().then(a=>{if(!a)throw new M(5603,!1);this.subscriptionChanges.next(null)})};return new Promise((e,a)=>{this.subscription.pipe(un(1),om(t)).subscribe({next:e,error:a})})}decodeBase64(t){return atob(t)}static ɵfac=function(e){return new(e||i)(Se$1(me))};static ɵprov=ne({token:i,factory:i.ɵfac})}return i})();var qi=(()=>{class i{sw;versionUpdates;unrecoverable;get isEnabled(){return this.sw.isEnabled}ongoingCheckForUpdate=null;constructor(t){if(this.sw=t,!t.isEnabled){this.versionUpdates=Qg,this.unrecoverable=Qg;return}this.versionUpdates=this.sw.eventsOfType([`VERSION_DETECTED`,`VERSION_INSTALLATION_FAILED`,`VERSION_READY`,`NO_NEW_VERSION_DETECTED`]),this.unrecoverable=this.sw.eventsOfType(`UNRECOVERABLE_STATE`)}checkForUpdate(){if(!this.sw.isEnabled)return Promise.reject(new Error(Vi));if(this.ongoingCheckForUpdate)return this.ongoingCheckForUpdate;let t=this.sw.generateNonce();return this.ongoingCheckForUpdate=this.sw.postMessageWithOperation(`CHECK_FOR_UPDATES`,{nonce:t},t).finally(()=>{this.ongoingCheckForUpdate=null}),this.ongoingCheckForUpdate}activateUpdate(){if(!this.sw.isEnabled)return Promise.reject(new M(5601,!1));let t=this.sw.generateNonce();return this.sw.postMessageWithOperation(`ACTIVATE_UPDATE`,{nonce:t},t)}static ɵfac=function(e){return new(e||i)(Se$1(me))};static ɵprov=ne({token:i,factory:i.ɵfac})}return i})();var rr=new A$1(``);function Hs(){let i=E(ke);if(!(`serviceWorker`in navigator&&i.enabled!==!1))return;let n=E(rr),t=E(Ie),e=E(Hr$1);t.runOutsideAngular(()=>{let a=navigator.serviceWorker,r=()=>a.controller?.postMessage({action:`INITIALIZE`});a.addEventListener(`controllerchange`,r),e.onDestroy(()=>{a.removeEventListener(`controllerchange`,r)})}),t.runOutsideAngular(()=>{let a,{registrationStrategy:r}=i;if(typeof r==`function`)a=new Promise(s=>r().subscribe(()=>s()));else{let[s,...o]=(r||`registerWhenStable:30000`).split(`:`);switch(s){case`registerImmediately`:a=Promise.resolve();break;case`registerWithDelay`:a=ar(+o[0]||0);break;case`registerWhenStable`:a=Promise.race([e.whenStable(),ar(+o[0])]);break;default:throw new M(5600,!1)}}a.then(()=>{e.destroyed||navigator.serviceWorker.register(n,{scope:i.scope,updateViaCache:i.updateViaCache,type:i.type}).catch(s=>console.error(cr$1(5604,!1)))})})}function ar(i){return new Promise(n=>setTimeout(n,i))}function Ws(){let i=E(ke),n=E(te);return new me(i.enabled!==!1?navigator.serviceWorker:void 0,n)}var ke=class{enabled;updateViaCache;type;scope;registrationStrategy};function sr(i,n={}){return kt([js,qi,{provide:rr,useValue:i},{provide:ke,useValue:n},{provide:me,useFactory:Ws},YE(Hs)])}function Wi(i){let n=i.cloneNode(!0),t=n.querySelectorAll(`[id]`),e=i.nodeName.toLowerCase();n.removeAttribute(`id`);for(let a=0;a<t.length;a++)t[a].removeAttribute(`id`);return e===`canvas`?cr(i,n):(e===`input`||e===`select`||e===`textarea`)&&lr(i,n),or(`canvas`,i,n,cr),or(`input, textarea, select`,i,n,lr),n}function or(i,n,t,e){let a=n.querySelectorAll(i);if(a.length){let r=t.querySelectorAll(i);for(let s=0;s<a.length;s++)e(a[s],r[s])}}var Zs=0;function lr(i,n){n.type!==`file`&&(n.value=i.value),n.type===`radio`&&n.name&&(n.name=`mat-clone-${n.name}-${Zs++}`)}function cr(i,n){let t=n.getContext(`2d`);if(t)try{t.drawImage(i,0,0)}catch{}}function Yi(i){let n=i.getBoundingClientRect();return{top:n.top,right:n.right,bottom:n.bottom,left:n.left,width:n.width,height:n.height,x:n.x,y:n.y}}function Zi(i,n,t){let{top:e,bottom:a,left:r,right:s}=i;return t>=e&&t<=a&&n>=r&&n<=s}function Us(i,n){let t=n.left<i.left,e=n.left+n.width>i.right,a=n.top<i.top,r=n.top+n.height>i.bottom;return t||e||a||r}function Ce(i,n,t){i.top+=n,i.bottom=i.top+i.height,i.left+=t,i.right=i.left+i.width}function mr(i,n,t,e){let{top:a,right:r,bottom:s,left:o,width:c,height:m}=i,_=c*n,tt=m*n;return e>a-tt&&e<s+tt&&t>o-_&&t<r+_}var ii=class{_document;positions=/* @__PURE__ */ new Map;constructor(n){this._document=n}clear(){this.positions.clear()}cache(n){this.clear(),this.positions.set(this._document,{scrollPosition:this.getViewportScrollPosition()}),n.forEach(t=>{this.positions.set(t,{scrollPosition:{top:t.scrollTop,left:t.scrollLeft},clientRect:Yi(t)})})}handleScroll(n){let t=j(n),e=this.positions.get(t);if(!e)return null;let a=e.scrollPosition,r,s;if(t===this._document){let m=this.getViewportScrollPosition();r=m.top,s=m.left}else r=t.scrollTop,s=t.scrollLeft;let o=a.top-r,c=a.left-s;return this.positions.forEach((m,_)=>{m.clientRect&&t!==_&&t.contains(_)&&Ce(m.clientRect,o,c)}),a.top=r,a.left=s,{top:o,left:c}}getViewportScrollPosition(){return{top:window.scrollY,left:window.scrollX}}};function kr(i,n){let t=i.rootNodes;if(t.length===1&&t[0].nodeType===n.ELEMENT_NODE)return t[0];let e=n.createElement(`div`);return t.forEach(a=>e.appendChild(a)),e}function Xi(i,n,t){for(let e in n)if(Object.hasOwn(n,e)){let a=n[e];a?i.setProperty(e,a,t?.has(e)?`important`:``):i.removeProperty(e)}return i}function de(i,n){let t=n?``:`none`;Xi(i.style,{"touch-action":n?``:`none`,"-webkit-user-drag":n?``:`none`,"-webkit-tap-highlight-color":n?``:`transparent`,"user-select":t,"-ms-user-select":t,"-webkit-user-select":t,"-moz-user-select":t})}function dr(i,n,t){Xi(i.style,{position:n?``:`fixed`,top:n?``:`0`,opacity:n?``:`0`,left:n?``:`-999em`},t)}function ni(i,n){return n&&n!=`none`?i+` `+n:i}function hr(i,n){i.style.width=`${n.width}px`,i.style.height=`${n.height}px`,i.style.transform=De(n.left,n.top)}function De(i,n){return`translate3d(${Math.round(i)}px, ${Math.round(n)}px, 0)`}var ye={capture:!0};var ji={passive:!1,capture:!0};var Gs=(()=>{class i{static ɵfac=function(e){return new(e||i)};static ɵcmp=$E({type:i,selectors:[[`ng-component`]],hostAttrs:[`cdk-drag-resets-container`,``],decls:0,vars:0,template:function(e,a){},styles:[`@layer cdk-resets {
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
`],encapsulation:2})}return i})();var Ji=(()=>{class i{_ngZone=E(Ie);_document=E(Dr$1);_styleLoader=E(X);_renderer=E(xr$1).createRenderer(null,null);_cleanupDocumentTouchmove;_scroll=new J;_dropInstances=/* @__PURE__ */ new Set;_dragInstances=/* @__PURE__ */ new Set;_activeDragInstances=Zo([]);_globalListeners;_draggingPredicate=t=>t.isDragging();_domNodesToDirectives=null;pointerMove=new J;pointerUp=new J;registerDropContainer(t){this._dropInstances.has(t)||this._dropInstances.add(t)}registerDragItem(t){this._dragInstances.add(t),this._dragInstances.size===1&&this._ngZone.runOutsideAngular(()=>{this._cleanupDocumentTouchmove?.(),this._cleanupDocumentTouchmove=this._renderer.listen(this._document,`touchmove`,this._persistentTouchmoveListener,ji)})}removeDropContainer(t){this._dropInstances.delete(t)}removeDragItem(t){this._dragInstances.delete(t),this.stopDragging(t),this._dragInstances.size===0&&this._cleanupDocumentTouchmove?.()}startDragging(t,e){if(!(this._activeDragInstances().indexOf(t)>-1)&&(this._styleLoader.load(Gs),this._activeDragInstances.update(a=>[...a,t]),this._activeDragInstances().length===1)){let a=e.type.startsWith(`touch`),r=o=>this.pointerUp.next(o),s=[[`scroll`,o=>this._scroll.next(o),ye],[`selectstart`,this._preventDefaultWhileDragging,ji]];a?s.push([`touchend`,r,ye],[`touchcancel`,r,ye]):s.push([`mouseup`,r,ye]),a||s.push([`mousemove`,o=>this.pointerMove.next(o),ji]),this._ngZone.runOutsideAngular(()=>{this._globalListeners=s.map(([o,c,m])=>this._renderer.listen(this._document,o,c,m))})}}stopDragging(t){this._activeDragInstances.update(e=>{let a=e.indexOf(t);return a>-1?(e.splice(a,1),[...e]):e}),this._activeDragInstances().length===0&&this._clearGlobalListeners()}isDragging(t){return this._activeDragInstances().indexOf(t)>-1}scrolled(t){let e=[this._scroll];return t&&t!==this._document&&e.push(new _(a=>this._ngZone.runOutsideAngular(()=>{let r=this._renderer.listen(t,`scroll`,s=>{this._activeDragInstances().length&&a.next(s)},ye);return()=>{r()}}))),zg(...e)}registerDirectiveNode(t,e){this._domNodesToDirectives??=/* @__PURE__ */ new WeakMap,this._domNodesToDirectives.set(t,e)}removeDirectiveNode(t){this._domNodesToDirectives?.delete(t)}getDragDirectiveForNode(t){return this._domNodesToDirectives?.get(t)||null}ngOnDestroy(){this._dragInstances.forEach(t=>this.removeDragItem(t)),this._dropInstances.forEach(t=>this.removeDropContainer(t)),this._domNodesToDirectives=null,this._clearGlobalListeners(),this.pointerMove.complete(),this.pointerUp.complete()}_preventDefaultWhileDragging=t=>{this._activeDragInstances().length>0&&t.preventDefault()};_persistentTouchmoveListener=t=>{this._activeDragInstances().length>0&&(this._activeDragInstances().some(this._draggingPredicate)&&t.preventDefault(),this.pointerMove.next(t))};_clearGlobalListeners(){this._globalListeners?.forEach(t=>t()),this._globalListeners=void 0}static ɵfac=function(e){return new(e||i)};static ɵprov=kr$1({token:i,factory:i.ɵfac})}return i})();function pr(i){let n=i.toLowerCase().indexOf(`ms`)>-1?1:1e3;return parseFloat(i)*n}function $s(i){let n=getComputedStyle(i),t=Hi(n,`transition-property`),e=t.find(o=>o===`transform`||o===`all`);if(!e)return 0;let a=t.indexOf(e),r=Hi(n,`transition-duration`),s=Hi(n,`transition-delay`);return pr(r[a])+pr(s[a])}function Hi(i,n){return i.getPropertyValue(n).split(`,`).map(e=>e.trim())}var Qs=/* @__PURE__ */ new Set([`position`]);var Ui=class{_document;_rootElement;_direction;_initialDomRect;_previewTemplate;_previewClass;_pickupPositionOnPage;_initialTransform;_zIndex;_renderer;_previewEmbeddedView=null;_preview;get element(){return this._preview}constructor(n,t,e,a,r,s,o,c,m,_){this._document=n,this._rootElement=t,this._direction=e,this._initialDomRect=a,this._previewTemplate=r,this._previewClass=s,this._pickupPositionOnPage=o,this._initialTransform=c,this._zIndex=m,this._renderer=_}attach(n){this._preview=this._createPreview(),n.appendChild(this._preview),gr(this._preview)&&this._preview.showPopover()}destroy(){this._preview.remove(),this._previewEmbeddedView?.destroy(),this._preview=this._previewEmbeddedView=null}setTransform(n){this._preview.style.transform=n}getBoundingClientRect(){return this._preview.getBoundingClientRect()}addClass(n){this._preview.classList.add(n)}getTransitionDuration(){return $s(this._preview)}addEventListener(n,t){return this._renderer.listen(this._preview,n,t)}_createPreview(){let n=this._previewTemplate,t=this._previewClass,e=n?n.template:null,a;if(e&&n){let r=n.matchSize?this._initialDomRect:null,s=n.viewContainer.createEmbeddedView(e,n.context);s.detectChanges(),a=kr(s,this._document),this._previewEmbeddedView=s,n.matchSize?hr(a,r):a.style.transform=De(this._pickupPositionOnPage.x,this._pickupPositionOnPage.y)}else a=Wi(this._rootElement),hr(a,this._initialDomRect),this._initialTransform&&(a.style.transform=this._initialTransform);return Xi(a.style,{"pointer-events":`none`,margin:gr(a)?`0 auto 0 0`:`0`,position:`fixed`,top:`0`,left:`0`,"z-index":this._zIndex+``},Qs),de(a,!1),a.classList.add(`cdk-drag-preview`),a.setAttribute(`popover`,`manual`),a.setAttribute(`dir`,this._direction),t&&(Array.isArray(t)?t.forEach(r=>a.classList.add(r)):a.classList.add(t)),a}};function gr(i){return`showPopover`in i}var Ks={passive:!0};var _r={passive:!1};var Ys={passive:!1,capture:!0};var Xs=800;var ur=`cdk-drag-placeholder`;var fr=/* @__PURE__ */ new Set([`position`]);function yr(i,n,t={dragStartThreshold:5,pointerDirectionChangeThreshold:5}){let e=i.get(Xa,null,{optional:!0})||i.get(xr$1).createRenderer(null,null);return new Gi(n,t,i.get(Dr$1),i.get(Ie),i.get(Ht),i.get(Ji),e)}var Gi=class{_config;_document;_ngZone;_viewportRuler;_dragDropRegistry;_renderer;_rootElementCleanups;_cleanupShadowRootSelectStart;_preview=null;_previewContainer;_placeholderRef=null;_placeholder;_pickupPositionInElement;_pickupPositionOnPage;_marker;_anchor=null;_passiveTransform={x:0,y:0};_activeTransform={x:0,y:0};_initialTransform;_hasStartedDragging=Zo(!1);_hasMoved=!1;_initialContainer;_initialIndex;_parentPositions;_moveEvents=new J;_pointerDirectionDelta;_pointerPositionAtLastDirectionChange;_lastKnownPointerPosition;_rootElement;_ownerSVGElement=null;_rootElementTapHighlight;_pointerMoveSubscription=j$1.EMPTY;_pointerUpSubscription=j$1.EMPTY;_scrollSubscription=j$1.EMPTY;_resizeSubscription=j$1.EMPTY;_lastTouchEventTime;_dragStartTime;_boundaryElement=null;_nativeInteractionsEnabled=!0;_initialDomRect;_previewRect;_boundaryRect;_previewTemplate;_placeholderTemplate;_handles=[];_disabledHandles=/* @__PURE__ */ new Set;_dropContainer;_direction=`ltr`;_parentDragRef=null;_cachedShadowRoot;lockAxis=null;dragStartDelay=0;previewClass;scale=1;get disabled(){return this._disabled||!!(this._dropContainer&&this._dropContainer.disabled)}set disabled(n){n!==this._disabled&&(this._disabled=n,this._toggleNativeDragInteractions(),this._handles.forEach(t=>de(t,n)))}_disabled=!1;beforeStarted=new J;started=new J;released=new J;ended=new J;entered=new J;exited=new J;dropped=new J;moved=this._moveEvents;data;constrainPosition;constructor(n,t,e,a,r,s,o){this._config=t,this._document=e,this._ngZone=a,this._viewportRuler=r,this._dragDropRegistry=s,this._renderer=o,this.withRootElement(n).withParent(t.parentDragRef||null),this._parentPositions=new ii(e),s.registerDragItem(this)}getPlaceholderElement(){return this._placeholder}getRootElement(){return this._rootElement}getVisibleElement(){return this.isDragging()?this.getPlaceholderElement():this.getRootElement()}withHandles(n){this._handles=n.map(e=>Z(e)),this._handles.forEach(e=>de(e,this.disabled)),this._toggleNativeDragInteractions();let t=/* @__PURE__ */ new Set;return this._disabledHandles.forEach(e=>{this._handles.indexOf(e)>-1&&t.add(e)}),this._disabledHandles=t,this}withPreviewTemplate(n){return this._previewTemplate=n,this}withPlaceholderTemplate(n){return this._placeholderTemplate=n,this}withRootElement(n){let t=Z(n);if(t!==this._rootElement){this._removeRootElementListeners();let e=this._renderer;this._rootElementCleanups=this._ngZone.runOutsideAngular(()=>[e.listen(t,`mousedown`,this._pointerDown,_r),e.listen(t,`touchstart`,this._pointerDown,Ks),e.listen(t,`dragstart`,this._nativeDragStart,_r)]),this._initialTransform=void 0,this._rootElement=t}return typeof SVGElement<`u`&&this._rootElement instanceof SVGElement&&(this._ownerSVGElement=this._rootElement.ownerSVGElement),this}withBoundaryElement(n){return this._boundaryElement=n?Z(n):null,this._resizeSubscription.unsubscribe(),n&&(this._resizeSubscription=this._viewportRuler.change(10).subscribe(()=>this._containInsideBoundaryOnResize())),this}withParent(n){return this._parentDragRef=n,this}dispose(){this._removeRootElementListeners(),this.isDragging()&&this._rootElement?.remove(),this._marker?.remove(),this._destroyPreview(),this._destroyPlaceholder(),this._dragDropRegistry.removeDragItem(this),this._removeListeners(),this.beforeStarted.complete(),this.started.complete(),this.released.complete(),this.ended.complete(),this.entered.complete(),this.exited.complete(),this.dropped.complete(),this._moveEvents.complete(),this._handles=[],this._disabledHandles.clear(),this._dropContainer=void 0,this._resizeSubscription.unsubscribe(),this._parentPositions.clear(),this._boundaryElement=this._rootElement=this._ownerSVGElement=this._placeholderTemplate=this._previewTemplate=this._marker=this._parentDragRef=null}isDragging(){return this._hasStartedDragging()&&this._dragDropRegistry.isDragging(this)}reset(){this._rootElement.style.transform=this._initialTransform||``,this._activeTransform={x:0,y:0},this._passiveTransform={x:0,y:0}}resetToBoundary(){if(this._boundaryElement&&this._rootElement&&Us(this._boundaryElement.getBoundingClientRect(),this._rootElement.getBoundingClientRect())){let n=this._boundaryElement.getBoundingClientRect(),t=this._rootElement.getBoundingClientRect(),e=0,a=0;t.left<n.left?e=n.left-t.left:t.right>n.right&&(e=n.right-t.right),t.top<n.top?a=n.top-t.top:t.bottom>n.bottom&&(a=n.bottom-t.bottom);let r=this._activeTransform.x,s=this._activeTransform.y,o=r+e,c=s+a;this._rootElement.style.transform=De(o,c),this._activeTransform={x:o,y:c},this._passiveTransform={x:o,y:c}}}disableHandle(n){!this._disabledHandles.has(n)&&this._handles.indexOf(n)>-1&&(this._disabledHandles.add(n),de(n,!0))}enableHandle(n){this._disabledHandles.has(n)&&(this._disabledHandles.delete(n),de(n,this.disabled))}withDirection(n){return this._direction=n,this}_withDropContainer(n){this._dropContainer=n}getFreeDragPosition(){let n=this.isDragging()?this._activeTransform:this._passiveTransform;return{x:n.x,y:n.y}}setFreeDragPosition(n){return this._activeTransform={x:0,y:0},this._passiveTransform.x=n.x,this._passiveTransform.y=n.y,this._dropContainer||this._applyRootElementTransform(n.x,n.y),this}withPreviewContainer(n){return this._previewContainer=n,this}_sortFromLastPointerPosition(){let n=this._lastKnownPointerPosition;n&&this._dropContainer&&this._updateActiveDropContainer(this._getConstrainedPointerPosition(n),n)}_removeListeners(){this._pointerMoveSubscription.unsubscribe(),this._pointerUpSubscription.unsubscribe(),this._scrollSubscription.unsubscribe(),this._cleanupShadowRootSelectStart?.(),this._cleanupShadowRootSelectStart=void 0}_destroyPreview(){this._preview?.destroy(),this._preview=null}_destroyPlaceholder(){this._anchor?.remove(),this._placeholder?.remove(),this._placeholderRef?.destroy(),this._placeholder=this._anchor=this._placeholderRef=null}_pointerDown=n=>{if(this.beforeStarted.next(),this._handles.length){let t=this._getTargetHandle(n);t&&!this._disabledHandles.has(t)&&!this.disabled&&this._initializeDragSequence(t,n)}else this.disabled||this._initializeDragSequence(this._rootElement,n)};_pointerMove=n=>{let t=this._getPointerPositionOnPage(n);if(!this._hasStartedDragging()){if(Math.abs(t.x-this._pickupPositionOnPage.x)+Math.abs(t.y-this._pickupPositionOnPage.y)>=this._config.dragStartThreshold){let o=Date.now()>=this._dragStartTime+this._getDragStartDelay(n),c=this._dropContainer;if(!o){this._endDragSequence(n);return}(!c||!c.isDragging()&&!c.isReceiving())&&(n.cancelable&&n.preventDefault(),this._hasStartedDragging.set(!0),this._ngZone.run(()=>this._startDragSequence(n)))}return}n.cancelable&&n.preventDefault();let e=this._getConstrainedPointerPosition(t);if(this._hasMoved=!0,this._lastKnownPointerPosition=t,this._updatePointerDirectionDelta(e),this._dropContainer)this._updateActiveDropContainer(e,t);else{let a=this.constrainPosition?this._initialDomRect:this._pickupPositionOnPage,r=this._activeTransform;r.x=e.x-a.x+this._passiveTransform.x,r.y=e.y-a.y+this._passiveTransform.y,this._applyRootElementTransform(r.x,r.y)}this._moveEvents.observers.length&&this._ngZone.run(()=>{this._moveEvents.next({source:this,pointerPosition:e,event:n,distance:this._getDragDistance(e),delta:this._pointerDirectionDelta})})};_pointerUp=n=>{this._endDragSequence(n)};_endDragSequence(n){if(this._dragDropRegistry.isDragging(this)&&(this._removeListeners(),this._dragDropRegistry.stopDragging(this),this._toggleNativeDragInteractions(),this._handles&&(this._rootElement.style.webkitTapHighlightColor=this._rootElementTapHighlight),!!this._hasStartedDragging()))if(this.released.next({source:this,event:n}),this._dropContainer)this._dropContainer._stopScrolling(),this._animatePreviewToPlaceholder().then(()=>{this._cleanupDragArtifacts(n),this._cleanupCachedDimensions(),this._dragDropRegistry.stopDragging(this)});else{this._passiveTransform.x=this._activeTransform.x;let t=this._getPointerPositionOnPage(n);this._passiveTransform.y=this._activeTransform.y,this._ngZone.run(()=>{this.ended.next({source:this,distance:this._getDragDistance(t),dropPoint:t,event:n})}),this._cleanupCachedDimensions(),this._dragDropRegistry.stopDragging(this)}}_startDragSequence(n){Se(n)&&(this._lastTouchEventTime=Date.now()),this._toggleNativeDragInteractions();let t=this._getShadowRoot(),e=this._dropContainer;if(t&&this._ngZone.runOutsideAngular(()=>{this._cleanupShadowRootSelectStart=this._renderer.listen(t,`selectstart`,Js,Ys)}),e){let a=this._rootElement,r=a.parentNode,s=this._placeholder=this._createPlaceholderElement(),o=this._marker=this._marker||this._document.createComment(``);r.insertBefore(o,a),this._initialTransform=a.style.transform||``,this._preview=new Ui(this._document,this._rootElement,this._direction,this._initialDomRect,this._previewTemplate||null,this.previewClass||null,this._pickupPositionOnPage,this._initialTransform,this._config.zIndex||1e3,this._renderer),this._preview.attach(this._getPreviewInsertionPoint(r,t)),dr(a,!1,fr),this._document.body.appendChild(r.replaceChild(s,a)),this.started.next({source:this,event:n}),e.start(),this._initialContainer=e,this._initialIndex=e.getItemIndex(this)}else this.started.next({source:this,event:n}),this._initialContainer=this._initialIndex=void 0;this._parentPositions.cache(e?e.getScrollableParents():[])}_initializeDragSequence(n,t){this._parentDragRef&&t.stopPropagation();let e=this.isDragging(),a=Se(t),r=!a&&t.button!==0,s=this._rootElement,o=j(t),c=!a&&this._lastTouchEventTime&&this._lastTouchEventTime+Xs>Date.now(),m=a?Pe(t):Re(t);if(o&&o.draggable&&t.type===`mousedown`&&t.preventDefault(),e||r||c||m)return;if(this._handles.length){let kt=s.style;this._rootElementTapHighlight=kt.webkitTapHighlightColor||``,kt.webkitTapHighlightColor=`transparent`}this._hasMoved=!1,this._hasStartedDragging.set(this._hasMoved),this._removeListeners(),this._initialDomRect=this._rootElement.getBoundingClientRect(),this._pointerMoveSubscription=this._dragDropRegistry.pointerMove.subscribe(this._pointerMove),this._pointerUpSubscription=this._dragDropRegistry.pointerUp.subscribe(this._pointerUp),this._scrollSubscription=this._dragDropRegistry.scrolled(this._getShadowRoot()).subscribe(kt=>this._updateOnScroll(kt)),this._boundaryElement&&(this._boundaryRect=Yi(this._boundaryElement));let _=this._previewTemplate;this._pickupPositionInElement=_&&_.template&&!_.matchSize?{x:0,y:0}:this._getPointerPositionInElement(this._initialDomRect,n,t);let tt=this._pickupPositionOnPage=this._lastKnownPointerPosition=this._getPointerPositionOnPage(t);this._pointerDirectionDelta={x:0,y:0},this._pointerPositionAtLastDirectionChange={x:tt.x,y:tt.y},this._dragStartTime=Date.now(),this._dragDropRegistry.startDragging(this,t)}_cleanupDragArtifacts(n){dr(this._rootElement,!0,fr),this._marker.parentNode.replaceChild(this._rootElement,this._marker),this._destroyPreview(),this._destroyPlaceholder(),this._initialDomRect=this._boundaryRect=this._previewRect=this._initialTransform=void 0,this._ngZone.run(()=>{let t=this._dropContainer,e=t.getItemIndex(this),a=this._getPointerPositionOnPage(n),r=this._getDragDistance(a),s=t._isOverContainer(a.x,a.y);this.ended.next({source:this,distance:r,dropPoint:a,event:n}),this.dropped.next({item:this,currentIndex:e,previousIndex:this._initialIndex,container:t,previousContainer:this._initialContainer,isPointerOverContainer:s,distance:r,dropPoint:a,event:n}),t.drop(this,e,this._initialIndex,this._initialContainer,s,r,a,n),this._dropContainer=this._initialContainer})}_updateActiveDropContainer({x:n,y:t},{x:e,y:a}){let r=this._initialContainer._getSiblingContainerFromPosition(this,n,t);!r&&this._dropContainer!==this._initialContainer&&this._initialContainer._isOverContainer(n,t)&&(r=this._initialContainer),r&&r!==this._dropContainer&&this._ngZone.run(()=>{let s=this._dropContainer.getItemIndex(this),o=this._dropContainer.getItemAtIndex(s+1)?.getVisibleElement()||null;this.exited.next({item:this,container:this._dropContainer}),this._dropContainer.exit(this),this._conditionallyInsertAnchor(r,this._dropContainer,o),this._dropContainer=r,this._dropContainer.enter(this,n,t,r===this._initialContainer&&r.sortingDisabled?this._initialIndex:void 0),this.entered.next({item:this,container:r,currentIndex:r.getItemIndex(this)})}),this.isDragging()&&(this._dropContainer._startScrollingIfNecessary(e,a),this._dropContainer._sortItem(this,n,t,this._pointerDirectionDelta),this.constrainPosition?this._applyPreviewTransform(n,t):this._applyPreviewTransform(n-this._pickupPositionInElement.x,t-this._pickupPositionInElement.y))}_animatePreviewToPlaceholder(){if(!this._hasMoved)return Promise.resolve();let n=this._placeholder.getBoundingClientRect();this._preview.addClass(`cdk-drag-animating`),this._applyPreviewTransform(n.left,n.top);let t=this._preview.getTransitionDuration();return t===0?Promise.resolve():this._ngZone.runOutsideAngular(()=>new Promise(e=>{let a=o=>{(!o||this._preview&&j(o)===this._preview.element&&o.propertyName===`transform`)&&(s(),e(),clearTimeout(r))},r=setTimeout(a,t*1.5),s=this._preview.addEventListener(`transitionend`,a)}))}_createPlaceholderElement(){let n=this._placeholderTemplate,t=n?n.template:null,e;return t?(this._placeholderRef=n.viewContainer.createEmbeddedView(t,n.context),this._placeholderRef.detectChanges(),e=kr(this._placeholderRef,this._document)):e=Wi(this._rootElement),e.style.pointerEvents=`none`,e.classList.add(ur),e}_getPointerPositionInElement(n,t,e){let a=t===this._rootElement?null:t,r=a?a.getBoundingClientRect():n,s=Se(e)?e.targetTouches[0]:e,o=this._getViewportScrollPosition(),c=s.pageX-r.left-o.left,m=s.pageY-r.top-o.top;return{x:r.left-n.left+c,y:r.top-n.top+m}}_getPointerPositionOnPage(n){let t=this._getViewportScrollPosition(),e=Se(n)?n.targetTouches[0]||n.changedTouches[0]||{pageX:0,pageY:0}:n,a=e.pageX-t.left,r=e.pageY-t.top;if(this._ownerSVGElement){let s=this._ownerSVGElement.getScreenCTM();if(s){let o=this._ownerSVGElement.createSVGPoint();return o.x=a,o.y=r,o.matrixTransform(s.inverse())}}return{x:a,y:r}}_getConstrainedPointerPosition(n){let t=this._dropContainer?this._dropContainer.lockAxis:null,{x:e,y:a}=this.constrainPosition?this.constrainPosition(n,this,this._initialDomRect,this._pickupPositionInElement):n;if(this.lockAxis===`x`||t===`x`?a=this._pickupPositionOnPage.y-(this.constrainPosition?this._pickupPositionInElement.y:0):(this.lockAxis===`y`||t===`y`)&&(e=this._pickupPositionOnPage.x-(this.constrainPosition?this._pickupPositionInElement.x:0)),this._boundaryRect){let{x:r,y:s}=this.constrainPosition?{x:0,y:0}:this._pickupPositionInElement,o=this._boundaryRect,{width:c,height:m}=this._getPreviewRect(),_=o.top+s,tt=o.bottom-(m-s),kt=o.left+r,ui=o.right-(c-r);e=br(e,kt,ui),a=br(a,_,tt)}return{x:e,y:a}}_updatePointerDirectionDelta(n){let{x:t,y:e}=n,a=this._pointerDirectionDelta,r=this._pointerPositionAtLastDirectionChange,s=Math.abs(t-r.x),o=Math.abs(e-r.y);return s>this._config.pointerDirectionChangeThreshold&&(a.x=t>r.x?1:-1,r.x=t),o>this._config.pointerDirectionChangeThreshold&&(a.y=e>r.y?1:-1,r.y=e),a}_toggleNativeDragInteractions(){if(!this._rootElement||!this._handles)return;let n=this._handles.length>0||!this.isDragging();n!==this._nativeInteractionsEnabled&&(this._nativeInteractionsEnabled=n,de(this._rootElement,n))}_removeRootElementListeners(){this._rootElementCleanups?.forEach(n=>n()),this._rootElementCleanups=void 0}_applyRootElementTransform(n,t){let e=1/this.scale,a=De(n*e,t*e),r=this._rootElement.style;this._initialTransform??=r.transform&&r.transform!=`none`?r.transform:``,r.transform=ni(a,this._initialTransform)}_applyPreviewTransform(n,t){let e=this._previewTemplate?.template?void 0:this._initialTransform,a=De(n,t);this._preview.setTransform(ni(a,e))}_getDragDistance(n){let t=this._pickupPositionOnPage;return t?{x:n.x-t.x,y:n.y-t.y}:{x:0,y:0}}_cleanupCachedDimensions(){this._boundaryRect=this._previewRect=void 0,this._parentPositions.clear()}_containInsideBoundaryOnResize(){let{x:n,y:t}=this._passiveTransform;if(n===0&&t===0||this.isDragging()||!this._boundaryElement)return;let e=this._rootElement.getBoundingClientRect(),a=this._boundaryElement.getBoundingClientRect();if(a.width===0&&a.height===0||e.width===0&&e.height===0)return;let r=a.left-e.left,s=e.right-a.right,o=a.top-e.top,c=e.bottom-a.bottom;a.width>e.width?(r>0&&(n+=r),s>0&&(n-=s)):n=0,a.height>e.height?(o>0&&(t+=o),c>0&&(t-=c)):t=0,(n!==this._passiveTransform.x||t!==this._passiveTransform.y)&&this.setFreeDragPosition({y:t,x:n})}_getDragStartDelay(n){let t=this.dragStartDelay;return typeof t==`number`?t:Se(n)?t.touch:t?t.mouse:0}_updateOnScroll(n){let t=this._parentPositions.handleScroll(n);if(t){let e=j(n);this._boundaryRect&&e!==this._boundaryElement&&e.contains(this._boundaryElement)&&Ce(this._boundaryRect,t.top,t.left),this._pickupPositionOnPage.x+=t.left,this._pickupPositionOnPage.y+=t.top,this._dropContainer||(this._activeTransform.x-=t.left,this._activeTransform.y-=t.top,this._applyRootElementTransform(this._activeTransform.x,this._activeTransform.y))}}_getViewportScrollPosition(){return this._parentPositions.positions.get(this._document)?.scrollPosition||this._parentPositions.getViewportScrollPosition()}_getShadowRoot(){return this._cachedShadowRoot===void 0&&(this._cachedShadowRoot=yi(this._rootElement)),this._cachedShadowRoot}_getPreviewInsertionPoint(n,t){let e=this._previewContainer||`global`;if(e===`parent`)return n;if(e===`global`){let a=this._document;return t||a.fullscreenElement||a.webkitFullscreenElement||a.body}return Z(e)}_getPreviewRect(){return(!this._previewRect||!this._previewRect.width&&!this._previewRect.height)&&(this._previewRect=this._preview?this._preview.getBoundingClientRect():this._initialDomRect),this._previewRect}_nativeDragStart=n=>{if(this._handles.length){let t=this._getTargetHandle(n);t&&!this._disabledHandles.has(t)&&!this.disabled&&n.preventDefault()}else this.disabled||n.preventDefault()};_getTargetHandle(n){return this._handles.find(t=>n.target&&(n.target===t||t.contains(n.target)))}_conditionallyInsertAnchor(n,t,e){if(n===this._initialContainer)this._anchor?.remove(),this._anchor=null;else if(t===this._initialContainer&&t.hasAnchor){let a=this._anchor??=Wi(this._placeholder);a.classList.remove(ur),a.classList.add(`cdk-drag-anchor`),a.style.transform=``,e?e.before(a):Z(t.element).appendChild(a)}}};function br(i,n,t){return Math.max(n,Math.min(t,i))}function Se(i){return i.type[0]===`t`}function Js(i){i.preventDefault()}function Sr(i,n,t){let e=vr(n,i.length-1),a=vr(t,i.length-1);if(e===a)return;let r=i[e],s=a<e?-1:1;for(let o=e;o!==a;o+=s)i[o]=i[o+s];i[a]=r}function vr(i,n){return Math.max(0,Math.min(n,i))}var ai=class{_dragDropRegistry;_element;_sortPredicate;_itemPositions=[];_activeDraggables;orientation=`vertical`;direction=`ltr`;constructor(n){this._dragDropRegistry=n}_previousSwap={drag:null,delta:0,overlaps:!1};start(n){this.withItems(n)}sort(n,t,e,a){let r=this._itemPositions,s=this._getItemIndexFromPointerPosition(n,t,e,a);if(s===-1&&r.length>0)return null;let o=this.orientation===`horizontal`,c=r.findIndex(at=>at.drag===n),m=r[s],_=r[c].clientRect,tt=m.clientRect,kt=c>s?1:-1,ui=this._getItemOffsetPx(_,tt,kt),Ps=this._getSiblingOffsetPx(c,r,kt),Rs=r.slice();return Sr(r,c,s),r.forEach((at,Os)=>{if(Rs[Os]===at)return;let gn=at.drag===n,fi=gn?ui:Ps,_n=gn?n.getPlaceholderElement():at.drag.getRootElement();at.offset+=fi;let un=Math.round(at.offset*(1/at.drag.scale));o?(_n.style.transform=ni(`translate3d(${un}px, 0, 0)`,at.initialTransform),Ce(at.clientRect,0,fi)):(_n.style.transform=ni(`translate3d(0, ${un}px, 0)`,at.initialTransform),Ce(at.clientRect,fi,0))}),this._previousSwap.overlaps=Zi(tt,t,e),this._previousSwap.drag=m.drag,this._previousSwap.delta=o?a.x:a.y,{previousIndex:c,currentIndex:s}}enter(n,t,e,a){let r=this._activeDraggables,s=r.indexOf(n),o=n.getPlaceholderElement();s>-1&&r.splice(s,1);let c=a==null||a<0?this._getItemIndexFromPointerPosition(n,t,e):a,m=r[c];if(m===n&&(m=r[c+1]),!m&&(c==null||c===-1||c<r.length-1)&&this._shouldEnterAsFirstChild(t,e)&&(m=r[0]),m&&!this._dragDropRegistry.isDragging(m)){let _=m.getRootElement();_.parentElement.insertBefore(o,_),r.splice(c,0,n)}else this._element.appendChild(o),r.push(n);o.style.transform=``,this._cacheItemPositions()}withItems(n){this._activeDraggables=n.slice(),this._cacheItemPositions()}withSortPredicate(n){this._sortPredicate=n}reset(){this._activeDraggables?.forEach(n=>{let t=n.getRootElement();if(t){let e=this._itemPositions.find(a=>a.drag===n)?.initialTransform;t.style.transform=e||``}}),this._itemPositions=[],this._activeDraggables=[],this._previousSwap.drag=null,this._previousSwap.delta=0,this._previousSwap.overlaps=!1}getActiveItemsSnapshot(){return this._activeDraggables}getItemIndex(n){return this._getVisualItemPositions().findIndex(t=>t.drag===n)}getItemAtIndex(n){return this._getVisualItemPositions()[n]?.drag||null}updateOnScroll(n,t){this._itemPositions.forEach(({clientRect:e})=>{Ce(e,n,t)}),this._itemPositions.forEach(({drag:e})=>{this._dragDropRegistry.isDragging(e)&&e._sortFromLastPointerPosition()})}withElementContainer(n){this._element=n}_cacheItemPositions(){let n=this.orientation===`horizontal`;this._itemPositions=this._activeDraggables.map(t=>{let e=t.getVisibleElement();return{drag:t,offset:0,initialTransform:e.style.transform||``,clientRect:Yi(e)}}).sort((t,e)=>n?t.clientRect.left-e.clientRect.left:t.clientRect.top-e.clientRect.top)}_getVisualItemPositions(){return this.orientation===`horizontal`&&this.direction===`rtl`?this._itemPositions.slice().reverse():this._itemPositions}_getItemOffsetPx(n,t,e){let a=this.orientation===`horizontal`,r=a?t.left-n.left:t.top-n.top;return e===-1&&(r+=a?t.width-n.width:t.height-n.height),r}_getSiblingOffsetPx(n,t,e){let a=this.orientation===`horizontal`,r=t[n].clientRect,s=t[n+e*-1],o=r[a?`width`:`height`]*e;if(s){let c=a?`left`:`top`,m=a?`right`:`bottom`;e===-1?o-=s.clientRect[c]-r[m]:o+=r[c]-s.clientRect[m]}return o}_shouldEnterAsFirstChild(n,t){if(!this._activeDraggables.length)return!1;let e=this._itemPositions,a=this.orientation===`horizontal`;if(e[0].drag!==this._activeDraggables[0]){let s=e[e.length-1].clientRect;return a?n>=s.right:t>=s.bottom}else{let s=e[0].clientRect;return a?n<=s.left:t<=s.top}}_getItemIndexFromPointerPosition(n,t,e,a){let r=this.orientation===`horizontal`,s=this._itemPositions.findIndex(({drag:o,clientRect:c})=>{if(o===n)return!1;if(a){let m=r?a.x:a.y;if(o===this._previousSwap.drag&&this._previousSwap.overlaps&&m===this._previousSwap.delta)return!1}return r?t>=Math.floor(c.left)&&t<Math.floor(c.right):e>=Math.floor(c.top)&&e<Math.floor(c.bottom)});return s===-1||!this._sortPredicate(s,n)?-1:s}};var $i=class{_document;_dragDropRegistry;_element;_sortPredicate;_rootNode;_activeItems;_previousSwap={drag:null,deltaX:0,deltaY:0,overlaps:!1};_relatedNodes=[];constructor(n,t){this._document=n,this._dragDropRegistry=t}start(n){let t=this._element.childNodes;this._relatedNodes=[];for(let e=0;e<t.length;e++){let a=t[e];this._relatedNodes.push([a,a.nextSibling])}this.withItems(n)}sort(n,t,e,a){let r=this._getItemIndexFromPointerPosition(n,t,e),s=this._previousSwap;if(r===-1||this._activeItems[r]===n)return null;let o=this._activeItems[r];if(s.drag===o&&s.overlaps&&s.deltaX===a.x&&s.deltaY===a.y)return null;let c=this.getItemIndex(n),m=n.getPlaceholderElement(),_=o.getRootElement();r>c?_.after(m):_.before(m),Sr(this._activeItems,c,r);let tt=this._getRootNode().elementFromPoint(t,e);return s.deltaX=a.x,s.deltaY=a.y,s.drag=o,s.overlaps=_===tt||_.contains(tt),{previousIndex:c,currentIndex:r}}enter(n,t,e,a){let r=this._activeItems.indexOf(n);r>-1&&this._activeItems.splice(r,1);let s=a==null||a<0?this._getItemIndexFromPointerPosition(n,t,e):a;s===-1&&(s=this._getClosestItemIndexToPointer(n,t,e));let o=this._activeItems[s];o&&!this._dragDropRegistry.isDragging(o)?(this._activeItems.splice(s,0,n),o.getRootElement().before(n.getPlaceholderElement())):(this._activeItems.push(n),this._element.appendChild(n.getPlaceholderElement()))}withItems(n){this._activeItems=n.slice()}withSortPredicate(n){this._sortPredicate=n}reset(){let n=this._element,t=this._previousSwap;for(let e=this._relatedNodes.length-1;e>-1;e--){let[a,r]=this._relatedNodes[e];a.parentNode===n&&a.nextSibling!==r&&(r===null?n.appendChild(a):r.parentNode===n&&n.insertBefore(a,r))}this._relatedNodes=[],this._activeItems=[],t.drag=null,t.deltaX=t.deltaY=0,t.overlaps=!1}getActiveItemsSnapshot(){return this._activeItems}getItemIndex(n){return this._activeItems.indexOf(n)}getItemAtIndex(n){return this._activeItems[n]||null}updateOnScroll(){this._activeItems.forEach(n=>{this._dragDropRegistry.isDragging(n)&&n._sortFromLastPointerPosition()})}withElementContainer(n){n!==this._element&&(this._element=n,this._rootNode=void 0)}_getItemIndexFromPointerPosition(n,t,e){let a=this._getRootNode().elementFromPoint(Math.floor(t),Math.floor(e)),r=a?this._activeItems.findIndex(s=>{let o=s.getRootElement();return a===o||o.contains(a)}):-1;return r===-1||!this._sortPredicate(r,n)?-1:r}_getRootNode(){return this._rootNode||(this._rootNode=yi(this._element)||this._document),this._rootNode}_getClosestItemIndexToPointer(n,t,e){if(this._activeItems.length===0)return-1;if(this._activeItems.length===1)return 0;let a=1/0,r=-1;for(let s=0;s<this._activeItems.length;s++){let o=this._activeItems[s];if(o!==n){let{x:c,y:m}=o.getRootElement().getBoundingClientRect(),_=Math.hypot(t-c,e-m);_<a&&(a=_,r=s)}}return r}};var wr=.05;var Cr=.05;var mt=(function(i){return i[i.NONE=0]=`NONE`,i[i.UP=1]=`UP`,i[i.DOWN=2]=`DOWN`,i})(mt||{});var K=(function(i){return i[i.NONE=0]=`NONE`,i[i.LEFT=1]=`LEFT`,i[i.RIGHT=2]=`RIGHT`,i})(K||{});function Dr(i,n){return new Qi(n,i.get(Ji),i.get(Dr$1),i.get(Ie),i.get(Ht))}var Qi=class{_dragDropRegistry;_ngZone;_viewportRuler;element;disabled=!1;sortingDisabled=!1;lockAxis=null;autoScrollDisabled=!1;autoScrollStep=2;hasAnchor=!1;enterPredicate=()=>!0;sortPredicate=()=>!0;beforeStarted=new J;entered=new J;exited=new J;dropped=new J;sorted=new J;receivingStarted=new J;receivingStopped=new J;data;_container;_isDragging=!1;_parentPositions;_sortStrategy;_domRect;_draggables=[];_siblings=[];_activeSiblings=/* @__PURE__ */ new Set;_viewportScrollSubscription=j$1.EMPTY;_verticalScrollDirection=mt.NONE;_horizontalScrollDirection=K.NONE;_scrollNode;_stopScrollTimers=new J;_cachedShadowRoot=null;_document;_scrollableElements=[];_initialScrollSnap;_direction=`ltr`;constructor(n,t,e,a,r){this._dragDropRegistry=t,this._ngZone=a,this._viewportRuler=r;let s=this.element=Z(n);this._document=e,this.withOrientation(`vertical`).withElementContainer(s),t.registerDropContainer(this),this._parentPositions=new ii(e)}dispose(){this._stopScrolling(),this._stopScrollTimers.complete(),this._viewportScrollSubscription.unsubscribe(),this.beforeStarted.complete(),this.entered.complete(),this.exited.complete(),this.dropped.complete(),this.sorted.complete(),this.receivingStarted.complete(),this.receivingStopped.complete(),this._activeSiblings.clear(),this._scrollNode=null,this._parentPositions.clear(),this._dragDropRegistry.removeDropContainer(this)}isDragging(){return this._isDragging}start(){this._draggingStarted(),this._notifyReceivingSiblings()}enter(n,t,e,a){this._draggingStarted(),a==null&&this.sortingDisabled&&(a=this._draggables.indexOf(n)),this._sortStrategy.enter(n,t,e,a),this._cacheParentPositions(),this._notifyReceivingSiblings(),this.entered.next({item:n,container:this,currentIndex:this.getItemIndex(n)})}exit(n){this._reset(),this.exited.next({item:n,container:this})}drop(n,t,e,a,r,s,o,c){this._reset(),this.dropped.next({item:n,currentIndex:t,previousIndex:e,container:this,previousContainer:a,isPointerOverContainer:r,distance:s,dropPoint:o,event:c})}withItems(n){let t=this._draggables;return this._draggables=n,n.forEach(e=>e._withDropContainer(this)),this.isDragging()&&(t.filter(a=>a.isDragging()).every(a=>n.indexOf(a)===-1)?this._reset():this._sortStrategy.withItems(this._draggables)),this}withDirection(n){return this._direction=n,this._sortStrategy instanceof ai&&(this._sortStrategy.direction=n),this}connectedTo(n){return this._siblings=n.slice(),this}withOrientation(n){if(n===`mixed`)this._sortStrategy=new $i(this._document,this._dragDropRegistry);else{let t=new ai(this._dragDropRegistry);t.direction=this._direction,t.orientation=n,this._sortStrategy=t}return this._sortStrategy.withElementContainer(this._container),this._sortStrategy.withSortPredicate((t,e)=>this.sortPredicate(t,e,this)),this}withScrollableParents(n){let t=this._container;return this._scrollableElements=n.indexOf(t)===-1?[t,...n]:n.slice(),this}withElementContainer(n){if(n===this._container)return this;Z(this.element);let e=this._scrollableElements.indexOf(this._container),a=this._scrollableElements.indexOf(n);return e>-1&&this._scrollableElements.splice(e,1),a>-1&&this._scrollableElements.splice(a,1),this._sortStrategy&&this._sortStrategy.withElementContainer(n),this._cachedShadowRoot=null,this._scrollableElements.unshift(n),this._container=n,this}getScrollableParents(){return this._scrollableElements}getItemIndex(n){return this._isDragging?this._sortStrategy.getItemIndex(n):this._draggables.indexOf(n)}getItemAtIndex(n){return this._isDragging?this._sortStrategy.getItemAtIndex(n):this._draggables[n]||null}isReceiving(){return this._activeSiblings.size>0}_sortItem(n,t,e,a){if(this.sortingDisabled||!this._domRect||!mr(this._domRect,wr,t,e))return;let r=this._sortStrategy.sort(n,t,e,a);r&&this.sorted.next({previousIndex:r.previousIndex,currentIndex:r.currentIndex,container:this,item:n})}_startScrollingIfNecessary(n,t){if(this.autoScrollDisabled)return;let e,a=mt.NONE,r=K.NONE;if(this._parentPositions.positions.forEach((s,o)=>{o===this._document||!s.clientRect||e||mr(s.clientRect,wr,n,t)&&([a,r]=to(o,s.clientRect,this._direction,n,t),(a||r)&&(e=o))}),!a&&!r){let{width:s,height:o}=this._viewportRuler.getViewportSize(),c={width:s,height:o,top:0,right:s,bottom:o,left:0};a=Tr(c,t),r=Mr(c,n),e=window}e&&(a!==this._verticalScrollDirection||r!==this._horizontalScrollDirection||e!==this._scrollNode)&&(this._verticalScrollDirection=a,this._horizontalScrollDirection=r,this._scrollNode=e,(a||r)&&e?this._ngZone.runOutsideAngular(this._startScrollInterval):this._stopScrolling())}_stopScrolling(){this._stopScrollTimers.next()}_draggingStarted(){let n=this._container.style;this.beforeStarted.next(),this._isDragging=!0,this._initialScrollSnap=n.msScrollSnapType||n.scrollSnapType||``,n.scrollSnapType=n.msScrollSnapType=`none`,this._sortStrategy.start(this._draggables),this._cacheParentPositions(),this._viewportScrollSubscription.unsubscribe(),this._listenToScrollEvents()}_cacheParentPositions(){this._parentPositions.cache(this._scrollableElements),this._domRect=this._parentPositions.positions.get(this._container).clientRect}_reset(){this._isDragging=!1;let n=this._container.style;n.scrollSnapType=n.msScrollSnapType=this._initialScrollSnap,this._siblings.forEach(t=>t._stopReceiving(this)),this._sortStrategy.reset(),this._stopScrolling(),this._viewportScrollSubscription.unsubscribe(),this._parentPositions.clear()}_startScrollInterval=()=>{this._stopScrolling(),Ig(0,Cg).pipe(im(this._stopScrollTimers)).subscribe(()=>{let n=this._scrollNode,t=this.autoScrollStep;this._verticalScrollDirection===mt.UP?n.scrollBy(0,-t):this._verticalScrollDirection===mt.DOWN&&n.scrollBy(0,t),this._horizontalScrollDirection===K.LEFT?n.scrollBy(-t,0):this._horizontalScrollDirection===K.RIGHT&&n.scrollBy(t,0)})};_isOverContainer(n,t){return this._domRect!=null&&Zi(this._domRect,n,t)}_getSiblingContainerFromPosition(n,t,e){return this._siblings.find(a=>a._canReceive(n,t,e))}_canReceive(n,t,e){if(!this._domRect||!Zi(this._domRect,t,e)||!this.enterPredicate(n,this))return!1;let a=this._getShadowRoot().elementFromPoint(t,e);return a?a===this._container||this._container.contains(a):!1}_startReceiving(n,t){let e=this._activeSiblings;!e.has(n)&&t.every(a=>this.enterPredicate(a,this)||this._draggables.indexOf(a)>-1)&&(e.add(n),this._cacheParentPositions(),this._listenToScrollEvents(),this.receivingStarted.next({initiator:n,receiver:this,items:t}))}_stopReceiving(n){this._activeSiblings.delete(n),this._viewportScrollSubscription.unsubscribe(),this.receivingStopped.next({initiator:n,receiver:this})}_listenToScrollEvents(){this._viewportScrollSubscription=this._dragDropRegistry.scrolled(this._getShadowRoot()).subscribe(n=>{if(this.isDragging()){let t=this._parentPositions.handleScroll(n);t&&this._sortStrategy.updateOnScroll(t.top,t.left)}else this.isReceiving()&&this._cacheParentPositions()})}_getShadowRoot(){if(!this._cachedShadowRoot){let n=yi(this._container);this._cachedShadowRoot=n||this._document}return this._cachedShadowRoot}_notifyReceivingSiblings(){let n=this._sortStrategy.getActiveItemsSnapshot().filter(t=>t.isDragging());this._siblings.forEach(t=>t._startReceiving(this,n))}};function Tr(i,n){let{top:t,bottom:e,height:a}=i,r=a*Cr;return n>=t-r&&n<=t+r?mt.UP:n>=e-r&&n<=e+r?mt.DOWN:mt.NONE}function Mr(i,n){let{left:t,right:e,width:a}=i,r=a*Cr;return n>=t-r&&n<=t+r?K.LEFT:n>=e-r&&n<=e+r?K.RIGHT:K.NONE}function to(i,n,t,e,a){let r=Tr(n,a),s=Mr(n,e),o=mt.NONE,c=K.NONE;if(r){let m=i.scrollTop;r===mt.UP?m>0&&(o=mt.UP):i.scrollHeight-m>i.clientHeight&&(o=mt.DOWN)}if(s){let m=i.scrollLeft;t===`rtl`?s===K.RIGHT?m<0&&(c=K.RIGHT):i.scrollWidth+m>i.clientWidth&&(c=K.LEFT):s===K.LEFT?m>0&&(c=K.LEFT):i.scrollWidth-m>i.clientWidth&&(c=K.RIGHT)}return[o,c]}var eo=(()=>{class i{_injector=E(te);createDrag(t,e){return yr(this._injector,t,e)}createDropList(t){return Dr(this._injector,t)}static ɵfac=function(e){return new(e||i)};static ɵprov=kr$1({token:i,factory:i.ɵfac})}return i})();var xr=new A$1(`CDK_DRAG_PARENT`);var io=new A$1(`CdkDragHandle`);var Nr=new A$1(`CDK_DRAG_CONFIG`);var Ir=new A$1(`CdkDropList`);var Er=(()=>{class i{element=E(Lr$1);dropContainer=E(Ir,{optional:!0,skipSelf:!0});_ngZone=E(Ie);_viewContainerRef=E(ji$1);_dir=E(vt,{optional:!0});_changeDetectorRef=E(Y0);_selfHandle=E(io,{optional:!0,self:!0});_parentDrag=E(xr,{optional:!0,skipSelf:!0});_dragDropRegistry=E(Ji);_destroyed=new J;_handles=new Qn([]);_previewTemplate=null;_placeholderTemplate=null;_dragRef;data;lockAxis=null;rootElementSelector;boundaryElement;dragStartDelay;freeDragPosition;get disabled(){return this._disabled||!!(this.dropContainer&&this.dropContainer.disabled)}set disabled(t){this._disabled=t,this._dragRef.disabled=this._disabled}_disabled=!1;constrainPosition;previewClass;previewContainer;scale=1;started=new Ge;released=new Ge;ended=new Ge;entered=new Ge;exited=new Ge;dropped=new Ge;moved=new _(t=>{let e=this._dragRef.moved.pipe(_e$1(a=>({source:this,pointerPosition:a.pointerPosition,event:a.event,delta:a.delta,distance:a.distance}))).subscribe(t);return()=>{e.unsubscribe()}});_injector=E(te);constructor(){let t=this.dropContainer,e=E(Nr,{optional:!0});this._dragRef=yr(this._injector,this.element,{dragStartThreshold:e&&e.dragStartThreshold!=null?e.dragStartThreshold:5,pointerDirectionChangeThreshold:e&&e.pointerDirectionChangeThreshold!=null?e.pointerDirectionChangeThreshold:5,zIndex:e?.zIndex}),this._dragRef.data=this,this._dragDropRegistry.registerDirectiveNode(this.element.nativeElement,this),e&&this._assignDefaults(e),t&&(t.addItem(this),t._dropListRef.beforeStarted.pipe(im(this._destroyed)).subscribe(()=>{this._dragRef.scale=this.scale})),this._syncInputs(this._dragRef),this._handleEvents(this._dragRef)}getPlaceholderElement(){return this._dragRef.getPlaceholderElement()}getRootElement(){return this._dragRef.getRootElement()}reset(){this._dragRef.reset()}resetToBoundary(){this._dragRef.resetToBoundary()}getFreeDragPosition(){return this._dragRef.getFreeDragPosition()}setFreeDragPosition(t){this._dragRef.setFreeDragPosition(t)}ngAfterViewInit(){qv(()=>{this._updateRootElement(),this._setupHandlesListener(),this._dragRef.scale=this.scale,this.freeDragPosition&&this._dragRef.setFreeDragPosition(this.freeDragPosition)},{injector:this._injector})}ngOnChanges(t){let e=t.rootElementSelector,a=t.freeDragPosition;e&&!e.firstChange&&this._updateRootElement(),this._dragRef.scale=this.scale,a&&!a.firstChange&&this.freeDragPosition&&this._dragRef.setFreeDragPosition(this.freeDragPosition)}ngOnDestroy(){this.dropContainer&&this.dropContainer.removeItem(this),this._dragDropRegistry.removeDirectiveNode(this.element.nativeElement),this._ngZone.runOutsideAngular(()=>{this._handles.complete(),this._destroyed.next(),this._destroyed.complete(),this._dragRef.dispose()})}_addHandle(t){let e=this._handles.getValue();e.push(t),this._handles.next(e)}_removeHandle(t){let e=this._handles.getValue(),a=e.indexOf(t);a>-1&&(e.splice(a,1),this._handles.next(e))}_setPreviewTemplate(t){this._previewTemplate=t}_resetPreviewTemplate(t){t===this._previewTemplate&&(this._previewTemplate=null)}_setPlaceholderTemplate(t){this._placeholderTemplate=t}_resetPlaceholderTemplate(t){t===this._placeholderTemplate&&(this._placeholderTemplate=null)}_updateRootElement(){let t=this.element.nativeElement,e=t;this.rootElementSelector&&(e=t.closest!==void 0?t.closest(this.rootElementSelector):t.parentElement?.closest(this.rootElementSelector)),this._dragRef.withRootElement(e||t)}_getBoundaryElement(){let t=this.boundaryElement;return t?typeof t==`string`?this.element.nativeElement.closest(t):Z(t):null}_syncInputs(t){t.beforeStarted.subscribe(()=>{if(!t.isDragging()){let e=this._dir,a=this.dragStartDelay,r=this._placeholderTemplate?{template:this._placeholderTemplate.templateRef,context:this._placeholderTemplate.data,viewContainer:this._viewContainerRef}:null,s=this._previewTemplate?{template:this._previewTemplate.templateRef,context:this._previewTemplate.data,matchSize:this._previewTemplate.matchSize,viewContainer:this._viewContainerRef}:null;t.disabled=this.disabled,t.lockAxis=this.lockAxis,t.scale=this.scale,t.dragStartDelay=typeof a==`object`&&a?a:q(a),t.constrainPosition=this.constrainPosition,t.previewClass=this.previewClass,t.withBoundaryElement(this._getBoundaryElement()).withPlaceholderTemplate(r).withPreviewTemplate(s).withPreviewContainer(this.previewContainer||`global`),e&&t.withDirection(e.value)}}),t.beforeStarted.pipe(un(1)).subscribe(()=>{if(this._parentDrag){t.withParent(this._parentDrag._dragRef);return}let e=this.element.nativeElement.parentElement;for(;e;){let a=this._dragDropRegistry.getDragDirectiveForNode(e);if(a){t.withParent(a._dragRef);break}e=e.parentElement}})}_handleEvents(t){t.started.subscribe(e=>{this.started.emit({source:this,event:e.event}),this._changeDetectorRef.markForCheck()}),t.released.subscribe(e=>{this.released.emit({source:this,event:e.event})}),t.ended.subscribe(e=>{this.ended.emit({source:this,distance:e.distance,dropPoint:e.dropPoint,event:e.event}),this._changeDetectorRef.markForCheck()}),t.entered.subscribe(e=>{this.entered.emit({container:e.container.data,item:this,currentIndex:e.currentIndex})}),t.exited.subscribe(e=>{this.exited.emit({container:e.container.data,item:this})}),t.dropped.subscribe(e=>{this.dropped.emit({previousIndex:e.previousIndex,currentIndex:e.currentIndex,previousContainer:e.previousContainer.data,container:e.container.data,isPointerOverContainer:e.isPointerOverContainer,item:this,distance:e.distance,dropPoint:e.dropPoint,event:e.event})})}_assignDefaults(t){let{lockAxis:e,dragStartDelay:a,constrainPosition:r,previewClass:s,boundaryElement:o,draggingDisabled:c,rootElementSelector:m,previewContainer:_}=t;this.disabled=c??!1,this.dragStartDelay=a||0,this.lockAxis=e||null,r&&(this.constrainPosition=r),s&&(this.previewClass=s),o&&(this.boundaryElement=o),m&&(this.rootElementSelector=m),_&&(this.previewContainer=_)}_setupHandlesListener(){this._handles.pipe(am(t=>{let e=t.map(a=>a.element);this._selfHandle&&this.rootElementSelector&&e.push(this.element),this._dragRef.withHandles(e)}),om(t=>zg(...t.map(e=>e._stateChanges.pipe(ou(e))))),im(this._destroyed)).subscribe(t=>{let e=this._dragRef,a=t.element.nativeElement;t.disabled?e.disableHandle(a):e.enableHandle(a)})}static ɵfac=function(e){return new(e||i)};static ɵdir=zE({type:i,selectors:[[``,`cdkDrag`,``]],hostAttrs:[1,`cdk-drag`],hostVars:4,hostBindings:function(e,a){e&2&&Hh(`cdk-drag-disabled`,a.disabled)(`cdk-drag-dragging`,a._dragRef.isDragging())},inputs:{data:[0,`cdkDragData`,`data`],lockAxis:[0,`cdkDragLockAxis`,`lockAxis`],rootElementSelector:[0,`cdkDragRootElement`,`rootElementSelector`],boundaryElement:[0,`cdkDragBoundary`,`boundaryElement`],dragStartDelay:[0,`cdkDragStartDelay`,`dragStartDelay`],freeDragPosition:[0,`cdkDragFreeDragPosition`,`freeDragPosition`],disabled:[2,`cdkDragDisabled`,`disabled`,J0],constrainPosition:[0,`cdkDragConstrainPosition`,`constrainPosition`],previewClass:[0,`cdkDragPreviewClass`,`previewClass`],previewContainer:[0,`cdkDragPreviewContainer`,`previewContainer`],scale:[2,`cdkDragScale`,`scale`,X0]},outputs:{started:`cdkDragStarted`,released:`cdkDragReleased`,ended:`cdkDragEnded`,entered:`cdkDragEntered`,exited:`cdkDragExited`,dropped:`cdkDragDropped`,moved:`cdkDragMoved`},exportAs:[`cdkDrag`],features:[jw([{provide:xr,useExisting:i}]),fy]})}return i})();var Ki=new A$1(`CdkDropListGroup`);var Pr=(()=>{class i{_items=/* @__PURE__ */ new Set;disabled=!1;ngOnDestroy(){this._items.clear()}static ɵfac=function(e){return new(e||i)};static ɵdir=zE({type:i,selectors:[[``,`cdkDropListGroup`,``]],inputs:{disabled:[2,`cdkDropListGroupDisabled`,`disabled`,J0]},exportAs:[`cdkDropListGroup`],features:[jw([{provide:Ki,useExisting:i}])]})}return i})();var ri=(()=>{class i{element=E(Lr$1);_changeDetectorRef=E(Y0);_scrollDispatcher=E(Me$1);_dir=E(vt,{optional:!0});_group=E(Ki,{optional:!0,skipSelf:!0});_latestSortedRefs;_destroyed=new J;_scrollableParentsResolved=!1;static _dropLists=[];_dropListRef;connectedTo=[];data;orientation=`vertical`;id=E(it).getId(`cdk-drop-list-`);lockAxis=null;get disabled(){return this._disabled||!!this._group&&this._group.disabled}set disabled(t){this._dropListRef.disabled=this._disabled=t}_disabled=!1;sortingDisabled=!1;enterPredicate=()=>!0;sortPredicate=()=>!0;autoScrollDisabled=!1;autoScrollStep;elementContainerSelector=null;hasAnchor=!1;dropped=new Ge;entered=new Ge;exited=new Ge;sorted=new Ge;_unsortedItems=/* @__PURE__ */ new Set;constructor(){let t=E(Nr,{optional:!0}),e=E(te);this._dropListRef=Dr(e,this.element),this._dropListRef.data=this,t&&this._assignDefaults(t),this._dropListRef.enterPredicate=(a,r)=>this.enterPredicate(a.data,r.data),this._dropListRef.sortPredicate=(a,r,s)=>this.sortPredicate(a,r.data,s.data),this._setupInputSyncSubscription(this._dropListRef),this._handleEvents(this._dropListRef),i._dropLists.push(this),this._group&&this._group._items.add(this)}addItem(t){this._unsortedItems.add(t),t._dragRef._withDropContainer(this._dropListRef),this._dropListRef.isDragging()&&this._syncItemsWithRef(this.getSortedItems().map(e=>e._dragRef))}removeItem(t){if(this._unsortedItems.delete(t),this._latestSortedRefs){let e=this._latestSortedRefs.indexOf(t._dragRef);e>-1&&(this._latestSortedRefs.splice(e,1),this._syncItemsWithRef(this._latestSortedRefs))}}getSortedItems(){return Array.from(this._unsortedItems).sort((t,e)=>t._dragRef.getVisibleElement().compareDocumentPosition(e._dragRef.getVisibleElement())&Node.DOCUMENT_POSITION_FOLLOWING?-1:1)}ngOnDestroy(){let t=i._dropLists.indexOf(this);t>-1&&i._dropLists.splice(t,1),this._group&&this._group._items.delete(this),this._latestSortedRefs=void 0,this._unsortedItems.clear(),this._dropListRef.dispose(),this._destroyed.next(),this._destroyed.complete()}_setupInputSyncSubscription(t){this._dir&&this._dir.change.pipe(ou(this._dir.value),im(this._destroyed)).subscribe(e=>t.withDirection(e)),t.beforeStarted.subscribe(()=>{let e=re(this.connectedTo).map(a=>{if(typeof a==`string`)return i._dropLists.find(s=>s.id===a);return a});if(this._group&&this._group._items.forEach(a=>{e.indexOf(a)===-1&&e.push(a)}),!this._scrollableParentsResolved){let a=this._scrollDispatcher.getAncestorScrollContainers(this.element).map(r=>r.getElementRef().nativeElement);this._dropListRef.withScrollableParents(a),this._scrollableParentsResolved=!0}if(this.elementContainerSelector){let a=this.element.nativeElement.querySelector(this.elementContainerSelector);t.withElementContainer(a)}t.disabled=this.disabled,t.lockAxis=this.lockAxis,t.sortingDisabled=this.sortingDisabled,t.autoScrollDisabled=this.autoScrollDisabled,t.autoScrollStep=q(this.autoScrollStep,2),t.hasAnchor=this.hasAnchor,t.connectedTo(e.filter(a=>a&&a!==this).map(a=>a._dropListRef)).withOrientation(this.orientation)})}_handleEvents(t){t.beforeStarted.subscribe(()=>{this._syncItemsWithRef(this.getSortedItems().map(e=>e._dragRef)),this._changeDetectorRef.markForCheck()}),t.entered.subscribe(e=>{this.entered.emit({container:this,item:e.item.data,currentIndex:e.currentIndex})}),t.exited.subscribe(e=>{this.exited.emit({container:this,item:e.item.data}),this._changeDetectorRef.markForCheck()}),t.sorted.subscribe(e=>{this.sorted.emit({previousIndex:e.previousIndex,currentIndex:e.currentIndex,container:this,item:e.item.data})}),t.dropped.subscribe(e=>{this.dropped.emit({previousIndex:e.previousIndex,currentIndex:e.currentIndex,previousContainer:e.previousContainer.data,container:e.container.data,item:e.item.data,isPointerOverContainer:e.isPointerOverContainer,distance:e.distance,dropPoint:e.dropPoint,event:e.event}),this._changeDetectorRef.markForCheck()}),zg(t.receivingStarted,t.receivingStopped).subscribe(()=>this._changeDetectorRef.markForCheck())}_assignDefaults(t){let{lockAxis:e,draggingDisabled:a,sortingDisabled:r,listAutoScrollDisabled:s,listOrientation:o}=t;this.disabled=a??!1,this.sortingDisabled=r??!1,this.autoScrollDisabled=s??!1,this.orientation=o||`vertical`,this.lockAxis=e||null}_syncItemsWithRef(t){this._latestSortedRefs=t,this._dropListRef.withItems(t)}static ɵfac=function(e){return new(e||i)};static ɵdir=zE({type:i,selectors:[[``,`cdkDropList`,``],[`cdk-drop-list`]],hostAttrs:[1,`cdk-drop-list`],hostVars:7,hostBindings:function(e,a){e&2&&(Th(`id`,a.id),Hh(`cdk-drop-list-disabled`,a.disabled)(`cdk-drop-list-dragging`,a._dropListRef.isDragging())(`cdk-drop-list-receiving`,a._dropListRef.isReceiving()))},inputs:{connectedTo:[0,`cdkDropListConnectedTo`,`connectedTo`],data:[0,`cdkDropListData`,`data`],orientation:[0,`cdkDropListOrientation`,`orientation`],id:`id`,lockAxis:[0,`cdkDropListLockAxis`,`lockAxis`],disabled:[2,`cdkDropListDisabled`,`disabled`,J0],sortingDisabled:[2,`cdkDropListSortingDisabled`,`sortingDisabled`,J0],enterPredicate:[0,`cdkDropListEnterPredicate`,`enterPredicate`],sortPredicate:[0,`cdkDropListSortPredicate`,`sortPredicate`],autoScrollDisabled:[2,`cdkDropListAutoScrollDisabled`,`autoScrollDisabled`,J0],autoScrollStep:[0,`cdkDropListAutoScrollStep`,`autoScrollStep`],elementContainerSelector:[0,`cdkDropListElementContainer`,`elementContainerSelector`],hasAnchor:[2,`cdkDropListHasAnchor`,`hasAnchor`,J0]},outputs:{dropped:`cdkDropListDropped`,entered:`cdkDropListEntered`,exited:`cdkDropListExited`,sorted:`cdkDropListSorted`},exportAs:[`cdkDropList`],features:[jw([{provide:Ki,useValue:void 0},{provide:Ir,useExisting:i}])]})}return i})();var si=(()=>{class i{static ɵfac=function(e){return new(e||i)};static ɵmod=WE({type:i});static ɵinj=wu({providers:[eo],imports:[wi]})}return i})();var no=new A$1(`ListOption`);var tn=(()=>{class i{_elementRef=E(Lr$1);static ɵfac=function(e){return new(e||i)};static ɵdir=zE({type:i,selectors:[[``,`matListItemTitle`,``]],hostAttrs:[1,`mat-mdc-list-item-title`,`mdc-list-item__primary-text`]})}return i})();var ao=(()=>{class i{_elementRef=E(Lr$1);static ɵfac=function(e){return new(e||i)};static ɵdir=zE({type:i,selectors:[[``,`matListItemLine`,``]],hostAttrs:[1,`mat-mdc-list-item-line`,`mdc-list-item__secondary-text`]})}return i})();var en=(()=>{class i{static ɵfac=function(e){return new(e||i)};static ɵdir=zE({type:i,selectors:[[``,`matListItemMeta`,``]],hostAttrs:[1,`mat-mdc-list-item-meta`,`mdc-list-item__end`]})}return i})();var Or=(()=>{class i{_listOption=E(no,{optional:!0});_isAlignedAtStart(){return!this._listOption||this._listOption?._getTogglePosition()===`after`}static ɵfac=function(e){return new(e||i)};static ɵdir=zE({type:i,hostVars:4,hostBindings:function(e,a){e&2&&Hh(`mdc-list-item__start`,a._isAlignedAtStart())(`mdc-list-item__end`,!a._isAlignedAtStart())}})}return i})();var ro=(()=>{class i extends Or{static ɵfac=(()=>{let t;return function(a){return(t||(t=Ay(i)))(a||i)}})();static ɵdir=zE({type:i,selectors:[[``,`matListItemAvatar`,``]],hostAttrs:[1,`mat-mdc-list-item-avatar`],features:[lh$1]})}return i})();var nn=(()=>{class i extends Or{static ɵfac=(()=>{let t;return function(a){return(t||(t=Ay(i)))(a||i)}})();static ɵdir=zE({type:i,selectors:[[``,`matListItemIcon`,``]],hostAttrs:[1,`mat-mdc-list-item-icon`],features:[lh$1]})}return i})();var so=new A$1(`MAT_LIST_CONFIG`);var Te=(()=>{class i{_isNonInteractive=!0;get disableRipple(){return this._disableRipple}set disableRipple(t){this._disableRipple=lb(t)}_disableRipple=!1;get disabled(){return this._disabled()}set disabled(t){this._disabled.set(lb(t))}_disabled=Zo(!1);_defaultOptions=E(so,{optional:!0});static ɵfac=function(e){return new(e||i)};static ɵdir=zE({type:i,hostVars:1,hostBindings:function(e,a){e&2&&Th(`aria-disabled`,a.disabled)},inputs:{disableRipple:`disableRipple`,disabled:`disabled`}})}return i})();var oo=(()=>{class i{_elementRef=E(Lr$1);_ngZone=E(Ie);_listBase=E(Te,{optional:!0});_platform=E(A);_hostElement;_isButtonElement;_noopAnimations=_t$1();_avatars;_icons;set lines(t){this._explicitLines=q(t,null),this._updateItemLines(!1)}_explicitLines=null;get disableRipple(){return this.disabled||this._disableRipple||this._noopAnimations||!!this._listBase?.disableRipple}set disableRipple(t){this._disableRipple=lb(t)}_disableRipple=!1;get disabled(){return this._disabled()||!!this._listBase?.disabled}set disabled(t){this._disabled.set(lb(t))}_disabled=Zo(!1);_subscriptions=new j$1;_rippleRenderer=null;_hasUnscopedTextContent=!1;rippleConfig;get rippleDisabled(){return this.disableRipple||!!this.rippleConfig.disabled}constructor(){E(X).load(Ta);let t=E(eo$1,{optional:!0});this.rippleConfig=t||{},this._hostElement=this._elementRef.nativeElement,this._isButtonElement=this._hostElement.nodeName.toLowerCase()===`button`,this._listBase&&!this._listBase._isNonInteractive&&this._initInteractiveListItem(),this._isButtonElement&&!this._hostElement.hasAttribute(`type`)&&this._hostElement.setAttribute(`type`,`button`)}ngAfterViewInit(){this._monitorProjectedLinesAndTitle(),this._updateItemLines(!0)}ngOnDestroy(){this._subscriptions.unsubscribe(),this._rippleRenderer!==null&&this._rippleRenderer._removeTriggerEvents()}_hasIconOrAvatar(){return!!(this._avatars.length||this._icons.length)}_initInteractiveListItem(){this._hostElement.classList.add(`mat-mdc-list-item-interactive`),this._rippleRenderer=new $e(this,this._ngZone,this._hostElement,this._platform,E(te)),this._rippleRenderer.setupTriggerEvents(this._hostElement)}_monitorProjectedLinesAndTitle(){this._ngZone.runOutsideAngular(()=>{this._subscriptions.add(zg(this._lines.changes,this._titles.changes).subscribe(()=>this._updateItemLines(!1)))})}_updateItemLines(t){if(!this._lines||!this._titles||!this._unscopedContent)return;t&&this._checkDomForUnscopedTextContent();let e=this._explicitLines??this._inferLinesFromContent(),a=this._unscopedContent.nativeElement;if(this._hostElement.classList.toggle(`mat-mdc-list-item-single-line`,e<=1),this._hostElement.classList.toggle(`mdc-list-item--with-one-line`,e<=1),this._hostElement.classList.toggle(`mdc-list-item--with-two-lines`,e===2),this._hostElement.classList.toggle(`mdc-list-item--with-three-lines`,e===3),this._hasUnscopedTextContent){let r=this._titles.length===0&&e===1;a.classList.toggle(`mdc-list-item__primary-text`,r),a.classList.toggle(`mdc-list-item__secondary-text`,!r)}else a.classList.remove(`mdc-list-item__primary-text`),a.classList.remove(`mdc-list-item__secondary-text`)}_inferLinesFromContent(){let t=this._titles.length+this._lines.length;return this._hasUnscopedTextContent&&(t+=1),t}_checkDomForUnscopedTextContent(){this._hasUnscopedTextContent=Array.from(this._unscopedContent.nativeElement.childNodes).filter(t=>t.nodeType!==t.COMMENT_NODE).some(t=>!!(t.textContent&&t.textContent.trim()))}static ɵfac=function(e){return new(e||i)};static ɵdir=zE({type:i,contentQueries:function(e,a,r){if(e&1&&Oh(r,ro,4)(r,nn,4),e&2){let s;sw(s=aw())&&(a._avatars=s),sw(s=aw())&&(a._icons=s)}},hostVars:4,hostBindings:function(e,a){e&2&&(Th(`aria-disabled`,a.disabled)(`disabled`,a._isButtonElement&&a.disabled||null),Hh(`mdc-list-item--disabled`,a.disabled))},inputs:{lines:`lines`,disableRipple:`disableRipple`,disabled:`disabled`}})}return i})();var Ar=(()=>{class i extends Te{_isNonInteractive=!1;static ɵfac=(()=>{let t;return function(a){return(t||(t=Ay(i)))(a||i)}})();static ɵcmp=(function(){return $E({type:i,selectors:[[`mat-action-list`]],hostAttrs:[`role`,`group`,1,`mat-mdc-action-list`,`mat-mdc-list-base`,`mdc-list`],exportAs:[`matActionList`],features:[jw([{provide:Te,useExisting:i}]),lh$1],ngContentSelectors:[`*`],decls:1,vars:0,template:function(a,r){a&1&&(rw(),ow(0))},styles:[`.mdc-list {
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
`],encapsulation:2})})()}return i})();var he=(()=>{class i extends oo{_lines;_titles;_meta;_unscopedContent;_itemText;get activated(){return this._activated}set activated(t){this._activated=lb(t)}_activated=!1;_getAriaCurrent(){return this._hostElement.nodeName===`A`&&this._activated?`page`:null}_hasBothLeadingAndTrailing(){return this._meta.length!==0&&(this._avatars.length!==0||this._icons.length!==0)}static ɵfac=(()=>{let t;return function(a){return(t||(t=Ay(i)))(a||i)}})();static ɵcmp=(function(){let t=[`unscopedContent`],e=[`text`],a=[[[``,`matListItemAvatar`,``],[``,`matListItemIcon`,``]],[[``,`matListItemTitle`,``]],[[``,`matListItemLine`,``]],`*`,[[``,`matListItemMeta`,``]],[[`mat-divider`]]];return $E({type:i,selectors:[[`mat-list-item`],[`a`,`mat-list-item`,``],[`button`,`mat-list-item`,``]],contentQueries:function(o,c,m){if(o&1&&Oh(m,ao,5)(m,tn,5)(m,en,5),o&2){let _;sw(_=aw())&&(c._lines=_),sw(_=aw())&&(c._titles=_),sw(_=aw())&&(c._meta=_)}},viewQuery:function(o,c){if(o&1&&kh(t,5)(e,5),o&2){let m;sw(m=aw())&&(c._unscopedContent=m.first),sw(m=aw())&&(c._itemText=m.first)}},hostAttrs:[1,`mat-mdc-list-item`,`mdc-list-item`],hostVars:13,hostBindings:function(o,c){o&2&&(Th(`aria-current`,c._getAriaCurrent()),Hh(`mdc-list-item--activated`,c.activated)(`mdc-list-item--with-leading-avatar`,c._avatars.length!==0)(`mdc-list-item--with-leading-icon`,c._icons.length!==0)(`mdc-list-item--with-trailing-meta`,c._meta.length!==0)(`mat-mdc-list-item-both-leading-and-trailing`,c._hasBothLeadingAndTrailing())(`_mat-animation-noopable`,c._noopAnimations))},inputs:{activated:`activated`},exportAs:[`matListItem`],features:[lh$1],ngContentSelectors:[`[matListItemAvatar],[matListItemIcon]`,`[matListItemTitle]`,`[matListItemLine]`,`*`,`[matListItemMeta]`,`mat-divider`],decls:10,vars:0,consts:[[`unscopedContent`,``],[1,`mdc-list-item__content`],[1,`mat-mdc-list-item-unscoped-content`,3,`cdkObserveContent`],[1,`mat-focus-indicator`]],template:function(o,c){o&1&&(rw(a),ow(0),_i$1(1,`span`,1),ow(2,1),ow(3,2),_i$1(4,`span`,2,0),Ah$1(`cdkObserveContent`,function(){return c._updateItemLines(!0)}),ow(6,3),il$1()(),ow(7,4),ow(8,5),_h(9,`div`,3))},dependencies:[zp],encapsulation:2})})()}return i})();var oi=(()=>{class i extends Te{_isNonInteractive=!1;static ɵfac=(()=>{let t;return function(a){return(t||(t=Ay(i)))(a||i)}})();static ɵcmp=(function(){return $E({type:i,selectors:[[`mat-nav-list`]],hostAttrs:[`role`,`navigation`,1,`mat-mdc-nav-list`,`mat-mdc-list-base`,`mdc-list`],exportAs:[`matNavList`],features:[jw([{provide:Te,useExisting:i}]),lh$1],ngContentSelectors:[`*`],decls:1,vars:0,template:function(a,r){a&1&&(rw(),ow(0))},styles:[`.mdc-list {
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
`],encapsulation:2})})()}return i})();var co=new A$1(`MAT_DRAWER_DEFAULT_AUTOSIZE`,{providedIn:`root`,factory:()=>!1});var Lr=new A$1(`MAT_DRAWER_CONTAINER`);var Me=(()=>{class i extends ke$1{_platform=E(A);_changeDetectorRef=E(Y0);_element=E(Lr$1);_ngZone=E(Ie);_isInert=!1;_container=E(rn);ngAfterContentInit(){this._container._contentMarginChanges.subscribe(()=>this._changeDetectorRef.markForCheck())}_drawerToggled(t){t.opened?this._ngZone.runOutsideAngular(()=>{t._animationEnd.pipe(Kg(50),un(1)).subscribe(()=>this._updateInert())}):this._updateInert()}_drawerModeChanged(){this._updateInert()}_updateInert(){let t=this._container._isShowingBackdrop();if(t!==this._isInert){let e=this._element.nativeElement;this._isInert=t,t?e.setAttribute(`inert`,`true`):e.removeAttribute(`inert`)}}_shouldBeHidden(){if(this._platform.isBrowser)return!1;let{start:t,end:e}=this._container;return t!=null&&t.mode!==`over`&&t.opened||e!=null&&e.mode!==`over`&&e.opened}static ɵfac=(()=>{let t;return function(a){return(t||(t=Ay(i)))(a||i)}})();static ɵcmp=(function(){return $E({type:i,selectors:[[`mat-drawer-content`]],hostAttrs:[1,`mat-drawer-content`],hostVars:6,hostBindings:function(a,r){a&2&&(Vh(`margin-left`,r._container._contentMargins.left,`px`)(`margin-right`,r._container._contentMargins.right,`px`),Hh(`mat-drawer-content-hidden`,r._shouldBeHidden()))},features:[jw([{provide:ke$1,useExisting:i}]),lh$1],ngContentSelectors:[`*`],decls:1,vars:0,template:function(a,r){a&1&&(rw(),ow(0))},encapsulation:2})})()}return i})();var an=(()=>{class i{_elementRef=E(Lr$1);_focusTrapFactory=E(Wn);_focusMonitor=E(he$1);_platform=E(A);_ngZone=E(Ie);_renderer=E(Xa);_interactivityChecker=E($n);_doc=E(Dr$1);_isAnimating=!1;_container=E(Lr,{optional:!0});_focusTrap=null;_elementFocusedBeforeDrawerWasOpened=null;_eventCleanups;_isAttached=!1;_anchor=null;get position(){return this._position}set position(t){t=t===`end`?`end`:`start`,t!==this._position&&(this._isAttached&&this._updatePositionInParent(t),this._position=t,this.onPositionChanged.emit())}_position=`start`;get mode(){return this._mode}set mode(t){this._mode=t,this._updateFocusTrapState(),this._modeChanged.next(),this._getContent()?._drawerModeChanged()}_mode=`over`;get disableClose(){return this._disableClose}set disableClose(t){this._disableClose=lb(t)}_disableClose=!1;get autoFocus(){return this._autoFocus??(this.mode===`side`?`dialog`:`first-tabbable`)}set autoFocus(t){(t===`true`||t===`false`||t==null)&&(t=lb(t)),this._autoFocus=t}_autoFocus;get opened(){return this._opened()}set opened(t){this.toggle(lb(t))}_opened=Zo(!1);_openedVia=null;_animationStarted=new J;_animationEnd=new J;openedChange=new Ge(!0);_openedStream=this.openedChange.pipe(ln$1(t=>t),_e$1(()=>{}));openedStart=this._animationStarted.pipe(ln$1(()=>this.opened),os(void 0));_closedStream=this.openedChange.pipe(ln$1(t=>!t),_e$1(()=>{}));closedStart=this._animationStarted.pipe(ln$1(()=>!this.opened),os(void 0));_destroyed=new J;onPositionChanged=new Ge;_content;_modeChanged=new J;_injector=E(te);_changeDetectorRef=E(Y0);constructor(){this.openedChange.pipe(im(this._destroyed)).subscribe(t=>{t?(this._elementFocusedBeforeDrawerWasOpened=this._doc.activeElement,this._takeFocus()):this._isFocusWithinDrawer()&&this._restoreFocus(this._openedVia||`program`)}),this._eventCleanups=this._ngZone.runOutsideAngular(()=>{let t=this._renderer,e=this._elementRef.nativeElement;return[t.listen(e,`keydown`,a=>{a.keyCode===27&&!this.disableClose&&!Mt(a)&&this._ngZone.run(()=>{this.close(),a.stopPropagation(),a.preventDefault()})}),t.listen(e,`transitionend`,this._handleTransitionEvent),t.listen(e,`transitioncancel`,this._handleTransitionEvent)]}),this._animationEnd.subscribe(()=>{this.openedChange.emit(this.opened)})}_focusByCssSelector(t,e){let a=this._elementRef.nativeElement.querySelector(t);a&&(this._interactivityChecker.isFocusable(a)||(a.tabIndex=-1,this._ngZone.runOutsideAngular(()=>{let r=()=>{s(),o(),a.removeAttribute(`tabindex`)},s=this._renderer.listen(a,`blur`,r),o=this._renderer.listen(a,`mousedown`,r)})),a.focus(e))}_takeFocus(){if(!this._focusTrap)return;let t=this._elementRef.nativeElement;switch(this.autoFocus){case!1:case`dialog`:return;case!0:case`first-tabbable`:qv(()=>{let e=this._isAnimating?{preventScroll:!0}:void 0;!this._focusTrap.focusInitialElement(e)&&typeof t.focus==`function`&&t.focus(e)},{injector:this._injector});break;case`first-heading`:this._focusByCssSelector(`h1, h2, h3, h4, h5, h6, [role="heading"]`);break;default:this._focusByCssSelector(this.autoFocus)}}_restoreFocus(t){this.autoFocus!==`dialog`&&(this._elementFocusedBeforeDrawerWasOpened?this._focusMonitor.focusVia(this._elementFocusedBeforeDrawerWasOpened,t):this._elementRef.nativeElement.blur(),this._elementFocusedBeforeDrawerWasOpened=null)}_isFocusWithinDrawer(){let t=this._doc.activeElement;return!!t&&this._elementRef.nativeElement.contains(t)}ngAfterViewInit(){this._isAttached=!0,this._position===`end`&&this._updatePositionInParent(`end`),this._platform.isBrowser&&(this._focusTrap=this._focusTrapFactory.create(this._elementRef.nativeElement),this._updateFocusTrapState())}ngOnDestroy(){this._eventCleanups.forEach(t=>t()),this._focusTrap?.destroy(),this._anchor?.remove(),this._anchor=null,this._animationStarted.complete(),this._animationEnd.complete(),this._modeChanged.complete(),this._destroyed.next(),this._destroyed.complete()}open(t){return this.toggle(!0,t)}close(){return this.toggle(!1)}_closeViaBackdropClick(){return this._setOpen(!1,!0,`mouse`)}toggle(t=!this.opened,e){t&&e&&(this._openedVia=e);let a=this._setOpen(t,!t&&this._isFocusWithinDrawer(),this._openedVia||`program`);return t||(this._openedVia=null),a}_setOpen(t,e,a){return t===this.opened?Promise.resolve(t?`open`:`close`):(this._opened.set(t),this._getContent()?._drawerToggled(this),this._container?._transitionsEnabled?this._isAnimating?(this._setIsAnimating(!1),this._simulateAnimation()):(this._setIsAnimating(!0),setTimeout(()=>this._animationStarted.next())):this._simulateAnimation(),this._elementRef.nativeElement.classList.toggle(`mat-drawer-opened`,t),!t&&e&&this._restoreFocus(a),this._changeDetectorRef.markForCheck(),this._updateFocusTrapState(),new Promise(r=>{this.openedChange.pipe(un(1)).subscribe(s=>r(s?`open`:`close`))}))}_getContent(){return this._container?._content||this._container?._userContent}_setIsAnimating(t){t!==this._isAnimating&&(this._isAnimating=t,this._elementRef.nativeElement.classList.toggle(`mat-drawer-animating`,t))}_simulateAnimation(){setTimeout(()=>{this._animationStarted.next(),this._animationEnd.next()})}_getWidth(){return this._elementRef.nativeElement.offsetWidth||0}_updateFocusTrapState(){this._focusTrap&&(this._focusTrap.enabled=this.opened&&!!this._container?._isShowingBackdrop())}_updatePositionInParent(t){if(!this._platform.isBrowser)return;let e=this._elementRef.nativeElement,a=e.parentNode;t===`end`?(this._anchor||(this._anchor=this._doc.createComment(`mat-drawer-anchor`),a.insertBefore(this._anchor,e)),a.appendChild(e)):this._anchor&&this._anchor.parentNode.insertBefore(e,this._anchor)}_handleTransitionEvent=t=>{let e=this._elementRef.nativeElement;t.target===e&&this._ngZone.run(()=>{t.type===`transitionend`&&this._setIsAnimating(!1),this._animationEnd.next(t)})};static ɵfac=function(e){return new(e||i)};static ɵcmp=(function(){let t=[`content`];return $E({type:i,selectors:[[`mat-drawer`]],viewQuery:function(r,s){if(r&1&&kh(t,5),r&2){let o;sw(o=aw())&&(s._content=o.first)}},hostAttrs:[1,`mat-drawer`],hostVars:12,hostBindings:function(r,s){r&2&&(Th(`align`,null)(`tabIndex`,s.mode!==`side`?`-1`:null),Vh(`visibility`,!s._container&&!s.opened?`hidden`:null),Hh(`mat-drawer-end`,s.position===`end`)(`mat-drawer-over`,s.mode===`over`)(`mat-drawer-push`,s.mode===`push`)(`mat-drawer-side`,s.mode===`side`))},inputs:{position:`position`,mode:`mode`,disableClose:`disableClose`,autoFocus:`autoFocus`,opened:`opened`},outputs:{openedChange:`openedChange`,_openedStream:`opened`,openedStart:`openedStart`,_closedStream:`closed`,closedStart:`closedStart`,onPositionChanged:`positionChanged`},exportAs:[`matDrawer`],ngContentSelectors:[`*`],decls:3,vars:0,consts:[[`content`,``],[`cdkScrollable`,``,1,`mat-drawer-inner-container`]],template:function(r,s){r&1&&(rw(),_i$1(0,`div`,1,0),ow(2),il$1())},dependencies:[ke$1],encapsulation:2})})()}return i})();var rn=(()=>{class i{_dir=E(vt,{optional:!0});_element=E(Lr$1);_ngZone=E(Ie);_changeDetectorRef=E(Y0);_animationDisabled=_t$1();_transitionsEnabled=!1;_allDrawers;_drawers=new hi$1;_content;_userContent;get start(){return this._start}get end(){return this._end}get autosize(){return this._autosize}set autosize(t){this._autosize=lb(t)}_autosize=E(co);get hasBackdrop(){return this._drawerHasBackdrop(this._start)||this._drawerHasBackdrop(this._end)}set hasBackdrop(t){this._backdropOverride=t==null?null:lb(t)}_backdropOverride=null;backdropClick=new Ge;_start=null;_end=null;_left=null;_right=null;_destroyed=new J;_doCheckSubject=new J;_contentMargins={left:null,right:null};_contentMarginChanges=new J;get scrollable(){return this._userContent||this._content}_injector=E(te);constructor(){let t=E(A),e=E(Ht);this._dir?.change.pipe(im(this._destroyed)).subscribe(()=>{this._validateDrawers(),this.updateContentMargins()}),e.change().pipe(im(this._destroyed)).subscribe(()=>this.updateContentMargins()),!this._animationDisabled&&t.isBrowser&&this._ngZone.runOutsideAngular(()=>{setTimeout(()=>{this._element.nativeElement.classList.add(`mat-drawer-transition`),this._transitionsEnabled=!0},200)})}ngAfterContentInit(){this._allDrawers.changes.pipe(ou(this._allDrawers),im(this._destroyed)).subscribe(t=>{this._drawers.reset(t.filter(e=>!e._container||e._container===this)),this._drawers.notifyOnChanges()}),this._drawers.changes.pipe(ou(null)).subscribe(()=>{this._validateDrawers(),this._drawers.forEach(t=>{this._watchDrawerToggle(t),this._watchDrawerPosition(t),this._watchDrawerMode(t)}),(!this._drawers.length||this._isDrawerOpen(this._start)||this._isDrawerOpen(this._end))&&this.updateContentMargins(),this._changeDetectorRef.markForCheck()}),this._ngZone.runOutsideAngular(()=>{this._doCheckSubject.pipe(Al$1(10),im(this._destroyed)).subscribe(()=>this.updateContentMargins())})}ngOnDestroy(){this._contentMarginChanges.complete(),this._doCheckSubject.complete(),this._drawers.destroy(),this._destroyed.next(),this._destroyed.complete()}open(){this._drawers.forEach(t=>t.open())}close(){this._drawers.forEach(t=>t.close())}updateContentMargins(){let t=0,e=0;if(this._left&&this._left.opened){if(this._left.mode==`side`)t+=this._left._getWidth();else if(this._left.mode==`push`){let a=this._left._getWidth();t+=a,e-=a}}if(this._right&&this._right.opened){if(this._right.mode==`side`)e+=this._right._getWidth();else if(this._right.mode==`push`){let a=this._right._getWidth();e+=a,t-=a}}t=t||null,e=e||null,(t!==this._contentMargins.left||e!==this._contentMargins.right)&&(this._contentMargins={left:t,right:e},this._ngZone.run(()=>this._contentMarginChanges.next(this._contentMargins)))}ngDoCheck(){this._autosize&&this._isPushed()&&this._ngZone.runOutsideAngular(()=>this._doCheckSubject.next())}_watchDrawerToggle(t){t._animationStarted.pipe(im(this._drawers.changes)).subscribe(()=>{this.updateContentMargins(),this._changeDetectorRef.markForCheck()}),t.mode!==`side`&&t.openedChange.pipe(im(this._drawers.changes)).subscribe(()=>this._setContainerClass(t.opened))}_watchDrawerPosition(t){t.onPositionChanged.pipe(im(this._drawers.changes)).subscribe(()=>{qv({read:()=>this._validateDrawers()},{injector:this._injector})})}_watchDrawerMode(t){t._modeChanged.pipe(im(zg(this._drawers.changes,this._destroyed))).subscribe(()=>{this.updateContentMargins(),this._changeDetectorRef.markForCheck()})}_setContainerClass(t){let e=this._element.nativeElement.classList,a=`mat-drawer-container-has-open`;t?e.add(a):e.remove(a)}_validateDrawers(){this._start=this._end=null,this._drawers.forEach(t=>{t.position==`end`?(this._end,this._end=t):(this._start,this._start=t)}),this._right=this._left=null,this._dir&&this._dir.value===`rtl`?(this._left=this._end,this._right=this._start):(this._left=this._start,this._right=this._end)}_isPushed(){return this._isDrawerOpen(this._start)&&this._start.mode!=`over`||this._isDrawerOpen(this._end)&&this._end.mode!=`over`}_onBackdropClicked(){this.backdropClick.emit(),this._closeModalDrawersViaBackdrop()}_closeModalDrawersViaBackdrop(){[this._start,this._end].filter(t=>t&&!t.disableClose&&this._drawerHasBackdrop(t)).forEach(t=>t._closeViaBackdropClick())}_isShowingBackdrop(){return this._isDrawerOpen(this._start)&&this._drawerHasBackdrop(this._start)||this._isDrawerOpen(this._end)&&this._drawerHasBackdrop(this._end)}_isDrawerOpen(t){return t!=null&&t.opened}_drawerHasBackdrop(t){return this._backdropOverride==null?!!t&&t.mode!==`side`:this._backdropOverride}static ɵfac=function(e){return new(e||i)};static ɵcmp=(function(){let t=[[[`mat-drawer`],[`mat-sidenav`]],[[`mat-drawer-content`],[`mat-sidenav-content`]],`*`],e=[`mat-drawer, mat-sidenav`,`mat-drawer-content, mat-sidenav-content`,`*`];function a(s,o){if(s&1){let c=XD();_i$1(0,`div`,1),Ah$1(`click`,function(){qu(c);let _=tw();return Gu(_._onBackdropClicked())}),il$1()}if(s&2){let c=tw();Hh(`mat-drawer-shown`,c._isShowingBackdrop())}}function r(s,o){s&1&&(_i$1(0,`mat-drawer-content`),ow(1,2),il$1())}return $E({type:i,selectors:[[`mat-drawer-container`]],contentQueries:function(o,c,m){if(o&1&&Oh(m,Me,5)(m,an,5),o&2){let _;sw(_=aw())&&(c._content=_.first),sw(_=aw())&&(c._allDrawers=_)}},viewQuery:function(o,c){if(o&1&&kh(Me,5),o&2){let m;sw(m=aw())&&(c._userContent=m.first)}},hostAttrs:[1,`mat-drawer-container`],hostVars:2,hostBindings:function(o,c){o&2&&Hh(`mat-drawer-container-explicit-backdrop`,c._backdropOverride)},inputs:{autosize:`autosize`,hasBackdrop:`hasBackdrop`},outputs:{backdropClick:`backdropClick`},exportAs:[`matDrawerContainer`],features:[jw([{provide:Lr,useExisting:i}])],ngContentSelectors:e,decls:4,vars:2,consts:[[1,`mat-drawer-backdrop`,3,`mat-drawer-shown`],[1,`mat-drawer-backdrop`,3,`click`]],template:function(o,c){o&1&&(rw(t),BD(0,a,1,2,`div`,0),ow(1),ow(2,1),BD(3,r,2,0,`mat-drawer-content`)),o&2&&(UD(c.hasBackdrop?0:-1),dI(3),UD(c._content?-1:3))},dependencies:[Me],styles:[`.mat-drawer-container {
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
`],encapsulation:2})})()}return i})();var mo=(i,n)=>n.label;function ho(i,n){if(i&1&&(_i$1(0,`span`,6),Aw(1),il$1()),i&2){let t=tw().$implicit;dI(),ul$1(`· `,t.hint)}}function po(i,n){i&1&&_h(0,`mat-pseudo-checkbox`,7)}function go(i,n){if(i&1){let t=XD();_i$1(0,`button`,4),Ah$1(`click`,function(){let a=qu(t).$implicit,r=tw();return Gu(r.store.setTheme(a.theme))}),_h(1,`mat-icon`,2),_i$1(2,`span`,5)(3,`span`),Aw(4),BD(5,ho,2,1,`span`,6),il$1(),BD(6,po,1,0,`mat-pseudo-checkbox`,7),il$1()()}if(i&2){let t=n.$implicit;Hh(`theme-option-selected`,t.selected),Th(`aria-current`,t.selected?`true`:null),dI(),Ch(`svgIcon`,t.icon),dI(3),ul$1(` `,t.label,` `),dI(),UD(t.hint?5:-1),dI(),UD(t.selected?6:-1)}}var zr=(()=>{class i{store=E(of);options=[{theme:{mode:`manual`,variant:`light`},label:`Light`,icon:`light_mode`},{theme:{mode:`manual`,variant:`dark`},label:`Dark`,icon:`dark_mode`},{theme:{mode:`auto`,variant:`light`},label:`System`,icon:`brightness_medium`}];currentOption=en$2(()=>{let t=this.store.theme();return this.options.find(e=>t?.mode===`manual`?Vn(e.theme,t):e.theme.mode===`auto`)});systemVariant=en$2(()=>this.store.theme()?.variant===`dark`?`dark`:`light`);menuOptions=en$2(()=>{let t=this.currentOption();return this.options.map(e=>m(l({},e),{selected:e===t,hint:e.theme.mode===`auto`?`${this.systemVariant()} now`:void 0}))});currentThemeTooltip=en$2(()=>{let t=this.currentOption();return t?t.theme.mode===`auto`?`Theme: ${t.label} (${this.systemVariant()} now)`:`Theme: ${t.label}`:`Theme`});static ɵfac=function(e){return new(e||i)};static ɵcmp=$E({type:i,selectors:[[`button-theme-switcher`]],decls:6,vars:3,consts:[[`themeMenu`,`matMenu`],[`mat-list-item`,``,`data-e2e`,`navigation__button-theme`,`matTooltipPosition`,`right`,3,`matTooltip`,`matMenuTriggerFor`],[3,`svgIcon`],[`mat-menu-item`,``,`data-e2e`,`theme-button`,1,`theme-option`,3,`theme-option-selected`],[`mat-menu-item`,``,`data-e2e`,`theme-button`,1,`theme-option`,3,`click`],[1,`theme-option-row`],[`data-e2e`,`theme-button-hint`,1,`theme-option-hint`],[`appearance`,`minimal`,`state`,`checked`,`aria-hidden`,`true`,`data-e2e`,`theme-button-check`]],template:function(e,a){if(e&1&&(_i$1(0,`button`,1),_h(1,`mat-icon`,2),il$1(),_i$1(2,`mat-menu`,null,0),GD(4,go,7,7,`button`,3,mo),il$1()),e&2){let r=lw(3);Ch(`matTooltip`,a.currentThemeTooltip())(`matMenuTriggerFor`,r),dI(),Ch(`svgIcon`,a.currentOption()?.icon??``),dI(3),zD(a.menuOptions())}},dependencies:[Xt,ue,he,tn$1,ie,fe,en$1,ut],styles:[`[_nghost-%COMP%]{position:relative;overflow:hidden;width:100%;height:48px;display:block}.theme-option-row[_ngcontent-%COMP%]{display:flex;align-items:center;justify-content:space-between;gap:16px}.theme-option-hint[_ngcontent-%COMP%]{opacity:.6}.theme-option-selected[_ngcontent-%COMP%]:not(:hover,:focus){background-color:var(--%NS%mat-option-selected-state-layer-color, #abf853);color:var(--%NS%mat-option-selected-state-label-text-color, #2e4f00);--%NS%mat-pseudo-checkbox-minimal-selected-checkmark-color: var( --%NS%mat-option-selected-state-label-text-color, #2e4f00 )}
/*# sourceMappingURL=button-theme-switcher-2655KYPD.css.map */`]})}return i})();var Bt=(()=>{class i{transform(t){let e=Sh(t),a=typeof t==`string`?t:null,r=e?.state??a;if(e&&Zr$1(e))return`pause_circle`;if(!r)return`timer-logo`;switch(r){case w.active:return`play_circle`;case w.finished:return`check_circle`;case w.dropped:return`delete`;default:return Tn(r)}}static ɵfac=function(e){return new(e||i)};static ɵpipe=QE({name:`taskStateIcon`,type:i,pure:!0})}return i})();var Fr=(()=>{class i{document=E(Dr$1);setIcon(t){this.document.querySelector(`link[rel="icon"]`)?.setAttribute(`href`,t)}static ɵfac=function(e){return new(e||i)};static ɵprov=kr$1({token:i,factory:i.ɵfac})}return i})();var _o=4e4;var Br=(()=>{class i{store=E(of);import(t){let e=t.target;if(!(e instanceof HTMLInputElement))return;let a=e?.files?.[0];if(!a)return;let r=new FileReader;r.addEventListener(`load`,()=>{typeof r.result==`string`&&this.store.loadTasks(ps$1(JSON.parse(r.result)))},{once:!0}),r.readAsText(a)}export(){let t=JSON.stringify(fs$1(this.store.tasks()),null,`  `),e=URL.createObjectURL(new Blob([t],{type:`application/json;charset=utf-8;`})),a=document.createElement(`a`);a.href=e,a.download=`timer-data.json`,a.click(),setTimeout(()=>URL.revokeObjectURL(e),_o)}static ɵfac=function(e){return new(e||i)};static ɵprov=kr$1({token:i,factory:i.ɵfac})}return i})();var Vr=(()=>{class i{router=E(z);importExport=E(Br);favicon=E(Fr);store=E(of);routedDialogs=E(hs$1);taskState=w;constructor(){Nr$1([{hotkey:`?`,callback:()=>this.routedDialogs.navigate([`help`,`hotkeys`]),options:{meta:{name:`Show / hide this help menu`,group:`General`}}},{hotkey:Ui$1,callback:()=>this.router.navigate([`all`],{queryParamsHandling:`merge`}),options:{meta:{name:`Go to all tasks`,group:`Navigation`}}},{hotkey:Bi$1,callback:()=>this.router.navigate([w.active],{queryParamsHandling:`merge`}),options:{meta:{name:`Go to active tasks`,group:`Navigation`}}},{hotkey:zi,callback:()=>this.router.navigate([w.finished],{queryParamsHandling:`merge`}),options:{meta:{name:`Go to finished tasks`,group:`Navigation`}}}]),Ia(()=>{this.store.isAnyTaskActive()?this.favicon.setIcon(`assets/favicon-active.svg`):this.favicon.setIcon(`assets/favicon.svg`)})}import(t){this.importExport.import(t)}export(){this.importExport.export()}openHelp(){this.routedDialogs.navigate([`help`])}static ɵfac=function(e){return new(e||i)};static ɵcmp=$E({type:i,selectors:[[`app-root`]],decls:34,vars:18,consts:[[`rlaActive`,`routerLinkActive`],[`rlaFinished`,`routerLinkActive`],[`rlaDropped`,`routerLinkActive`],[`importExportMenu`,`matMenu`],[`mode`,`side`,3,`opened`,`disableClose`],[1,`drawer-container`,`list-centered-icons`],[`mat-list-item`,``,`routerLink`,`all`,`queryParamsHandling`,`merge`,`routerLinkActive`,`nav-link-active`,`data-e2e`,`navigation__button-tasks-all`,`matTooltip`,`All tasks`,1,`link-all`],[`src`,`assets/favicon.svg`,`alt`,`Timer`],[1,`states`],[`mat-list-item`,``,`routerLinkActive`,``,`queryParamsHandling`,`merge`,`matTooltip`,`Active tasks`,`data-e2e`,`navigation__button-tasks-active`,3,`activated`,`routerLink`],[3,`svgIcon`],[`mat-list-item`,``,`routerLinkActive`,``,`queryParamsHandling`,`merge`,`matTooltip`,`Finished tasks`,`data-e2e`,`navigation__button-tasks-finished`,3,`activated`,`routerLink`],[`mat-list-item`,``,`routerLinkActive`,``,`queryParamsHandling`,`merge`,`matTooltip`,`Dropped tasks`,`data-e2e`,`navigation__button-tasks-dropped`,3,`activated`,`routerLink`],[`mat-list-item`,``,`matTooltip`,`Help`,`data-e2e`,`navigation__button-help`,3,`click`],[`svgIcon`,`help`],[`mat-list-item`,``,`matTooltip`,`Import/Export`,`data-e2e`,`navigation__button-import-export`,3,`matMenuTriggerFor`],[`svgIcon`,`swap_vert`],[`mat-menu-item`,``,1,`import-label`],[`type`,`file`,`data-e2e`,`navigation__input-import`,3,`change`],[`mat-menu-item`,``,`data-e2e`,`navigation__button-export`,3,`click`],[`cdkDropListGroup`,``]],template:function(e,a){if(e&1&&(_i$1(0,`mat-drawer-container`)(1,`mat-drawer`,4)(2,`div`,5)(3,`mat-nav-list`)(4,`a`,6),_h(5,`img`,7),il$1()(),_i$1(6,`mat-nav-list`,8)(7,`a`,9,0),_h(9,`mat-icon`,10),$w(10,`taskStateIcon`),il$1(),_i$1(11,`a`,11,1),_h(13,`mat-icon`,10),$w(14,`taskStateIcon`),il$1(),_i$1(15,`a`,12,2),_h(17,`mat-icon`,10),$w(18,`taskStateIcon`),il$1()(),_i$1(19,`mat-action-list`)(20,`button`,13),Ah$1(`click`,function(){return a.openHelp()}),_h(21,`mat-icon`,14),il$1(),_i$1(22,`button`,15),_h(23,`mat-icon`,16),il$1(),_i$1(24,`mat-menu`,null,3)(26,`label`,17)(27,`input`,18),Ah$1(`change`,function(s){return a.import(s)}),il$1(),Aw(28,` Import `),il$1(),_i$1(29,`button`,19),Ah$1(`click`,function(){return a.export()}),Aw(30,`Export`),il$1()(),_h(31,`button-theme-switcher`),il$1()()(),_i$1(32,`mat-drawer-content`,20),_h(33,`router-outlet`),il$1()()),e&2){let r=lw(8),s=lw(12),o=lw(16),c=lw(25);dI(),Ch(`opened`,!0)(`disableClose`,!0),dI(6),Ch(`activated`,r.isActive)(`routerLink`,a.taskState.active),dI(2),Ch(`svgIcon`,Ww(10,12,a.taskState.active)),dI(2),Ch(`activated`,s.isActive)(`routerLink`,a.taskState.finished),dI(2),Ch(`svgIcon`,Ww(14,14,a.taskState.finished)),dI(2),Ch(`activated`,o.isActive)(`routerLink`,a.taskState.dropped),dI(2),Ch(`svgIcon`,Ww(18,16,a.taskState.dropped)),dI(5),Ch(`matMenuTriggerFor`,c)}},dependencies:[rn,an,Me,en$1,ie,fe,oi,he,Ar,ue,Xt,si,Pr,_e,Hl$1,Br$1,zr,Bt],styles:[`[_nghost-%COMP%]{flex:1;display:flex;flex-direction:column}.link-all[_ngcontent-%COMP%]   img[_ngcontent-%COMP%]{width:32px;height:32px;vertical-align:middle}mat-drawer[_ngcontent-%COMP%]{border-right:1px solid var(--%NS%mat-menu-divider-color)}mat-drawer-container[_ngcontent-%COMP%]{flex:1}mat-drawer-content[_ngcontent-%COMP%]{display:flex}.drawer-container[_ngcontent-%COMP%]{height:100%;display:flex;flex-direction:column;padding-bottom:1rem;box-sizing:border-box;overflow-x:hidden}.states[_ngcontent-%COMP%]{margin-top:auto;margin-bottom:auto}.import-label[_ngcontent-%COMP%]{position:relative;cursor:pointer}.import-label[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]{width:100%;height:100%;position:absolute;opacity:0;z-index:-1}
/*# sourceMappingURL=app-2CR3CYWN.css.map */`]})}return i})();var qr=(i,n)=>{let t=i.params.state;return t&&bh(t)||t===`all`?!0:new le$1(E(z).parseUrl(`/active`))};var jr=i=>{if(E(of).tasks().has(i.params.taskId))return!0;let t=E(z),r=i.parent?.params??{},{state:e=`active`}=r,a=n(r,[`state`]);return t.createUrlTree([e,a],{queryParams:i.queryParams})};var sn=i=>{let n=i.children.find(t=>t.outlet===g);return n?sn(n):i.paramMap.get(`taskId`)};var Hr=(i,n)=>{let t=E(z),e=E(te),a=!sn(i.root)!=!sn(n.root);return!t.navigated||!a||!document.startViewTransition||matchMedia(`(prefers-reduced-motion: reduce)`).matches?!0:new Promise(r=>{document.startViewTransition(()=>(r(!0),new Promise(o=>qv({read:()=>setTimeout(o)},{injector:e})))).ready.catch(()=>{})})};var Wr=(i,n)=>Hr(E(z).routerState.snapshot,n);var Zr=(i,n,t,e)=>Hr(t,e);var ms={add:`<svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#currentColor"><path d="M440-440H200v-80h240v-240h80v240h240v80H520v240h-80v-240Z"/></svg>
`,arrow_back:`<svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#currentColor"><path d="m313-440 224 224-57 56-320-320 320-320 57 56-224 224h487v80H313Z"/></svg>
`,brightness_medium:`<svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="currentColor"><path d="M480-28 346-160H160v-186L28-480l132-134v-186h186l134-132 134 132h186v186l132 134-132 134v186H614L480-28Zm0-252q83 0 141.5-58.5T680-480q0-83-58.5-141.5T480-680v400Zm0 140 100-100h140v-140l100-100-100-100v-140H580L480-820 380-720H240v140L140-480l100 100v140h140l100 100Zm0-340Z"/></svg>
`,check_circle:`<svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#currentColor"><path d="m424-296 282-282-56-56-226 226-114-114-56 56 170 170Zm56 216q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 83-31.5 156T763-197q-54 54-127 85.5T480-80Zm0-80q134 0 227-93t93-227q0-134-93-227t-227-93q-134 0-227 93t-93 227q0 134 93 227t227 93Zm0-320Z"/></svg>
`,close_small:`<svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#currentColor"><path d="m336-280-56-56 144-144-144-143 56-56 144 144 143-144 56 56-144 143 144 144-56 56-143-144-144 144Z"/></svg>
`,dark_mode:`<svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#currentColor"><path d="M480-120q-150 0-255-105T120-480q0-150 105-255t255-105q14 0 27.5 1t26.5 3q-41 29-65.5 75.5T444-660q0 90 63 153t153 63q55 0 101-24.5t75-65.5q2 13 3 26.5t1 27.5q0 150-105 255T480-120Zm0-80q88 0 158-48.5T740-375q-20 5-40 8t-40 3q-123 0-209.5-86.5T364-660q0-20 3-40t8-40q-78 32-126.5 102T200-480q0 116 82 198t198 82Zm-10-270Z"/></svg>
`,date_range:`<svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="currentColor
"><path d="M320-400q-17 0-28.5-11.5T280-440q0-17 11.5-28.5T320-480q17 0 28.5 11.5T360-440q0 17-11.5 28.5T320-400Zm160 0q-17 0-28.5-11.5T440-440q0-17 11.5-28.5T480-480q17 0 28.5 11.5T520-440q0 17-11.5 28.5T480-400Zm160 0q-17 0-28.5-11.5T600-440q0-17 11.5-28.5T640-480q17 0 28.5 11.5T680-440q0 17-11.5 28.5T640-400ZM200-80q-33 0-56.5-23.5T120-160v-560q0-33 23.5-56.5T200-800h40v-80h80v80h320v-80h80v80h40q33 0 56.5 23.5T840-720v560q0 33-23.5 56.5T760-80H200Zm0-80h560v-400H200v400Zm0-480h560v-80H200v80Zm0 0v-80 80Z"/></svg>
`,delete:`<svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#currentColor"><path d="M280-120q-33 0-56.5-23.5T200-200v-520h-40v-80h200v-40h240v40h200v80h-40v520q0 33-23.5 56.5T680-120H280Zm400-600H280v520h400v-520ZM360-280h80v-360h-80v360Zm160 0h80v-360h-80v360ZM280-720v520-520Z"/></svg>
`,filter_list:`<svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#currentColor"><path d="M400-240v-80h160v80H400ZM240-440v-80h480v80H240ZM120-640v-80h720v80H120Z"/></svg>
`,help:`<svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#currentColor"><path d="M478-240q21 0 35.5-14.5T528-290q0-21-14.5-35.5T478-340q-21 0-35.5 14.5T428-290q0 21 14.5 35.5T478-240Zm-36-154h74q0-33 7.5-52t42.5-52q26-26 41-49.5t15-56.5q0-56-41-86t-97-30q-57 0-92.5 30T342-618l66 26q5-18 22.5-39t53.5-21q32 0 48 17.5t16 38.5q0 20-12 37.5T506-526q-44 39-54 59t-10 73Zm38 314q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 83-31.5 156T763-197q-54 54-127 85.5T480-80Zm0-80q134 0 227-93t93-227q0-134-93-227t-227-93q-134 0-227 93t-93 227q0 134 93 227t227 93Zm0-320Z"/></svg>
`,light_mode:`<svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#currentColor"><path d="M480-360q50 0 85-35t35-85q0-50-35-85t-85-35q-50 0-85 35t-35 85q0 50 35 85t85 35Zm0 80q-83 0-141.5-58.5T280-480q0-83 58.5-141.5T480-680q83 0 141.5 58.5T680-480q0 83-58.5 141.5T480-280ZM200-440H40v-80h160v80Zm720 0H760v-80h160v80ZM440-760v-160h80v160h-80Zm0 720v-160h80v160h-80ZM256-650l-101-97 57-59 96 100-52 56Zm492 496-97-101 53-55 101 97-57 59Zm-98-550 97-101 59 57-100 96-56-52ZM154-212l101-97 55 53-97 101-59-57Zm326-268Z"/></svg>
`,more_vert:`<svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#currentColor"><path d="M480-160q-33 0-56.5-23.5T400-240q0-33 23.5-56.5T480-320q33 0 56.5 23.5T560-240q0 33-23.5 56.5T480-160Zm0-240q-33 0-56.5-23.5T400-480q0-33 23.5-56.5T480-560q33 0 56.5 23.5T560-480q0 33-23.5 56.5T480-400Zm0-240q-33 0-56.5-23.5T400-720q0-33 23.5-56.5T480-800q33 0 56.5 23.5T560-720q0 33-23.5 56.5T480-640Z"/></svg>
`,pause:`<svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#currentColor"><path d="M560-200v-560h160v560H560Zm-320 0v-560h160v560H240Z"/></svg>
`,pause_circle:`<svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#currentColor"><path d="M360-320h80v-320h-80v320Zm160 0h80v-320h-80v320ZM480-80q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 83-31.5 156T763-197q-54 54-127 85.5T480-80Zm0-80q134 0 227-93t93-227q0-134-93-227t-227-93q-134 0-227 93t-93 227q0 134 93 227t227 93Zm0-320Z"/></svg>
`,play_arrow:`<svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#currentColor"><path d="M320-200v-560l440 280-440 280Z"/></svg>
`,play_circle:`<svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="currentColor"><path d="m380-300 280-180-280-180v360ZM480-80q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 83-31.5 156T763-197q-54 54-127 85.5T480-80Zm0-80q134 0 227-93t93-227q0-134-93-227t-227-93q-134 0-227 93t-93 227q0 134 93 227t227 93Zm0-320Z"/></svg>
`,search:`<svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#currentColor"><path d="M784-120 532-372q-30 24-69 38t-83 14q-109 0-184.5-75.5T120-580q0-109 75.5-184.5T380-840q109 0 184.5 75.5T640-580q0 44-14 83t-38 69l252 252-56 56ZM380-400q75 0 127.5-52.5T560-580q0-75-52.5-127.5T380-760q-75 0-127.5 52.5T200-580q0 75 52.5 127.5T380-400Z"/></svg>
`,swap_vert:`<svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#currentColor"><path d="M320-440v-287L217-624l-57-56 200-200 200 200-57 56-103-103v287h-80ZM600-80 400-280l57-56 103 103v-287h80v287l103-103 57 56L600-80Z"/></svg>
`};var ds=150;var Ao=15e3;var Lo=`https://github.com/Klaster1/timer-5/issues/new`;var zo=2e3;var on=i=>{let t=(String(i?.message??i).split(/\n\s*at /,1)[0]??``).replace(/https?:\/\/\S*\//g,``).replace(/\s+/g,` `);return t.length>ds?`${t.slice(0,ds)}\u2026`:t};var hs=i=>{let n=i?.cause,t=n instanceof Error?n:i,e=String(t?.message??t),a=t?.stack??``,s=[`**What were you doing when this appeared?**`,``,``,`**Error**`,"```",(a.includes(e)?a:`${e}
${a}`).slice(0,zo),"```",``,`**Browser:** ${navigator.userAgent}`].join(`
`);return`${Lo}?${new URLSearchParams({title:on(i),body:s})}`};var li=class extends Ye{injector=E(te);toastOpen=!1;handleError(n){super.handleError(n);let t=on(n);if(t.includes(`ResizeObserver loop`)||this.toastOpen)return;this.toastOpen=!0;let e=this.injector.get(ce).open(t,`Report issue`,{duration:Ao,panelClass:`error-toast`});e.onAction().subscribe(()=>window.open(hs(n),`_blank`,`noopener`)),e.afterDismissed().subscribe(()=>this.toastOpen=!1)}};var ln=i=>{let n=document.createElement(`p`);n.className=`startup-error`,n.role=`alert`;let t=document.createElement(`a`);throw t.href=hs(i),t.target=`_blank`,t.rel=`noopener`,t.textContent=`Report issue`,n.append(`The app failed to start: ${on(i)} `,t),document.body.append(n),i};var Fo=.3;var Bo=4;var Vo=i=>i.split(/(\s+)/).map(n=>/\d/.test(n)&&!/^['=!^"]/.test(n)&&!n.endsWith(`$`)?`'${n}`:n).join(``);var ci=(()=>{class i{worker;ids=[];names=[];synced;lowerNames=[];lowered;queue=Promise.resolve();constructor(){E(ie$1).onDestroy(()=>this.worker?.terminate())}prepare(t){return this.enqueue(async()=>{await this.sync(t)})}release(){return this.enqueue(async()=>{this.worker?.terminate(),this.worker=void 0,this.ids=[],this.names=[],this.synced=void 0,this.lowerNames=[],this.lowered=void 0})}search(t,e){let a=this.exactMatches(t,e);return a.size?Promise.resolve(a):this.enqueue(async()=>{let s=await(await this.sync(e)).search(Vo(t));return new Map(s.map(({refIndex:o,score:c})=>[this.ids[o],c??0]))})}exactMatches(t,e){this.lowered!==e&&(this.lowerNames=e.map(s=>s.name.toLowerCase()),this.lowered=e);let a=t.toLowerCase(),r=/* @__PURE__ */ new Map;return this.lowerNames.forEach((s,o)=>s.includes(a)&&r.set(e[o].id,0)),r}enqueue(t){let e=this.queue.then(t,t);return this.queue=e.catch(()=>{}),e}async sync(t){if(this.worker&&this.synced===t)return this.worker;let e=t.map(r=>r.name),a=e.length===this.names.length&&t.every((r,s)=>r.id===this.ids[s]&&e[s]===this.names[s]);if(this.worker&&a)return this.synced=t,this.worker;if(this.worker)await this.worker.setCollection(e);else{let{FuseWorker:r}=await import(`./chunk-Dqg7J6vJ.js`);this.worker=new r(e,{useExtendedSearch:!0,threshold:Fo,ignoreLocation:!0,shouldSort:!1,includeScore:!0},{numWorkers:Bo,workerUrl:new URL(`assets/fuse.worker.mjs`,document.baseURI)})}return this.ids=t.map(r=>r.id),this.names=e,this.synced=t,this.worker}static ɵfac=function(e){return new(e||i)};static ɵprov=kr$1({token:i,factory:i.ɵfac})}return i})();var U=class extends Error{};var cn=`Times are ISO 8601 in the user's local time zone, with the UTC offset, for example "2026-11-05T09:30:00.000+01:00". Durations are in milliseconds.`;var ps=`Accepts an ISO 8601 date-time with an offset ("2026-11-05T09:30:00+01:00") or without one (local time), or a date ("2026-11-05", local midnight).`;var di=`Sessions are numbered from 0, in the order get_task lists them.`;var qt=i=>ch(i);var ws=i=>Ze(i)?qt(i):null;var _t=i=>JSON.stringify(i)??String(i);var hn=(i,n)=>{let t=i[n];if(typeof t!=`string`||!t.trim())throw new U(`Input "${n}" must be a non-empty string, got ${_t(t)}.`);return t.trim()};var gs=(i,n,t)=>{let e=i[n];if(e==null)return t;if(typeof e!=`boolean`)throw new U(`Input "${n}" must be true or false, got ${_t(e)}.`);return e};var qo=(i,n,t,e,a)=>{let r=i[n];if(r==null)return t;if(typeof r!=`number`||!Number.isInteger(r)||r<e||r>a)throw new U(`Input "${n}" must be an integer from ${e} to ${a}, got ${_t(r)}.`);return r};var _s=[w.active,w.finished,w.dropped];var us=(i,n,t)=>{let e=i[n];if(e==null)return;let a=t.find(r=>r===e);if(!a)throw new U(`Input "${n}" must be one of ${t.join(`, `)}, got ${_t(e)}.`);return a};var xs=(i,n)=>{let t=typeof n==`string`?rh(n):void 0;if(!t)throw new U(`Input "${i}" must be an ISO 8601 date or date-time, got ${_t(n)}.`);return t.epochMilliseconds};var mn=(i,n)=>xs(n,i[n]);var jo=(i,n)=>{let t=i[n];return t==null?void 0:xs(n,t)};var Y=(i,n)=>{let t=hn(i,`taskId`),e=n.tasks().get(t);if(!e)throw new U(`No task with id ${_t(t)}.`);return e};var fs=(i,n)=>{let t=i.sessionIndex;if(typeof t!=`number`||!Number.isInteger(t)||t<0||t>=n.sessions.length)throw new U(`Task ${_t(n.id)} has no session ${_t(t)}; it has ${n.sessions.length} sessions, numbered from 0.`);return t};var Ct=(i,n)=>({id:i.id,name:i.name,state:i.state,running:Zr$1(i),totalMs:lu(i)(n),lastSessionStart:ws(i.sessions.at(-1)?.start)});var Ho=(i,n,t,e)=>Math.max(0,Math.min(Ze(i.end)?i.end:e,t)-Math.max(i.start,n));var gt=(i,n)=>m(l({},i),{execute:async t=>{let e=E(of);try{return JSON.stringify(await n(t??{},e,Nn()))}catch(a){if(a instanceof U)return JSON.stringify({error:a.message});throw a}}});var Vt={type:`string`,description:`The task id, as returned by list_tasks.`};var bs={type:`integer`,minimum:0,description:di};var mi=i=>({type:`string`,description:i});var dn={readOnlyHint:!0};var vs={consequentialHint:!0};var ks=[gt({name:`list_tasks`,description:`Lists the time tracker tasks in the order the app shows them: tasks without sessions first, then running tasks, then the rest by most recent session start. With a "query" that finds names by typo, the closest names come first. "totalMs" is the time tracked so far, a running session counted up to now. "total" is the number of matching tasks, "tasks" holds at most "limit" of them. ${cn}`,inputSchema:{type:`object`,properties:{state:{type:`string`,enum:[`active`,`finished`,`dropped`,`all`],description:`Only tasks in this state. Default "active".`},query:{type:`string`,description:`Only tasks whose name contains this text, case-insensitive. When no name does, the tasks whose name matches every word of it, a typo allowed in each word without a digit. Operators: 'text includes it exactly, ^text starts with, text$ ends with, !text excludes, a | b is either.`},runningOnly:{type:`boolean`,description:`Only tasks with a running session. Default false.`},limit:{type:`integer`,minimum:1,maximum:500,description:`Most tasks to return. Default 50.`}}},annotations:dn},async(i,n,t)=>{let e=us(i,`state`,[..._s,`all`])??w.active,a=typeof i.query==`string`?i.query:void 0,r=gs(i,`runningOnly`,!1),s=qo(i,`limit`,50,1,500),o=E(ci),c=a?.trim()?await o.search(a.trim(),n.allTasks()):void 0,m=Ah({state:e},n.allTasks(),c).filter(_=>!r||Zr$1(_));return{total:m.length,tasks:m.slice(0,s).map(_=>Ct(_,t))}}),gt({name:`get_task`,description:`Returns one task with all its sessions. "end" is null while the session runs, and its "durationMs" counts up to now. ${di} ${cn}`,inputSchema:{type:`object`,properties:{taskId:Vt},required:[`taskId`]},annotations:dn},(i,n,t)=>{let e=Y(i,n);return m(l({},Ct(e,t)),{sessions:e.sessions.map((a,r)=>({index:r,start:qt(a.start),end:ws(a.end),durationMs:(Ze(a.end)?a.end:t)-a.start}))})}),gt({name:`get_time_report`,description:`Reports the time tracked per task between "from" (inclusive) and "to" (exclusive). A session that crosses an edge counts only for the part inside the range, and a running session counts up to now. Tasks with no time in the range are left out. Tasks are sorted by time, longest first. ${ps} ${cn}`,inputSchema:{type:`object`,properties:{from:mi(`Start of the range, inclusive.`),to:mi(`End of the range, exclusive. A bare date is the start of that day, so a "to" of 2026-11-06 covers all of 2026-11-05.`)},required:[`from`,`to`]},annotations:dn},(i,n,t)=>{let e=mn(i,`from`),a=mn(i,`to`);if(a<=e)throw new U(`Input "to" (${qt(a)}) must be after "from" (${qt(e)}).`);let r=n.allTasks().map(s=>({id:s.id,name:s.name,totalMs:s.sessions.reduce((o,c)=>o+Ho(c,e,a,t),0)})).filter(s=>s.totalMs>0).sort((s,o)=>o.totalMs-s.totalMs||s.name.localeCompare(o.name));return{from:qt(e),to:qt(a),totalMs:r.reduce((s,o)=>s+o.totalMs,0),tasks:r}}),gt({name:`create_task`,description:`Creates an active task and opens it in the app. With "start" true, also starts a session now. Returns the new task, including its id.`,inputSchema:{type:`object`,properties:{name:{type:`string`,description:`The task name.`},start:{type:`boolean`,description:`Start a session right away. Default false.`}},required:[`name`]}},(i,n,t)=>{let e=hn(i,`name`),a=gs(i,`start`,!1),r=n.createTask(e);return a&&n.startTask(r,t),Ct(Y({taskId:r},n),t)}),gt({name:`start_task`,description:`Starts a session on a task now. A finished or dropped task becomes active. Fails if the task already has a running session.`,inputSchema:{type:`object`,properties:{taskId:Vt},required:[`taskId`]}},(i,n,t)=>{let e=Y(i,n);if(Zr$1(e))throw new U(`Task ${_t(e.id)} is already running.`);return n.startTask(e.id,t),Ct(Y(i,n),t)}),gt({name:`stop_task`,description:`Ends the running session of a task now. Fails if the task is not running.`,inputSchema:{type:`object`,properties:{taskId:Vt},required:[`taskId`]}},(i,n,t)=>{let e=Y(i,n);if(!Zr$1(e))throw new U(`Task ${_t(e.id)} is not running.`);return n.stopTask(e.id,t),Ct(Y(i,n),t)}),gt({name:`rename_task`,description:`Changes the name of a task.`,inputSchema:{type:`object`,properties:{taskId:Vt,name:{type:`string`,description:`The new task name.`}},required:[`taskId`,`name`]}},(i,n,t)=>{let e=Y(i,n);return n.renameTask(e.id,hn(i,`name`)),Ct(Y(i,n),t)}),gt({name:`set_task_state`,description:`Moves a task to the active, finished or dropped list. Moving a running task to finished or dropped stops its running session.`,inputSchema:{type:`object`,properties:{taskId:Vt,state:{type:`string`,enum:[`active`,`finished`,`dropped`],description:`The new task state.`}},required:[`taskId`,`state`]}},(i,n,t)=>{let e=Y(i,n),a=us(i,`state`,_s);if(!a)throw new U(`Input "state" is required.`);return n.updateTaskState(e.id,a),Ct(Y(i,n),t)}),gt({name:`edit_session`,description:`Changes the start and end of one session. Omit "end" to make the session running, which fails if another session of the task is running. "end" must not be before "start". ${di} ${ps}`,inputSchema:{type:`object`,properties:{taskId:Vt,sessionIndex:bs,start:mi(`The new session start.`),end:mi(`The new session end. Omit for a running session.`)},required:[`taskId`,`sessionIndex`,`start`]}},(i,n,t)=>{let e=Y(i,n),a=fs(i,e),r=mn(i,`start`),s=jo(i,`end`);if(s!==void 0&&s<r)throw new U(`Input "end" (${qt(s)}) must not be before "start" (${qt(r)}).`);if(s===void 0&&e.sessions.some((o,c)=>c!==a&&Jr(o)))throw new U(`Task ${_t(e.id)} already has another running session.`);return n.editSession(e.id,a,{start:r,end:s}),Ct(Y(i,n),t)}),gt({name:`delete_session`,description:`Deletes one session of a task for good. Ask the user to confirm before you call this tool. Later sessions move down by one index. ${di}`,inputSchema:{type:`object`,properties:{taskId:Vt,sessionIndex:bs},required:[`taskId`,`sessionIndex`]},annotations:vs},(i,n,t)=>{let e=Y(i,n),a=e.sessions[fs(i,e)];return a&&n.deleteSession(e.id,su(a)),Ct(Y(i,n),t)}),gt({name:`delete_task`,description:`Deletes a task and all its sessions for good. Ask the user to confirm before you call this tool.`,inputSchema:{type:`object`,properties:{taskId:Vt},required:[`taskId`]},annotations:vs},(i,n)=>{let t=Y(i,n);return n.deleteTask(t.id),{deleted:{id:t.id,name:t.name}}})];var Wo=(()=>{class i{static ɵfac=function(e){return new(e||i)};static ɵdir=zE({type:i,selectors:[[`mat-toolbar-row`]],hostAttrs:[1,`mat-toolbar-row`],exportAs:[`matToolbarRow`]})}return i})();var hi=(()=>{class i{_elementRef=E(Lr$1);_platform=E(A);_document=E(Dr$1);color;_toolbarRows;ngAfterViewInit(){this._platform.isBrowser&&(this._checkToolbarMixedModes(),this._toolbarRows.changes.subscribe(()=>this._checkToolbarMixedModes()))}_checkToolbarMixedModes(){this._toolbarRows.length}static ɵfac=function(e){return new(e||i)};static ɵcmp=(function(){let t=[`*`,[[`mat-toolbar-row`]]];return $E({type:i,selectors:[[`mat-toolbar`]],contentQueries:function(r,s,o){if(r&1&&Oh(o,Wo,5),r&2){let c;sw(c=aw())&&(s._toolbarRows=c)}},hostAttrs:[1,`mat-toolbar`],hostVars:6,hostBindings:function(r,s){r&2&&(Ew(s.color?`mat-`+s.color:``),Hh(`mat-toolbar-multiple-rows`,s._toolbarRows.length>0)(`mat-toolbar-single-row`,s._toolbarRows.length===0))},inputs:{color:`color`},exportAs:[`matToolbar`],ngContentSelectors:[`*`,`mat-toolbar-row`],decls:2,vars:0,template:function(r,s){r&1&&(rw(t),ow(0),ow(1,1))},styles:[`.mat-toolbar {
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
`],encapsulation:2})})()}return i})();var ys=(()=>{class i{static ɵfac=function(e){return new(e||i)};static ɵmod=WE({type:i});static ɵinj=wu({imports:[Ut]})}return i})();var pe=(()=>{class i{transform(t){switch(t){case w.active:return`Active`;case w.dropped:return`Dropped`;case w.finished:return`Finished`;case`all`:return`All`;case void 0:return`😵`;default:return Tn(t)}}static ɵfac=function(e){return new(e||i)};static ɵpipe=QE({name:`taskState`,type:i,pure:!0})}return i})();var Uo=6e3;var pi=(()=>{class i{store=E(of);snackbar=E(ce);change(t,e){let a=ru(t),r=t.state;if(this.store.updateTaskState(t.id,e),!a||e===w.active)return;let s=new pe().transform(e);this.snackbar.open(`Stopped \u201C${t.name}\u201D and moved it to ${s}`,`Undo`,{duration:Uo}).onAction().subscribe(()=>this.store.reopenTask(t.id,r,a.start))}static ɵfac=function(e){return new(e||i)};static ɵprov=kr$1({token:i,factory:i.ɵfac})}return i})();var Go=i=>[`tasks`,i,`rename`];function $o(i,n){if(i&1){let t=XD();_i$1(0,`button`,9),_h(1,`mat-icon`,6),$w(2,`taskStateIcon`),Aw(3),$w(4,`taskState`),il$1(),_i$1(5,`a`,10),Aw(6,` Rename `),il$1(),_i$1(7,`button`,11),Ah$1(`click`,function(){qu(t);let a=tw(2);return Gu(a.deleteTask())}),Aw(8,` Delete `),il$1()}if(i&2){let t=tw(),e=lw(6);Ch(`mat-menu-trigger-for`,e),dI(),Ch(`svgIcon`,Ww(2,4,t.state)),dI(2),ul$1(` State: `,Ww(4,6,t.state),` `),dI(2),Ch(`dialogLink`,Hw(8,Go,t.id))}}function Qo(i,n){if(i&1){let t=XD();_i$1(0,`button`,2),Ah$1(`click`,function(a){return qu(t),a.stopPropagation(),Gu(a.preventDefault())}),_h(1,`mat-icon`,3),il$1(),_i$1(2,`mat-menu`,null,0),dh(4,$o,9,10,`ng-template`,4),il$1(),_i$1(5,`mat-menu`,null,1)(7,`button`,5),Ah$1(`click`,function(){qu(t);let a=tw();return Gu(a.changeTaskState(a.taskState.active))}),_h(8,`mat-icon`,6),$w(9,`taskStateIcon`),Aw(10,`Change to active `),il$1(),_i$1(11,`button`,7),Ah$1(`click`,function(){qu(t);let a=tw();return Gu(a.changeTaskState(a.taskState.finished))}),_h(12,`mat-icon`,6),$w(13,`taskStateIcon`),Aw(14,`Change to finished `),il$1(),_i$1(15,`button`,8),Ah$1(`click`,function(){qu(t);let a=tw();return Gu(a.changeTaskState(a.taskState.dropped))}),_h(16,`mat-icon`,6),$w(17,`taskStateIcon`),Aw(18,`Change to dropped `),il$1()()}if(i&2){let t=n,e=lw(3),a=tw();Ch(`matMenuTriggerFor`,e),dI(7),Ch(`disabled`,t.state===a.taskState.active)(`matTooltipDisabled`,t.state!==a.taskState.active),dI(),Ch(`svgIcon`,Ww(9,10,a.taskState.active)),dI(3),Ch(`disabled`,t.state===a.taskState.finished)(`matTooltipDisabled`,t.state!==a.taskState.finished),dI(),Ch(`svgIcon`,Ww(13,12,a.taskState.finished)),dI(3),Ch(`disabled`,t.state===a.taskState.dropped)(`matTooltipDisabled`,t.state!==a.taskState.dropped),dI(),Ch(`svgIcon`,Ww(17,14,a.taskState.dropped))}}var gi=(()=>{class i{store=E(of);taskStateChanger=E(pi);task=G0();taskState=w;deleteTask(){let t=this.task();t&&this.store.deleteTask(t.id)}changeTaskState(t){let e=this.task();e&&this.taskStateChanger.change(e,t)}static ɵfac=function(e){return new(e||i)};static ɵcmp=$E({type:i,selectors:[[`button-task-actions`]],inputs:{task:[1,`task`]},decls:1,vars:1,consts:[[`menu`,`matMenu`],[`statuses`,`matMenu`],[`type`,`button`,`mat-icon-button`,``,`data-e2e`,`button-task-actions__trigger`,3,`click`,`matMenuTriggerFor`],[`svgIcon`,`more_vert`],[`matMenuContent`,``],[`mat-menu-item`,``,`type`,`button`,`data-e2e`,`button-task-actions__state-option-active`,`disabledInteractive`,``,`matTooltip`,`Already active`,`matTooltipPosition`,`right`,3,`click`,`disabled`,`matTooltipDisabled`],[3,`svgIcon`],[`mat-menu-item`,``,`type`,`button`,`data-e2e`,`button-task-actions__state-option-finished`,`disabledInteractive`,``,`matTooltip`,`Already finished`,`matTooltipPosition`,`right`,3,`click`,`disabled`,`matTooltipDisabled`],[`mat-menu-item`,``,`type`,`button`,`data-e2e`,`button-task-actions__state-option-dropped`,`disabledInteractive`,``,`matTooltip`,`Already dropped`,`matTooltipPosition`,`right`,3,`click`,`disabled`,`matTooltipDisabled`],[`mat-menu-item`,``,`data-e2e`,`button-task-actions__selector-state`,3,`mat-menu-trigger-for`],[`mat-menu-item`,``,`type`,`button`,`data-e2e`,`button-task-actions__button-rename`,3,`dialogLink`],[`mat-menu-item`,``,`type`,`button`,`data-e2e`,`button-task-actions__button-delete`,3,`click`]],template:function(e,a){if(e&1&&BD(0,Qo,19,16),e&2){let r;UD((r=a.task())?0:-1,r)}},dependencies:[ie,en$1,Jt,fe,Bl$1,ue,Xt,Uh,Bt,pe],styles:[`[_nghost-%COMP%]{display:inline-block;flex:0 0 auto}mat-select[_ngcontent-%COMP%]{width:140px}
/*# sourceMappingURL=button-task-actions-64Q6NT3L.css.map */`]})}return i})();var _i=(()=>{class i{syncWidthTo=G0();elementRef=E(Lr$1);destroyRef=E(ie$1);constructor(){qv({read:()=>{let t=this.syncWidthTo();if(!t)return;let e=new ResizeObserver(a=>{let r=a.at(0)?.target.parentElement?.clientWidth,s=a.at(0)?.contentRect.width;if(!r||!s)return;let o=r-s;this.elementRef.nativeElement.style.paddingRight=`${16+o}px`});e.observe(t.getElementRef().nativeElement),this.destroyRef.onDestroy(()=>e.disconnect())}})}static ɵfac=function(e){return new(e||i)};static ɵdir=zE({type:i,selectors:[[`mat-toolbar`]],inputs:{syncWidthTo:[1,`syncWidthTo`]}})}return i})();var pn=i=>{if(!(i==null||i===``))return rh(decodeURIComponent(String(i)))};var Ko=(i,n)=>[`tasks`,i,`sessions`,n,`edit`];var Yo=(i,n)=>[`tasks`,i,`sessions`,n,`split`];function Xo(i,n){if(i&1){let t=XD();_i$1(0,`a`,4),Aw(1,` Edit `),il$1(),_i$1(2,`a`,5),Aw(3,` Split `),il$1(),_i$1(4,`button`,6),Ah$1(`click`,function(){qu(t);let a=tw();return Gu(a.remove())}),Aw(5,`Delete`),il$1(),_i$1(6,`a`,7),Aw(7,`Skip everything after`),il$1(),_i$1(8,`a`,8),Aw(9,`Skip everything before`),il$1()}if(i&2){let t=tw();Ch(`dialogLink`,Bw(5,Ko,t.task().id,t.sessionIndex())),dI(2),Ch(`dialogLink`,Bw(8,Yo,t.task().id,t.sessionIndex()))(`disabled`,t.isSplitDisabled()),dI(4),Ch(`queryParams`,t.skipAfterParams),dI(2),Ch(`queryParams`,t.skipBeforeParams)}}var Ss=(()=>{class i{store=E(of);task=G0.required();session=G0.required();sessionIndex=en$2(()=>this.task().sessions.indexOf(this.session()));isSplitDisabled=en$2(()=>Jr(this.session()));remove(){this.store.deleteSession(this.task().id,su(this.session()))}get skipBeforeParams(){return Dn({from:tu(this.session().start)})}get skipAfterParams(){return Dn({to:tu(this.session()?.end??Nn())})}static ɵfac=function(e){return new(e||i)};static ɵcmp=$E({type:i,selectors:[[`button-session-actions`]],inputs:{task:[1,`task`],session:[1,`session`]},decls:5,vars:1,consts:[[`menu`,`matMenu`],[`mat-icon-button`,``,3,`matMenuTriggerFor`],[`svgIcon`,`more_vert`],[`matMenuContent`,``],[`mat-menu-item`,``,`type`,`button`,`data-e2e`,`menu-session__button-edit`,3,`dialogLink`],[`mat-menu-item`,``,`type`,`button`,`data-e2e`,`menu-session__button-split`,3,`dialogLink`,`disabled`],[`mat-menu-item`,``,`type`,`button`,`data-e2e`,`menu-session__button-delete`,3,`click`],[`mat-menu-item`,``,`type`,`button`,`routerLink`,`.`,`queryParamsHandling`,`merge`,`data-e2e`,`menu-session__button-skip-after`,3,`queryParams`],[`mat-menu-item`,``,`type`,`button`,`routerLink`,`.`,`queryParamsHandling`,`merge`,`data-e2e`,`menu-session__button-skip-before`,3,`queryParams`]],template:function(e,a){if(e&1&&(_i$1(0,`button`,1),_h(1,`mat-icon`,2),il$1(),_i$1(2,`mat-menu`,null,0),dh(4,Xo,10,11,`ng-template`,3),il$1()),e&2){let r=lw(3);Ch(`matMenuTriggerFor`,r)}},dependencies:[ie,Jt,fe,en$1,Bl$1,ue,_e,Uh],styles:[`[_nghost-%COMP%]{display:inline-block}
/*# sourceMappingURL=button-session-actions-DFM6E35U.css.map */`]})}return i})();var el=(i,n)=>[i,n];function il(i,n){i&1&&(_i$1(0,`th`,30),Aw(1,`Start`),il$1())}function nl(i,n){if(i&1&&(_i$1(0,`td`,31),Aw(1),$w(2,`sessionTime`),il$1()),i&2){let t=n.$implicit;dI(),ul$1(` `,Ww(2,1,t.start),` `)}}function al(i,n){i&1&&(_i$1(0,`td`,32),Aw(1,`Total`),il$1())}function rl(i,n){i&1&&(_i$1(0,`th`,33),Aw(1,`End`),il$1())}function sl(i,n){if(i&1&&(_i$1(0,`td`,34),Aw(1),$w(2,`sessionTime`),il$1()),i&2){let t=n.$implicit;dI(),ul$1(` `,Ww(2,1,t.end),` `)}}function ol(i,n){i&1&&_h(0,`td`,35)}function ll(i,n){i&1&&(_i$1(0,`th`,36),Aw(1,`Duration`),il$1())}function cl(i,n){if(i&1&&(_i$1(0,`td`,37),_h(1,`duration`,38),$w(2,`map`),il$1()),i&2){let t=n.$implicit,e=tw(2);dI(),Ch(`value`,qw(2,1,t,e.sessionDuration))}}function ml(i,n){if(i&1&&(_i$1(0,`td`,39),_h(1,`duration`,38),$w(2,`map`),il$1()),i&2){let t=tw(),e=tw();dI(),Ch(`value`,qw(2,1,t,e.taskDuration))}}function dl(i,n){i&1&&_h(0,`th`,40)}function hl(i,n){if(i&1&&(_i$1(0,`td`,41),_h(1,`button-session-actions`,42),il$1()),i&2){let t=n.$implicit,e=tw();dI(),Ch(`session`,t)(`task`,e)}}function pl(i,n){i&1&&_h(0,`td`,43)}function gl(i,n){i&1&&_h(0,`tr`,44)}function _l(i,n){if(i&1&&_h(0,`tr`,45),i&2){let t=n.$implicit,e=tw();Ch(`cdkDragData`,Bw(1,el,t,e.id))}}function ul(i,n){i&1&&_h(0,`tr`,46)}function fl(i,n){if(i&1){let t=XD();_i$1(0,`button`,47),Ah$1(`click`,function(){qu(t);let a=tw(),r=tw();return Gu(r.start(a.id))}),_h(1,`mat-icon`,48),il$1()}}function bl(i,n){if(i&1){let t=XD();_i$1(0,`button`,49),Ah$1(`click`,function(){qu(t);let a=tw(),r=tw();return Gu(r.stop(a.id))}),_h(1,`mat-icon`,50),il$1()}}function vl(i,n){if(i&1&&(_i$1(0,`mat-toolbar`,1)(1,`button`,2),_h(2,`mat-icon`,3),il$1(),_i$1(3,`h2`),_h(4,`mat-icon`,4),$w(5,`taskStateIcon`),_i$1(6,`span`,5),Aw(7),il$1()(),_h(8,`button-task-actions`,6),il$1(),_i$1(9,`cdk-virtual-scroll-viewport`,7,0)(11,`table`,8),cl$1(12,9),dh(13,il,2,0,`th`,10)(14,nl,3,3,`td`,11)(15,al,2,0,`td`,12),ll$1(),cl$1(16,13),dh(17,rl,2,0,`th`,14)(18,sl,3,3,`td`,15)(19,ol,1,0,`td`,16),ll$1(),cl$1(20,17),dh(21,ll,2,0,`th`,18)(22,cl,3,4,`td`,19)(23,ml,3,4,`td`,20),ll$1(),cl$1(24,21),dh(25,dl,1,0,`th`,22)(26,hl,2,2,`td`,23)(27,pl,1,0,`td`,24),ll$1(),dh(28,gl,1,0,`tr`,25)(29,_l,1,4,`tr`,26)(30,ul,1,0,`tr`,27),il$1()(),BD(31,fl,2,0,`button`,28),BD(32,bl,2,0,`button`,29)),i&2){let t=n,e=lw(10),a=tw();Ch(`syncWidthTo`,e),dI(4),Ch(`svgIcon`,Ww(5,15,t)),dI(3),Gh(t.name),dI(),Ch(`task`,t),dI(),Ch(`itemSize`,52),dI(2),Ch(`dataSource`,a.sortSessions(t.sessions))(`trackBy`,a.trackSession)(`cdkDropListSortingDisabled`,!0),dI(17),Ch(`matHeaderRowDef`,a.displayedColumns)(`matHeaderRowDefSticky`,!0),dI(),Ch(`matRowDefColumns`,a.displayedColumns),dI(),Ch(`matFooterRowDef`,a.displayedColumns)(`matFooterRowDefSticky`,!0),dI(),UD(a.taskIsInProgress()===!1?31:-1),dI(),UD(a.taskIsInProgress()===!0?32:-1)}}var Cs=(()=>{class i{store=E(of);taskStateChanger=E(pi);routedDialogs=E(hs$1);taskId=G0();from=G0(void 0,{transform:pn});to=G0(void 0,{transform:pn});currentTask=en$2(()=>{let t=this.taskId();if(!t)return;let e=this.store.tasks().get(t);if(e)return wh(e,{from:this.from(),to:this.to()})});taskIsInProgress=en$2(()=>Zr$1(this.currentTask()));viewport=z0(Ss$1);taskDuration=lu;sessionDuration=au;sortSessions=Rh;trackSession=(t,e)=>`${e.start}-${e.end??`running`}`;displayedColumns=[`start`,`end`,`duration`,`action`];constructor(){Nr$1([{hotkey:`S`,callback:()=>{let t=this.currentTask(),e=this.taskIsInProgress();t&&(e?this.stop(t.id):this.start(t.id))},options:{requireReset:!0,meta:{name:`Start/stop task`,group:`Open task`}}},{hotkey:$i$1,callback:()=>{let t=this.currentTask();t&&this.taskStateChanger.change(t,w.finished)},options:{meta:{name:`Mark as finished`,group:`Open task`}}},{hotkey:Vi$1,callback:()=>{let t=this.currentTask();t&&this.store.updateTaskState(t.id,w.active)},options:{meta:{name:`Mark as active`,group:`Open task`}}},{hotkey:Wi$1,callback:()=>{let t=this.currentTask();t&&this.routedDialogs.navigate([`tasks`,t.id,`rename`])},options:{ignoreInputs:!0,meta:{name:`Rename task`,group:`Open task`}}},{hotkey:Gi$1,callback:()=>{let t=this.currentTask();t&&this.store.deleteTask(t.id)},options:{meta:{name:`Delete task`,group:`Open task`}}}]),Ia(()=>{this.taskId(),this.viewport()?.scrollToIndex(0)})}start(t){this.store.startTask(t,Nn())}stop(t){this.store.stopTask(t,Nn())}static ɵfac=function(e){return new(e||i)};static ɵcmp=$E({type:i,selectors:[[`screen-task`]],viewQuery:function(e,a){e&1&&Ph(a.viewport,Ss$1,5),e&2&&cw()},inputs:{taskId:[1,`taskId`],from:[1,`from`],to:[1,`to`]},decls:1,vars:1,consts:[[`viewport`,``],[3,`syncWidthTo`],[`routerLink`,`./..`,`queryParamsHandling`,`merge`,`mat-icon-button`,``],[`svgIcon`,`arrow_back`],[`data-e2e`,`screen-task__state-icon`,1,`fix-icon-color`,3,`svgIcon`],[`data-e2e`,`screen-task__name`],[3,`task`],[`minBufferPx`,`200`,`maxBufferPx`,`2000`,3,`itemSize`],[`mat-table`,``,`cdkDropList`,``,3,`dataSource`,`trackBy`,`cdkDropListSortingDisabled`],[`matColumnDef`,`start`],[`mat-header-cell`,``,`class`,`header-start`,4,`matHeaderCellDef`],[`mat-cell`,``,`class`,`header-start`,`data-e2e`,`screen-task__session-start`,4,`matCellDef`],[`mat-footer-cell`,``,`class`,`header-start`,4,`matFooterCellDef`],[`matColumnDef`,`end`],[`mat-header-cell`,``,`class`,`header-end`,4,`matHeaderCellDef`],[`mat-cell`,``,`class`,`header-end`,`data-e2e`,`screen-task__session-end`,4,`matCellDef`],[`mat-footer-cell`,``,`class`,`header-end`,4,`matFooterCellDef`],[`matColumnDef`,`duration`],[`mat-header-cell`,``,`class`,`header-duration`,4,`matHeaderCellDef`],[`mat-cell`,``,`class`,`header-duration`,`data-e2e`,`screen-task__session-duration`,4,`matCellDef`],[`mat-footer-cell`,``,`class`,`header-duration`,`data-e2e`,`screen-task__task-duration`,4,`matFooterCellDef`],[`matColumnDef`,`action`],[`mat-header-cell`,``,`class`,`header-action`,4,`matHeaderCellDef`],[`mat-cell`,``,`class`,`header-action`,4,`matCellDef`],[`mat-footer-cell`,``,`class`,`header-action`,4,`matFooterCellDef`],[`mat-header-row`,``,4,`matHeaderRowDef`,`matHeaderRowDefSticky`],[`mat-row`,``,`data-e2e`,`screen-task__session-row`,`cdkDrag`,``,3,`cdkDragData`,4,`matRowDef`,`matRowDefColumns`],[`mat-footer-row`,``,4,`matFooterRowDef`,`matFooterRowDefSticky`],[`mat-fab`,``,`color`,`accent`,`matTooltip`,`Start`,`data-e2e`,`screen-task__button-start`],[`mat-fab`,``,`color`,`primary`,`matTooltip`,`Stop`,`data-e2e`,`screen-task__button-stop`],[`mat-header-cell`,``,1,`header-start`],[`mat-cell`,``,`data-e2e`,`screen-task__session-start`,1,`header-start`],[`mat-footer-cell`,``,1,`header-start`],[`mat-header-cell`,``,1,`header-end`],[`mat-cell`,``,`data-e2e`,`screen-task__session-end`,1,`header-end`],[`mat-footer-cell`,``,1,`header-end`],[`mat-header-cell`,``,1,`header-duration`],[`mat-cell`,``,`data-e2e`,`screen-task__session-duration`,1,`header-duration`],[3,`value`],[`mat-footer-cell`,``,`data-e2e`,`screen-task__task-duration`,1,`header-duration`],[`mat-header-cell`,``,1,`header-action`],[`mat-cell`,``,1,`header-action`],[`data-e2e`,`screen-task__button-session-action`,3,`session`,`task`],[`mat-footer-cell`,``,1,`header-action`],[`mat-header-row`,``],[`mat-row`,``,`data-e2e`,`screen-task__session-row`,`cdkDrag`,``,3,`cdkDragData`],[`mat-footer-row`,``],[`mat-fab`,``,`color`,`accent`,`matTooltip`,`Start`,`data-e2e`,`screen-task__button-start`,3,`click`],[`svgIcon`,`play_arrow`],[`mat-fab`,``,`color`,`primary`,`matTooltip`,`Stop`,`data-e2e`,`screen-task__button-stop`,3,`click`],[`svgIcon`,`pause`]],template:function(e,a){if(e&1&&BD(0,vl,33,17),e&2){let r;UD((r=a.currentTask())?0:-1,r)}},dependencies:[ys,hi,ue,Xt,gi,Ss,Er,ri,_e,Bl$1,Rg,Si,gs$1,Ss$1,Ro,so$1,co$1,yo,fo,lo,wo,uo,go$1,mo$1,po$1,ho$1,_o$1,Do,Co,Fo$1,_i,Bt,Oo,Ho$1],styles:[`[_nghost-%COMP%]{position:relative;flex:1;flex-direction:column;max-height:100vh;display:grid;grid-template-rows:auto 1fr}h2[_ngcontent-%COMP%]{display:grid;grid-template-columns:auto 1fr}h2[_ngcontent-%COMP%] > span[_ngcontent-%COMP%]{overflow:hidden;text-overflow:ellipsis}h2[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%]{position:relative;top:2px;margin-right:.25em}[mat-fab][_ngcontent-%COMP%]{position:absolute;bottom:var(--%NS%fab-offset);right:var(--%NS%fab-offset);left:50%}.session-tabular-data[_ngcontent-%COMP%]{display:grid;grid-template-columns:1fr 1fr 1fr}mat-toolbar[_ngcontent-%COMP%]{grid-row:1;display:grid;grid-template-columns:auto 1fr auto;overflow:clip}mat-toolbar[_ngcontent-%COMP%]   button-task-actions[_ngcontent-%COMP%]{margin-right:-16px}.header-start[_ngcontent-%COMP%], .header-end[_ngcontent-%COMP%]{width:50%}.header-duration[_ngcontent-%COMP%]{max-width:95px;min-width:95px}.header-action[_ngcontent-%COMP%]{max-width:40px;min-width:40px}.header-action.mat-mdc-header-cell[_ngcontent-%COMP%], .header-action.mat-mdc-cell[_ngcontent-%COMP%], .header-action.mat-mdc-footer-cell[_ngcontent-%COMP%]{padding-left:0;padding-right:0}cdk-virtual-scroll-viewport[_ngcontent-%COMP%]{grid-row:2}duration[_ngcontent-%COMP%]{--%NS%unit-font-size: 10px}
/*# sourceMappingURL=screen-task-UEZPXRNK.css.map */`]})}return i})();var Ds=(()=>{class i{cdkVirtualForTypes=G0();static ngTemplateContextGuard(t,e){return!0}static ɵfac=function(e){return new(e||i)};static ɵdir=zE({type:i,selectors:[[``,`cdkVirtualFor`,``]],inputs:{cdkVirtualForTypes:[1,`cdkVirtualForTypes`]}})}return i})();var Ts=(()=>{class i{viewport=E(Ss$1);checkViewportSizeWhenValueChanges=G0();constructor(){Ia(()=>{this.checkViewportSizeWhenValueChanges(),this.viewport.checkViewportSize()})}static ɵfac=function(e){return new(e||i)};static ɵdir=zE({type:i,selectors:[[``,`checkViewportSizeWhenValueChanges`,``]],inputs:{checkViewportSizeWhenValueChanges:[1,`checkViewportSizeWhenValueChanges`]}})}return i})();var Ms=(()=>{class i{viewport=E(Ss$1);itemSize=G0();scrollToIndex=G0();previousIndex;constructor(){Ia(()=>{let t=this.scrollToIndex(),e=this.itemSize();if(!Ze(t)||t===-1||!e){this.previousIndex=t;return}let a=t*e,r=Ze(this.previousIndex)?void 0:`smooth`;setTimeout(()=>{this.viewport.scrollToOffset(a-this.viewport.getViewportSize()/2,r),this.previousIndex=t})})}static ɵfac=function(e){return new(e||i)};static ɵdir=zE({type:i,selectors:[[``,`scrollToIndex`,``]],inputs:{itemSize:[1,`itemSize`],scrollToIndex:[1,`scrollToIndex`]}})}return i})();var yl=()=>[import(`./chunk-BQo-1s8K.js`).then(i=>i.TasksFilterComponent)];var Sl=()=>[import(`./chunk-DnUihs7c.js`).then(i=>i.EmptyStateComponent),_e,ue,Tg];var Ns=()=>[`tasks`,`create`];var Cl=i=>[i];var Dl=()=>[`active`];var Tl=(i,n)=>({dialog:i,primary:n});var Ml=i=>({outlets:i});var Nl=i=>[`/`,i];function Il(i,n){if(i&1){let t=XD();_i$1(0,`tasks-filter`,12),Ah$1(`keyup.esc`,function(){qu(t);let a=tw(3);return Gu(a.toggleFilter(!1))})(`hoveredBarChange`,function(a){qu(t);let r=tw(3);return Gu(r.hoveredBar.set(a))}),il$1()}if(i&2){let t=tw(3);Ch(`chartModel`,t.chartModel())(`chartHighlightedTask`,t.chartHighlightedTask())(`filterRange`,t.filterRange())(`decodedFilterParams`,t.decodedFilterParams())}}function El(i,n){if(i&1&&BD(0,Il,1,4,`tasks-filter`,11),i&2){let t=tw(2);UD(t.searchOpened()?0:-1)}}function Pl(i,n){if(i&1&&(_h(0,`span`,26),$w(1,`map`)),i&2){let t=tw().$implicit,e=tw(3);Vh(`background`,qw(1,2,t.id,e.taskColor))}}function Rl(i,n){i&1&&(_i$1(0,`span`,23),Aw(1),il$1()),i&2&&(dI(),Gh(n))}function Ol(i,n){if(i&1){let t=XD();_i$1(0,`a`,17,2),Ah$1(`cdkDropListDropped`,function(a){let r=qu(t).$implicit,s=tw(3);return Gu(s.onDrop(a,r))})(`focusin`,function(){let a=qu(t).$implicit,r=tw(3);return Gu(r.focusedTaskId.set(a.id))})(`focusout`,function(){qu(t);let a=tw(3);return Gu(a.focusedTaskId.set(void 0))})(`pointerenter`,function(){let a=qu(t).$implicit,r=tw(3);return Gu(r.pointedTaskId.set(a.id))})(`pointerleave`,function(){qu(t);let a=tw(3);return Gu(a.pointedTaskId.set(void 0))}),_h(2,`mat-icon`,18),$w(3,`map`),$w(4,`taskStateIcon`),_i$1(5,`div`,19)(6,`span`,20),BD(7,Pl,2,5,`span`,21),_i$1(8,`span`,22),Aw(9),il$1(),BD(10,Rl,2,1,`span`,23),il$1(),_h(11,`duration`,24),$w(12,`map`),il$1(),_h(13,`button-task-actions`,25),il$1()}if(i&2){let t,e=n.$implicit,a=lw(1),r=tw(3);Hh(`chart-highlighted`,r.chartHints()?.has(e.id))(`chart-dimmed`,r.chartHints()&&!r.chartHints()?.has(e.id)),Ch(`activated`,a.isActive)(`routerLink`,Hw(22,Cl,e.id)),dI(2),Hh(`running`,qw(3,14,e,r.isTaskRunning)),Ch(`svgIcon`,Ww(4,17,e)),dI(5),UD(r.searchOpened()?7:-1),dI(2),Gh(e.name),dI(),UD((t=r.chartHints()?.get(e.id))?10:-1,t),dI(),Ch(`value`,qw(12,19,e,r.taskDuration)),dI(2),Ch(`task`,e)}}function Al(i,n){if(i&1&&(_i$1(0,`cdk-virtual-scroll-viewport`,13,1)(2,`mat-nav-list`),dh(3,Ol,14,24,`a`,14),il$1()(),_i$1(4,`button`,15),_h(5,`mat-icon`,16),il$1()),i&2){let t=tw(2);Ch(`itemSize`,48)(`scrollToIndex`,t.currentTaskIndex())(`checkViewportSizeWhenValueChanges`,t.listTasks()),dI(3),Ch(`cdkVirtualForOf`,t.listTasks())(`cdkVirtualForTrackBy`,t.taskId)(`cdkVirtualForTypes`,t.listTasks()),dI(),Ch(`dialogLink`,Vw(7,Ns))}}function Ll(i,n){i&1&&Aw(0,` Create a task and it will show up here `)}function zl(i,n){i&1&&Aw(0,` Create a task and it will show up here `)}function Fl(i,n){i&1&&Aw(0,` You didn't finish any tasks yet `)}function Bl(i,n){i&1&&Aw(0,` You didn't abandon any tasks yet `)}function Vl(i,n){if(i&1&&(_i$1(0,`empty-state`),_h(1,`img`,27),_i$1(2,`span`,28),Aw(3,`No tasks`),il$1(),_i$1(4,`span`,29),BD(5,Ll,1,0)(6,zl,1,0)(7,Fl,1,0)(8,Bl,1,0),il$1(),_i$1(9,`button`,30),Aw(10,` Create a task `),il$1()()),i&2){let t,e=tw(4);dI(5),UD((t=e.state())===`all`?5:t===e.taskState.active?6:t===e.taskState.finished?7:t===e.taskState.dropped?8:-1),dI(4),Ch(`routerLink`,Hw(9,Nl,Hw(7,Ml,Bw(4,Tl,Vw(2,Ns),Vw(3,Dl)))))}}function ql(i,n){if(i&1){let t=XD();_i$1(0,`empty-state`),_h(1,`mat-icon`,31),_i$1(2,`span`,28),Aw(3,`Nothing found`),il$1(),_i$1(4,`span`,29),Aw(5,`Could not find tasks matching the criteria`),il$1(),_i$1(6,`button`,32),Ah$1(`click`,function(){qu(t);let a=tw(4);return Gu(a.toggleFilter(!1))}),Aw(7,`Reset filter`),il$1()()}}function jl(i,n){if(i&1&&BD(0,Vl,11,11,`empty-state`)(1,ql,8,0,`empty-state`),i&2){let t=tw(3);UD(t.searchOpened()===!1?0:1)}}function Hl(i,n){i&1&&(fh(0,jl,2,1),jD(1,0,Sl),VD())}function Wl(i,n){if(i&1){let t=XD();_i$1(0,`section`,4)(1,`mat-toolbar`,7)(2,`h1`),cl$1(3),Aw(4),$w(5,`taskState`),ll$1(),Aw(6,` (`),_h(7,`duration`,8),$w(8,`map`),Aw(9,`) `),il$1(),_i$1(10,`button`,9,0),Ah$1(`click`,function(){qu(t);let a=tw();return Gu(a.toggleFilter())}),_h(12,`mat-icon`,10),il$1()(),fh(13,El,1,1),jD(14,13,yl),VD(),BD(16,Al,6,8)(17,Hl,3,0),il$1()}if(i&2){let t=tw();dI(),Ch(`syncWidthTo`,t.viewport()),dI(3),ul$1(` `,Ww(5,4,t.state()),` `),dI(3),Ch(`value`,qw(8,6,n,t.tasksDuration)),dI(9),UD(t.listTasks().length?16:17)}}var Zl=100;var Ul=i=>new Promise(n=>setTimeout(n,i));var Gl=()=>new Promise(i=>requestAnimationFrame(()=>i()));var Is=(()=>{class i{store=E(of);nameSearch=E(ci);router=E(z);routedDialogs=E(hs$1);viewport=z0(Ss$1);injector=E(te);state=G0(void 0,{transform:In});search=G0();from=G0();to=G0();durationSort=G0();decodedFilterParams=en$2(()=>wn({search:this.search(),from:this.from(),to:this.to(),durationSort:this.durationSort()}));listSearch=rj(()=>this.decodedFilterParams().search,(t,e)=>!t||e.status===`error`||!e.value?void 0:Ul(Zl));taskFilterParams=en$2(()=>{let a=this.decodedFilterParams(),{search:t}=a,e=n(a,[`search`]);return m(l({},e),{state:this.state()})},{equal:Vn});nameMatches=Zo(void 0);currentTasks=en$2(()=>Ah(this.taskFilterParams(),this.store.allTasks(),this.nameMatches()));listedTasks=rj(()=>this.currentTasks(),Gl);listTasks=en$2(()=>this.listedTasks.value()??[]);chartDays=en$2(()=>Pn(this.store.allTasks()));chartModel=en$2(()=>({days:this.chartDays(),allTasks:this.store.allTasks(),current:new Set(this.currentTasks().map(t=>t.id))}));filterRange=en$2(()=>[this.decodedFilterParams().from??null,this.decodedFilterParams().to??null]);filterPresent=en$2(()=>!!Object.keys(this.decodedFilterParams()).length);filterToggles=Zo(void 0);searchOpened=en$2(()=>{let t=this.filterPresent(),e=this.filterToggles();return e!==void 0?e:t});hoveredBar=Zo(null);chartHints=en$2(()=>{let t=this.searchOpened()?this.hoveredBar():null;if(!t)return null;let e=t.size===`hour`?`at ${oh(t.bar.start)}`:`on ${lh(t.bar.start)}`;return new Map([...t.bar.tasks].map(([a,r])=>[a,`${nh(r)} ${e}`]))});openTask=Zo(void 0);currentTaskIndex=en$2(()=>{let t=this.openTask()?.taskId();return t?this.listTasks().findIndex(e=>e.id===t):-1});isCurrentTaskOpened=en$2(()=>!!this.openTask());focusedTaskId=Zo(void 0);pointedTaskId=Zo(void 0);chartHighlightedTask=en$2(()=>this.pointedTaskId()??this.focusedTaskId()??this.openTask()?.taskId());constructor(){Ia(()=>{this.searchOpened()?this.nameSearch.prepare(this.store.allTasks()).catch(t=>console.error(t)):this.nameSearch.release().catch(t=>console.error(t))}),Ia(t=>{let e=(this.listSearch.value()??``).trim(),a=this.store.allTasks();if(!e)return void this.nameMatches.set(void 0);let r=!0;t(()=>r=!1),this.nameSearch.search(e,a).then(s=>r&&this.nameMatches.set(s),s=>console.error(s))}),Nr$1([{hotkey:`A`,callback:()=>this.routedDialogs.navigate([`tasks`,`create`]),options:{meta:{name:`Add task`,group:`General`}}},{hotkey:`J`,callback:()=>this.openAdjacentTask(1),options:{meta:{name:`Next/prev task`,group:`Navigation`}}},{hotkey:`K`,callback:()=>this.openAdjacentTask(-1),options:{meta:{name:`Next/prev task`,group:`Navigation`}}},{hotkey:Yi$1,callback:()=>this.toggleFilter(),options:{meta:{name:`Toggle search`,group:`General`}}}]),Ia(()=>{this.listTasks(),qv({read:()=>{this.viewport()?.scrollToIndex(0)}},{injector:this.injector})})}taskDuration=lu;taskColor=En;tasksDuration=Dh;taskState=w;isTaskRunning=Zr$1;taskId=(t,e)=>e.id;openAdjacentTask(t){let e=this.state(),a=this.currentTasks(),r=a.findIndex(m=>m.id===this.openTask()?.taskId()),s=a.length,c=s?a[((r<0?t>0?-1:0:r)+t+s)%s]?.id:null;e&&c&&this.router.navigate([e,c],{queryParamsHandling:`merge`})}toggleFilter(t){this.filterToggles.update(()=>t??!this.searchOpened())}onDrop({item:{data:[t,e]}},a){t&&e&&this.store.moveSessionToTask(e,a.id,t)}static ɵfac=function(e){return new(e||i)};static ɵcmp=$E({type:i,selectors:[[`screen-tasks`]],viewQuery:function(e,a){e&1&&Ph(a.viewport,Ss$1,5),e&2&&cw()},inputs:{state:[1,`state`],search:[1,`search`],from:[1,`from`],to:[1,`to`],durationSort:[1,`durationSort`]},decls:4,vars:5,consts:[[`toggle`,``],[`scroll`,``],[`rla`,`routerLinkActive`],[1,`container`],[1,`tasks`],[1,`task`],[3,`activate`,`deactivate`],[3,`syncWidthTo`],[`data-e2e`,`screen-tasks__total`,1,`state-duration`,3,`value`],[`mat-icon-button`,``,`matTooltip`,`Toggle filter panel`,`data-e2e`,`screen-tasks__button-toggle-filter`,3,`click`],[`svgIcon`,`filter_list`],[3,`chartModel`,`chartHighlightedTask`,`filterRange`,`decodedFilterParams`],[3,`keyup.esc`,`hoveredBarChange`,`chartModel`,`chartHighlightedTask`,`filterRange`,`decodedFilterParams`],[3,`itemSize`,`scrollToIndex`,`checkViewportSizeWhenValueChanges`],[`mat-list-item`,``,`cdkDropList`,``,`data-e2e`,`screen-tasks__task-item`,`routerLinkActive`,``,`queryParamsHandling`,`merge`,3,`activated`,`routerLink`,`chart-highlighted`,`chart-dimmed`,`cdkDropListDropped`,`focusin`,`focusout`,`pointerenter`,`pointerleave`,4,`cdkVirtualFor`,`cdkVirtualForOf`,`cdkVirtualForTrackBy`,`cdkVirtualForTypes`],[`mat-fab`,``,`color`,`accent`,`data-e2e`,`button-add-task`,`matTooltip`,`Create a task`,3,`dialogLink`],[`svgIcon`,`add`],[`mat-list-item`,``,`cdkDropList`,``,`data-e2e`,`screen-tasks__task-item`,`routerLinkActive`,``,`queryParamsHandling`,`merge`,3,`cdkDropListDropped`,`focusin`,`focusout`,`pointerenter`,`pointerleave`,`activated`,`routerLink`],[`data-e2e`,`screen-tasks__task-state-icon`,`matListItemIcon`,``,3,`svgIcon`],[`matListItemTitle`,``,1,`item-title`],[1,`name-cell`],[`data-e2e`,`screen-tasks__task-color`,1,`task-color`,3,`background`],[`data-e2e`,`screen-tasks__task-name`,1,`name`],[`data-e2e`,`screen-tasks__task-chart-hint`,1,`chart-hint`],[`data-e2e`,`screen-tasks__task-duration`,3,`value`],[`matListItemMeta`,``,3,`task`],[`data-e2e`,`screen-tasks__task-color`,1,`task-color`],[`src`,`assets/favicon.svg`,`alt`,`Timer`,`illustration`,``],[`title`,``],[`subtitle`,``],[`mat-flat-button`,``,`type`,`button`,`queryParamsHandling`,`preserve`,`data-e2e`,`screen-tasks__button-add-task-empty-state`,1,`tertiary-button`,3,`routerLink`],[`color`,`accent`,`illustration`,``,`svgIcon`,`search`],[`mat-flat-button`,``,`type`,`button`,3,`click`]],template:function(e,a){if(e&1&&(_i$1(0,`div`,3),BD(1,Wl,18,9,`section`,4),_i$1(2,`section`,5)(3,`router-outlet`,6),Ah$1(`activate`,function(s){return a.openTask.set(s)})(`deactivate`,function(){return a.openTask.set(void 0)}),il$1()()()),e&2){let r;Hh(`task-opened`,a.isCurrentTaskOpened()),dI(),UD((r=a.currentTasks())?1:-1,r),dI(),Hh(`task-hidden`,!a.isCurrentTaskOpened())}},dependencies:[Uh,_e,Br$1,Hl$1,Si,gs$1,Cs$1,Ss$1,hi,ue,Bl$1,Rg,oi,nn,tn,en,he,Xt,gi,si,ri,Ts,Ms,Ds,Fo$1,_i,pe,Bt,Oo],styles:[`[_nghost-%COMP%]{display:contents}.container[_ngcontent-%COMP%]{display:grid;grid-template-rows:1fr;flex:1;--%NS%fab-offset: 1rem}@media(min-width:900px){.container[_ngcontent-%COMP%]:not(.task-opened){grid-template-areas:"left tasks right";grid-template-columns:1fr 50% 1fr}.container.task-opened[_ngcontent-%COMP%]{grid-template-areas:"tasks task";grid-template-columns:1fr 1fr}}@media(max-width:900px){.container[_ngcontent-%COMP%]{grid-template-columns:[tasks-start task-start] 1fr;grid-template-rows:[tasks-start task-start] 1fr}.container[_ngcontent-%COMP%]   .task[_ngcontent-%COMP%]{z-index:1}}mat-icon.running[_ngcontent-%COMP%]{background:var(--%NS%timer-logo-color)!important;color:var(--%NS%mat-app-background-color)!important;border-radius:100%}[matlistitemtitle][_ngcontent-%COMP%]{display:grid;grid-template-columns:1fr auto}.name-cell[_ngcontent-%COMP%]{display:flex;align-items:baseline;gap:10px;min-width:0}.name[_ngcontent-%COMP%]{overflow:hidden;text-overflow:ellipsis}.task-color[_ngcontent-%COMP%]{flex:none;width:10px;height:10px;border-radius:50%;align-self:center}.chart-hint[_ngcontent-%COMP%]{flex:none;font-size:13px;opacity:.7}.chart-highlighted[_ngcontent-%COMP%]{background:color-mix(in srgb,var(--%NS%timer-logo-color) 16%,transparent)}.chart-dimmed[_ngcontent-%COMP%]{opacity:.45}.tasks[_ngcontent-%COMP%]{grid-area:tasks;position:relative;max-height:100vh;display:flex;flex-direction:column;view-transition-name:task-list}.task[_ngcontent-%COMP%]{grid-area:task;display:flex;flex-direction:column;overflow:hidden;view-transition-name:task-panel}.tasks[_ngcontent-%COMP%], .task[_ngcontent-%COMP%]{background-color:var(--%NS%mat-sidenav-content-background-color, var(--%NS%mat-sys-background))}.task.task-hidden[_ngcontent-%COMP%]{display:none}mat-toolbar[_ngcontent-%COMP%]{flex:0 0 auto}[mat-fab][_ngcontent-%COMP%]{position:absolute;bottom:var(--%NS%fab-offset);right:var(--%NS%fab-offset);left:50%}h1[_ngcontent-%COMP%]{width:100%}.search-form[_ngcontent-%COMP%], h1[_ngcontent-%COMP%]{display:flex;align-items:center}.range-filter[_ngcontent-%COMP%]{margin-left:auto;flex:0 0 42.5px}.search-form[_ngcontent-%COMP%]{margin-left:auto}.state-duration[_ngcontent-%COMP%]{position:relative;top:1px}.filter-trigger-icon[_ngcontent-%COMP%]{position:relative;top:3px}cdk-virtual-scroll-viewport[_ngcontent-%COMP%]{flex:1}empty-state[_ngcontent-%COMP%]{margin:auto}.cdk-drop-list-dragging[_ngcontent-%COMP%]{position:relative}.cdk-drop-list-dragging[_ngcontent-%COMP%]:after{display:block;content:"";position:absolute;inset:0;border:dotted 2px grey}.item-content[_ngcontent-%COMP%]{display:flex;flex-direction:row;align-items:center}mat-nav-list[_ngcontent-%COMP%]{padding:0}.item-title[_ngcontent-%COMP%]{position:relative;top:1px}
/*# sourceMappingURL=screen-tasks-KB6O3CLT.css.map */`]})}return i})();({production:!1}).production;`Temporal`in globalThis||await import(`./chunk-BXFosEFK.js`).catch(ln);Ws$1(Vr,{providers:[zw(),qm(),{provide:Ye,useClass:li},ij(ks),zl$1([{path:``,redirectTo:`active`,pathMatch:`full`},{path:`:state`,component:Is,canActivate:[qr],children:[{path:`:taskId`,component:Cs,canActivate:[jr,Wr],canDeactivate:[Zr],runGuardsAndResolvers:`always`}]}],Xl()),jh([{path:`tasks`,children:[{path:`create`,loadComponent:()=>import(`./chunk-C_SRfqVx.js`)},{path:`:taskId`,children:[{path:`rename`,loadComponent:()=>import(`./chunk-EgIVg1b0.js`)},{path:`sessions/:sessionIndex`,children:[{path:`split`,loadComponent:()=>import(`./chunk-B_yd6_lz.js`)},{path:`edit`,loadComponent:()=>import(`./chunk-D6KCfJZ2.js`)}]}]}]},{path:`help`,loadComponent:()=>import(`./chunk-x5ZHDInG.js`)},{path:`help/:tab`,loadComponent:()=>import(`./chunk-x5ZHDInG.js`)}]),{provide:Il$1,useFactory(){return{width:`600px`,autoFocus:!0}}},{provide:Nt,useValue:{disableTooltipInteractivity:!0}},sr(`ngsw-worker.js`,{enabled:!oj(),registrationStrategy:`registerWhenStable:30000`}),es(),{provide:tl,multi:!0,useFactory:()=>{let i=E(qi),n=E(ie$1),t=E(ce);return()=>{i.isEnabled&&(Ig(On(60)).pipe(Qi$1(n)).subscribe(()=>i.checkForUpdate()),i.versionUpdates.pipe(Qi$1(n)).subscribe(e=>{e.type===`VERSION_READY`&&t.open(`New version available`,`Reload`).onAction().subscribe(()=>{location.reload()})}))}}},{provide:tl,multi:!0,useFactory:()=>{let i=E(Dt),n=E(Hi$1);return()=>{for(let[t,e]of Object.entries(ms))i.addSvgIconLiteral(t,n.bypassSecurityTrustHtml(e))}}}]}).catch(ln);
//# debugId=27ec8113-f2f7-52eb-b9ab-daa6ae5fc045
//# sourceMappingURL=main-6AF6UURK.js.map