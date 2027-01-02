import{_ as wo$1,a as Oo,c as co$1,d as ho$1,f as lo,g as uo$1,h as so,i as Ho$1,l as fo$1,m as po$1,n as Do$1,o as Ro,p as mo$1,r as Fo$1,s as _o$1,t as Co$1,u as go$1,v as yo$1}from"./chunk-B82t8NX2.js";import{a as Nr$1,c as Ui$1,d as Yi$1,f as zi$1,i as Gi$1,l as Vi$1,n as Bi$1,t as $i$1,u as Wi$1}from"./chunk-Dgz1_6Ef.js";import{n as Qt,t as Kt}from"./chunk-CzReKfXS.js";import{c as fe,f as tn$1,g as wn,i as Jt,l as ie,n as En,o as Pn,p as ut,r as In,s as en$1,t as Dn}from"./chunk-CbaWP7Q5.js";import"./chunk-MKmPAz_h.js";import{i as ue,n as Nt,r as Xt,t as Dt}from"./chunk-BOUNcxjE.js";import"./chunk-DirxZLTB.js";import"./chunk-Dey1fpTz.js";import{A as un,C as ie$1,D as pl$1,E as mn,F as yt,M as vn,N as wo$2,O as q$1,P as yn,S as hl$1,T as lr$1,_ as fe$1,a as Ha,b as gl$1,c as Nl$1,d as Ta,g as dl$1,h as bo$1,i as Fe,j as ur$1,k as qa,l as Oi$1,m as _,n as Ba,o as La,p as Wl$1,r as Ea,s as Mo$1,t as $a,u as Ol$1,v as fl$1,w as ll$1,x as hi$1,y as g}from"./chunk-C_Zz-pq2.js";import{c as T,d as g$1,f as h,m,n as D,r as I,s as S,t as $$1,v as y}from"./chunk-DJO-qsHG.js";import{B as Tt,Ct as qn,D as Oi$2,E as Oe,Et as tf,Ft as ze,I as Te,J as Xg,K as Wt,L as Ti,M as Qi$1,P as Sb,Pt as xt,Q as Ya,S as Mi,Tt as tc,V as U,X as Xs,_ as K,_t as mo$2,ct as fl$2,et as Ys$1,f as I$1,ht as lc,lt as fs,n as Be,nt as Zg,ot as et,pt as js$1,q as Xe,rt as ce$1,s as Et,u as Gt,ut as ge,wt as st$1,xt as q$2,y as Kn}from"./chunk-Cbw6l9WK.js";import{$n as nb,$t as bm,Ar as us,Br as vw,D as Ej,Dn as hb,Dt as Wg,E as Eb,Et as Vh,Fr as vb,Gn as lw,Gt as _w,H as Ij,Ht as _j,In as jg,It as Yy,Jn as mm,Jr as yD,K as J,Kn as mD,Kr as xI,Kt as ab,L as Hh,Ln as jh,Mn as hw,Mr as uw,Mt as Xh,Nr as uy,O as El$1,Or as ug,P as Gr,Pt as Yh,R as Hr$1,Rn as jt$1,Tt as V,Un as ku,Ut as _m,V as Ig,Vt as _h,Wn as kw,Wr as wl,Xn as mu,Xr as yj,Xt as ba,Y as Jn,Yr as yb,Yt as aw,Zr as yl$1,_n as fw,_r as sb,_t as Tj,a as Aw,an as dI,ar as pm,at as Oi$3,b as Dj,br as sg,bt as Tw,c as Br$1,ct as Qe,dn as ee,dt as Re,ei as yw,er as nd,et as Lr$1,fn as eg,ft as Rw,gn as fm,hr as re,ht as Sw,in as dD,ir as pj,it as Nw,jn as hn,kn as hj,ln as dr$1,lr as qh,lt as Qh,mn as fb,mr as rd,mt as Sh,nr as pD,o as Ay,on as db,ot as Ow,p as Cr$1,pr as qw,pt as Se$1,q as Je,qt as ag,r as A,rn as cw,rr as pb,rt as Nh,ti as zh,tn as cl$1,tr as ni$1,tt as M,u as Cj,ur as qi$1,vr as sc,vt as Tl$1,w as E,wn as gn,wr as sn$1,wt as Ul$1,x as Dl$1,xn as ge$1,y as Di,yn as gb,yr as se,yt as Tm,z as ID,zt as _$1}from"./chunk-Cv9UKxaq.js";import{n as m$1,r as n,t as l}from"./chunk-CKiV_VBu.js";var Oi=`Service workers are disabled or not supported by this browser`;var le=class{serviceWorker;worker;registration;events;constructor(i,t){if(this.serviceWorker=i,!i)this.worker=this.events=this.registration=new M(e=>e.error(new _$1(5601,!1)));else{let e=null,a=new J;this.worker=new M(h=>(e!==null&&h.next(e),a.subscribe(u=>h.next(u))));let r=()=>{let{controller:h}=i;h!==null&&(e=h,a.next(e))};i.addEventListener(`controllerchange`,r),r(),this.registration=this.worker.pipe(bm(()=>i.getRegistration().then(h=>{if(!h)throw new _$1(5601,!1);return h})));let o=new J;this.events=o.asObservable();let s=h=>{let{data:u}=h;u?.type&&o.next(u)};i.addEventListener(`message`,s),t?.get(Gr,null,{optional:!0})?.onDestroy(()=>{i.removeEventListener(`controllerchange`,r),i.removeEventListener(`message`,s)})}}postMessage(i,t){return new Promise(e=>{this.worker.pipe(gn(1)).subscribe(a=>{a.postMessage(l({action:i},t)),e()})})}postMessageWithOperation(i,t,e){let a=this.waitForOperationCompleted(e),r=this.postMessage(i,t);return Promise.all([r,a]).then(([,o])=>o)}generateNonce(){return Math.round(Math.random()*1e7)}eventsOfType(i){let t;return typeof i==`string`?t=e=>e.type===i:t=e=>i.includes(e.type),this.events.pipe(hn(t))}nextEventOfType(i){return this.eventsOfType(i).pipe(gn(1))}waitForOperationCompleted(i){return new Promise((t,e)=>{this.eventsOfType(`OPERATION_COMPLETED`).pipe(hn(a=>a.nonce===i),gn(1),Se$1(a=>{if(a.result!==void 0)return a.result;throw new Error(a.error)})).subscribe({next:t,error:e})})}get isEnabled(){return!!this.serviceWorker}};var Lo=(()=>{class n{sw;messages;notificationClicks;notificationCloses;pushSubscriptionChanges;subscription;get isEnabled(){return this.sw.isEnabled}pushManager=null;subscriptionChanges=new J;constructor(t){if(this.sw=t,!t.isEnabled){this.messages=pm,this.notificationClicks=pm,this.notificationCloses=pm,this.pushSubscriptionChanges=pm,this.subscription=pm;return}this.messages=this.sw.eventsOfType(`PUSH`).pipe(Se$1(a=>a.data)),this.notificationClicks=this.sw.eventsOfType(`NOTIFICATION_CLICK`).pipe(Se$1(a=>a.data)),this.notificationCloses=this.sw.eventsOfType(`NOTIFICATION_CLOSE`).pipe(Se$1(a=>a.data)),this.pushSubscriptionChanges=this.sw.eventsOfType(`PUSH_SUBSCRIPTION_CHANGE`).pipe(Se$1(a=>a.data)),this.pushManager=this.sw.registration.pipe(Se$1(a=>a.pushManager));let e=this.pushManager.pipe(bm(a=>a.getSubscription()));this.subscription=new M(a=>{let r=e.subscribe(a),o=this.subscriptionChanges.subscribe(a);return()=>{r.unsubscribe(),o.unsubscribe()}})}requestSubscription(t){if(!this.sw.isEnabled||this.pushManager===null)return Promise.reject(new Error(Oi));let e={userVisibleOnly:!0},a=this.decodeBase64(t.serverPublicKey.replace(/_/g,`/`).replace(/-/g,`+`)),r=new Uint8Array(new ArrayBuffer(a.length));for(let o=0;o<a.length;o++)r[o]=a.charCodeAt(o);return e.applicationServerKey=r,new Promise((o,s)=>{this.pushManager.pipe(bm(c=>c.subscribe(e)),gn(1)).subscribe({next:c=>{this.subscriptionChanges.next(c),o(c)},error:s})})}unsubscribe(){if(!this.sw.isEnabled)return Promise.reject(new Error(Oi));let t=e=>{if(e===null)throw new _$1(5602,!1);return e.unsubscribe().then(a=>{if(!a)throw new _$1(5603,!1);this.subscriptionChanges.next(null)})};return new Promise((e,a)=>{this.subscription.pipe(gn(1),bm(t)).subscribe({next:e,error:a})})}decodeBase64(t){return atob(t)}static ɵfac=function(e){return new(e||n)(Re(le))};static ɵprov=re({token:n,factory:n.ɵfac})}return n})();var Li=(()=>{class n{sw;versionUpdates;unrecoverable;get isEnabled(){return this.sw.isEnabled}ongoingCheckForUpdate=null;constructor(t){if(this.sw=t,!t.isEnabled){this.versionUpdates=pm,this.unrecoverable=pm;return}this.versionUpdates=this.sw.eventsOfType([`VERSION_DETECTED`,`VERSION_INSTALLATION_FAILED`,`VERSION_READY`,`NO_NEW_VERSION_DETECTED`]),this.unrecoverable=this.sw.eventsOfType(`UNRECOVERABLE_STATE`)}checkForUpdate(){if(!this.sw.isEnabled)return Promise.reject(new Error(Oi));if(this.ongoingCheckForUpdate)return this.ongoingCheckForUpdate;let t=this.sw.generateNonce();return this.ongoingCheckForUpdate=this.sw.postMessageWithOperation(`CHECK_FOR_UPDATES`,{nonce:t},t).finally(()=>{this.ongoingCheckForUpdate=null}),this.ongoingCheckForUpdate}activateUpdate(){if(!this.sw.isEnabled)return Promise.reject(new _$1(5601,!1));let t=this.sw.generateNonce();return this.sw.postMessageWithOperation(`ACTIVATE_UPDATE`,{nonce:t},t)}static ɵfac=function(e){return new(e||n)(Re(le))};static ɵprov=re({token:n,factory:n.ɵfac})}return n})();var ir=new A(``);function Ao(){let n=E(ve);if(!(`serviceWorker`in navigator&&n.enabled!==!1))return;let i=E(ir),t=E(ge$1),e=E(Gr);t.runOutsideAngular(()=>{let a=navigator.serviceWorker,r=()=>a.controller?.postMessage({action:`INITIALIZE`});a.addEventListener(`controllerchange`,r),e.onDestroy(()=>{a.removeEventListener(`controllerchange`,r)})}),t.runOutsideAngular(()=>{let a,{registrationStrategy:r}=n;if(typeof r==`function`)a=new Promise(o=>r().subscribe(()=>o()));else{let[o,...s]=(r||`registerWhenStable:30000`).split(`:`);switch(o){case`registerImmediately`:a=Promise.resolve();break;case`registerWithDelay`:a=er(+s[0]||0);break;case`registerWhenStable`:a=Promise.race([e.whenStable(),er(+s[0])]);break;default:throw new _$1(5600,!1)}}a.then(()=>{e.destroyed||navigator.serviceWorker.register(i,{scope:n.scope,updateViaCache:n.updateViaCache,type:n.type}).catch(o=>console.error(dr$1(5604,!1)))})})}function er(n){return new Promise(i=>setTimeout(i,n))}function zo(){let n=E(ve),i=E(ee);return new le(n.enabled!==!1?navigator.serviceWorker:void 0,i)}var ve=class{enabled;updateViaCache;type;scope;registrationStrategy};function nr(n,i={}){return jt$1([Lo,Li,{provide:ir,useValue:n},{provide:ve,useValue:i},{provide:le,useFactory:zo},ID(Ao)])}function Fi(n){let i=n.cloneNode(!0),t=i.querySelectorAll(`[id]`),e=n.nodeName.toLowerCase();i.removeAttribute(`id`);for(let a=0;a<t.length;a++)t[a].removeAttribute(`id`);return e===`canvas`?or(n,i):(e===`input`||e===`select`||e===`textarea`)&&rr(n,i),ar(`canvas`,n,i,or),ar(`input, textarea, select`,n,i,rr),i}function ar(n,i,t,e){let a=i.querySelectorAll(n);if(a.length){let r=t.querySelectorAll(n);for(let o=0;o<a.length;o++)e(a[o],r[o])}}var Fo=0;function rr(n,i){i.type!==`file`&&(i.value=n.value),i.type===`radio`&&i.name&&(i.name=`mat-clone-${i.name}-${Fo++}`)}function or(n,i){let t=i.getContext(`2d`);if(t)try{t.drawImage(n,0,0)}catch{}}function Wi(n){let i=n.getBoundingClientRect();return{top:i.top,right:i.right,bottom:i.bottom,left:i.left,width:i.width,height:i.height,x:i.x,y:i.y}}function Bi(n,i,t){let{top:e,bottom:a,left:r,right:o}=n;return t>=e&&t<=a&&i>=r&&i<=o}function Bo(n,i){let t=i.left<n.left,e=i.left+i.width>n.right,a=i.top<n.top,r=i.top+i.height>n.bottom;return t||e||a||r}function ye(n,i,t){n.top+=i,n.bottom=n.top+n.height,n.left+=t,n.right=n.left+n.width}function sr(n,i,t,e){let{top:a,right:r,bottom:o,left:s,width:c,height:h}=n,u=c*i,X=h*i;return e>a-X&&e<o+X&&t>s-u&&t<r+u}var ei=class{_document;positions=/* @__PURE__ */ new Map;constructor(i){this._document=i}clear(){this.positions.clear()}cache(i){this.clear(),this.positions.set(this._document,{scrollPosition:this.getViewportScrollPosition()}),i.forEach(t=>{this.positions.set(t,{scrollPosition:{top:t.scrollTop,left:t.scrollLeft},clientRect:Wi(t)})})}handleScroll(i){let t=U(i),e=this.positions.get(t);if(!e)return null;let a=e.scrollPosition,r,o;if(t===this._document){let h=this.getViewportScrollPosition();r=h.top,o=h.left}else r=t.scrollTop,o=t.scrollLeft;let s=a.top-r,c=a.left-o;return this.positions.forEach((h,u)=>{h.clientRect&&t!==u&&t.contains(u)&&ye(h.clientRect,s,c)}),a.top=r,a.left=o,{top:s,left:c}}getViewportScrollPosition(){return{top:window.scrollY,left:window.scrollX}}};function vr(n,i){let t=n.rootNodes;if(t.length===1&&t[0].nodeType===i.ELEMENT_NODE)return t[0];let e=i.createElement(`div`);return t.forEach(a=>e.appendChild(a)),e}function Zi(n,i,t){for(let e in i)if(Object.hasOwn(i,e)){let a=i[e];a?n.setProperty(e,a,t?.has(e)?`important`:``):n.removeProperty(e)}return n}function ce(n,i){let t=i?``:`none`;Zi(n.style,{"touch-action":i?``:`none`,"-webkit-user-drag":i?``:`none`,"-webkit-tap-highlight-color":i?``:`transparent`,"user-select":t,"-ms-user-select":t,"-webkit-user-select":t,"-moz-user-select":t})}function lr(n,i,t){Zi(n.style,{position:i?``:`fixed`,top:i?``:`0`,opacity:i?``:`0`,left:i?``:`-999em`},t)}function ii(n,i){return i&&i!=`none`?n+` `+i:n}function cr(n,i){n.style.width=`${i.width}px`,n.style.height=`${i.height}px`,n.style.transform=Se(i.left,i.top)}function Se(n,i){return`translate3d(${Math.round(n)}px, ${Math.round(i)}px, 0)`}var xe={capture:!0};var Ai={passive:!1,capture:!0};var Vo=(()=>{class n{static ɵfac=function(e){return new(e||n)};static ɵcmp=dD({type:n,selectors:[[`ng-component`]],hostAttrs:[`cdk-drag-resets-container`,``],decls:0,vars:0,template:function(e,a){},styles:[`@layer cdk-resets {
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
`],encapsulation:2})}return n})();var Gi=(()=>{class n{_ngZone=E(ge$1);_document=E(Cr$1);_styleLoader=E(K);_renderer=E(Lr$1).createRenderer(null,null);_cleanupDocumentTouchmove;_scroll=new J;_dropInstances=/* @__PURE__ */ new Set;_dragInstances=/* @__PURE__ */ new Set;_activeDragInstances=ni$1([]);_globalListeners;_draggingPredicate=t=>t.isDragging();_domNodesToDirectives=null;pointerMove=new J;pointerUp=new J;registerDropContainer(t){this._dropInstances.has(t)||this._dropInstances.add(t)}registerDragItem(t){this._dragInstances.add(t),this._dragInstances.size===1&&this._ngZone.runOutsideAngular(()=>{this._cleanupDocumentTouchmove?.(),this._cleanupDocumentTouchmove=this._renderer.listen(this._document,`touchmove`,this._persistentTouchmoveListener,Ai)})}removeDropContainer(t){this._dropInstances.delete(t)}removeDragItem(t){this._dragInstances.delete(t),this.stopDragging(t),this._dragInstances.size===0&&this._cleanupDocumentTouchmove?.()}startDragging(t,e){if(!(this._activeDragInstances().indexOf(t)>-1)&&(this._styleLoader.load(Vo),this._activeDragInstances.update(a=>[...a,t]),this._activeDragInstances().length===1)){let a=e.type.startsWith(`touch`),r=s=>this.pointerUp.next(s),o=[[`scroll`,s=>this._scroll.next(s),xe],[`selectstart`,this._preventDefaultWhileDragging,Ai]];a?o.push([`touchend`,r,xe],[`touchcancel`,r,xe]):o.push([`mouseup`,r,xe]),a||o.push([`mousemove`,s=>this.pointerMove.next(s),Ai]),this._ngZone.runOutsideAngular(()=>{this._globalListeners=o.map(([s,c,h])=>this._renderer.listen(this._document,s,c,h))})}}stopDragging(t){this._activeDragInstances.update(e=>{let a=e.indexOf(t);return a>-1?(e.splice(a,1),[...e]):e}),this._activeDragInstances().length===0&&this._clearGlobalListeners()}isDragging(t){return this._activeDragInstances().indexOf(t)>-1}scrolled(t){let e=[this._scroll];return t&&t!==this._document&&e.push(new M(a=>this._ngZone.runOutsideAngular(()=>{let r=this._renderer.listen(t,`scroll`,o=>{this._activeDragInstances().length&&a.next(o)},xe);return()=>{r()}}))),fm(...e)}registerDirectiveNode(t,e){this._domNodesToDirectives??=/* @__PURE__ */ new WeakMap,this._domNodesToDirectives.set(t,e)}removeDirectiveNode(t){this._domNodesToDirectives?.delete(t)}getDragDirectiveForNode(t){return this._domNodesToDirectives?.get(t)||null}ngOnDestroy(){this._dragInstances.forEach(t=>this.removeDragItem(t)),this._dropInstances.forEach(t=>this.removeDropContainer(t)),this._domNodesToDirectives=null,this._clearGlobalListeners(),this.pointerMove.complete(),this.pointerUp.complete()}_preventDefaultWhileDragging=t=>{this._activeDragInstances().length>0&&t.preventDefault()};_persistentTouchmoveListener=t=>{this._activeDragInstances().length>0&&(this._activeDragInstances().some(this._draggingPredicate)&&t.preventDefault(),this.pointerMove.next(t))};_clearGlobalListeners(){this._globalListeners?.forEach(t=>t()),this._globalListeners=void 0}static ɵfac=function(e){return new(e||n)};static ɵprov=Hr$1({token:n,factory:n.ɵfac})}return n})();function mr(n){let i=n.toLowerCase().indexOf(`ms`)>-1?1:1e3;return parseFloat(n)*i}function qo(n){let i=getComputedStyle(n),t=zi(i,`transition-property`),e=t.find(s=>s===`transform`||s===`all`);if(!e)return 0;let a=t.indexOf(e),r=zi(i,`transition-duration`),o=zi(i,`transition-delay`);return mr(r[a])+mr(o[a])}function zi(n,i){return n.getPropertyValue(i).split(`,`).map(e=>e.trim())}var jo=/* @__PURE__ */ new Set([`position`]);var Vi=class{_document;_rootElement;_direction;_initialDomRect;_previewTemplate;_previewClass;_pickupPositionOnPage;_initialTransform;_zIndex;_renderer;_previewEmbeddedView=null;_preview;get element(){return this._preview}constructor(i,t,e,a,r,o,s,c,h,u){this._document=i,this._rootElement=t,this._direction=e,this._initialDomRect=a,this._previewTemplate=r,this._previewClass=o,this._pickupPositionOnPage=s,this._initialTransform=c,this._zIndex=h,this._renderer=u}attach(i){this._preview=this._createPreview(),i.appendChild(this._preview),dr(this._preview)&&this._preview.showPopover()}destroy(){this._preview.remove(),this._previewEmbeddedView?.destroy(),this._preview=this._previewEmbeddedView=null}setTransform(i){this._preview.style.transform=i}getBoundingClientRect(){return this._preview.getBoundingClientRect()}addClass(i){this._preview.classList.add(i)}getTransitionDuration(){return qo(this._preview)}addEventListener(i,t){return this._renderer.listen(this._preview,i,t)}_createPreview(){let i=this._previewTemplate,t=this._previewClass,e=i?i.template:null,a;if(e&&i){let r=i.matchSize?this._initialDomRect:null,o=i.viewContainer.createEmbeddedView(e,i.context);o.detectChanges(),a=vr(o,this._document),this._previewEmbeddedView=o,i.matchSize?cr(a,r):a.style.transform=Se(this._pickupPositionOnPage.x,this._pickupPositionOnPage.y)}else a=Fi(this._rootElement),cr(a,this._initialDomRect),this._initialTransform&&(a.style.transform=this._initialTransform);return Zi(a.style,{"pointer-events":`none`,margin:dr(a)?`0 auto 0 0`:`0`,position:`fixed`,top:`0`,left:`0`,"z-index":this._zIndex+``},jo),ce(a,!1),a.classList.add(`cdk-drag-preview`),a.setAttribute(`popover`,`manual`),a.setAttribute(`dir`,this._direction),t&&(Array.isArray(t)?t.forEach(r=>a.classList.add(r)):a.classList.add(t)),a}};function dr(n){return`showPopover`in n}var Ho={passive:!0};var hr={passive:!1};var Uo={passive:!1,capture:!0};var Wo=800;var pr=`cdk-drag-placeholder`;var gr=/* @__PURE__ */ new Set([`position`]);function wr(n,i,t={dragStartThreshold:5,pointerDirectionChangeThreshold:5}){let e=n.get(sc,null,{optional:!0})||n.get(Lr$1).createRenderer(null,null);return new qi(i,t,n.get(Cr$1),n.get(ge$1),n.get(Gt),n.get(Gi),e)}var qi=class{_config;_document;_ngZone;_viewportRuler;_dragDropRegistry;_renderer;_rootElementCleanups;_cleanupShadowRootSelectStart;_preview=null;_previewContainer;_placeholderRef=null;_placeholder;_pickupPositionInElement;_pickupPositionOnPage;_marker;_anchor=null;_passiveTransform={x:0,y:0};_activeTransform={x:0,y:0};_initialTransform;_hasStartedDragging=ni$1(!1);_hasMoved=!1;_initialContainer;_initialIndex;_parentPositions;_moveEvents=new J;_pointerDirectionDelta;_pointerPositionAtLastDirectionChange;_lastKnownPointerPosition;_rootElement;_ownerSVGElement=null;_rootElementTapHighlight;_pointerMoveSubscription=V.EMPTY;_pointerUpSubscription=V.EMPTY;_scrollSubscription=V.EMPTY;_resizeSubscription=V.EMPTY;_lastTouchEventTime;_dragStartTime;_boundaryElement=null;_nativeInteractionsEnabled=!0;_initialDomRect;_previewRect;_boundaryRect;_previewTemplate;_placeholderTemplate;_handles=[];_disabledHandles=/* @__PURE__ */ new Set;_dropContainer;_direction=`ltr`;_parentDragRef=null;_cachedShadowRoot;lockAxis=null;dragStartDelay=0;previewClass;scale=1;get disabled(){return this._disabled||!!(this._dropContainer&&this._dropContainer.disabled)}set disabled(i){i!==this._disabled&&(this._disabled=i,this._toggleNativeDragInteractions(),this._handles.forEach(t=>ce(t,i)))}_disabled=!1;beforeStarted=new J;started=new J;released=new J;ended=new J;entered=new J;exited=new J;dropped=new J;moved=this._moveEvents;data;constrainPosition;constructor(i,t,e,a,r,o,s){this._config=t,this._document=e,this._ngZone=a,this._viewportRuler=r,this._dragDropRegistry=o,this._renderer=s,this.withRootElement(i).withParent(t.parentDragRef||null),this._parentPositions=new ei(e),o.registerDragItem(this)}getPlaceholderElement(){return this._placeholder}getRootElement(){return this._rootElement}getVisibleElement(){return this.isDragging()?this.getPlaceholderElement():this.getRootElement()}withHandles(i){this._handles=i.map(e=>q$2(e)),this._handles.forEach(e=>ce(e,this.disabled)),this._toggleNativeDragInteractions();let t=/* @__PURE__ */ new Set;return this._disabledHandles.forEach(e=>{this._handles.indexOf(e)>-1&&t.add(e)}),this._disabledHandles=t,this}withPreviewTemplate(i){return this._previewTemplate=i,this}withPlaceholderTemplate(i){return this._placeholderTemplate=i,this}withRootElement(i){let t=q$2(i);if(t!==this._rootElement){this._removeRootElementListeners();let e=this._renderer;this._rootElementCleanups=this._ngZone.runOutsideAngular(()=>[e.listen(t,`mousedown`,this._pointerDown,hr),e.listen(t,`touchstart`,this._pointerDown,Ho),e.listen(t,`dragstart`,this._nativeDragStart,hr)]),this._initialTransform=void 0,this._rootElement=t}return typeof SVGElement<`u`&&this._rootElement instanceof SVGElement&&(this._ownerSVGElement=this._rootElement.ownerSVGElement),this}withBoundaryElement(i){return this._boundaryElement=i?q$2(i):null,this._resizeSubscription.unsubscribe(),i&&(this._resizeSubscription=this._viewportRuler.change(10).subscribe(()=>this._containInsideBoundaryOnResize())),this}withParent(i){return this._parentDragRef=i,this}dispose(){this._removeRootElementListeners(),this.isDragging()&&this._rootElement?.remove(),this._marker?.remove(),this._destroyPreview(),this._destroyPlaceholder(),this._dragDropRegistry.removeDragItem(this),this._removeListeners(),this.beforeStarted.complete(),this.started.complete(),this.released.complete(),this.ended.complete(),this.entered.complete(),this.exited.complete(),this.dropped.complete(),this._moveEvents.complete(),this._handles=[],this._disabledHandles.clear(),this._dropContainer=void 0,this._resizeSubscription.unsubscribe(),this._parentPositions.clear(),this._boundaryElement=this._rootElement=this._ownerSVGElement=this._placeholderTemplate=this._previewTemplate=this._marker=this._parentDragRef=null}isDragging(){return this._hasStartedDragging()&&this._dragDropRegistry.isDragging(this)}reset(){this._rootElement.style.transform=this._initialTransform||``,this._activeTransform={x:0,y:0},this._passiveTransform={x:0,y:0}}resetToBoundary(){if(this._boundaryElement&&this._rootElement&&Bo(this._boundaryElement.getBoundingClientRect(),this._rootElement.getBoundingClientRect())){let i=this._boundaryElement.getBoundingClientRect(),t=this._rootElement.getBoundingClientRect(),e=0,a=0;t.left<i.left?e=i.left-t.left:t.right>i.right&&(e=i.right-t.right),t.top<i.top?a=i.top-t.top:t.bottom>i.bottom&&(a=i.bottom-t.bottom);let r=this._activeTransform.x,o=this._activeTransform.y,s=r+e,c=o+a;this._rootElement.style.transform=Se(s,c),this._activeTransform={x:s,y:c},this._passiveTransform={x:s,y:c}}}disableHandle(i){!this._disabledHandles.has(i)&&this._handles.indexOf(i)>-1&&(this._disabledHandles.add(i),ce(i,!0))}enableHandle(i){this._disabledHandles.has(i)&&(this._disabledHandles.delete(i),ce(i,this.disabled))}withDirection(i){return this._direction=i,this}_withDropContainer(i){this._dropContainer=i}getFreeDragPosition(){let i=this.isDragging()?this._activeTransform:this._passiveTransform;return{x:i.x,y:i.y}}setFreeDragPosition(i){return this._activeTransform={x:0,y:0},this._passiveTransform.x=i.x,this._passiveTransform.y=i.y,this._dropContainer||this._applyRootElementTransform(i.x,i.y),this}withPreviewContainer(i){return this._previewContainer=i,this}_sortFromLastPointerPosition(){let i=this._lastKnownPointerPosition;i&&this._dropContainer&&this._updateActiveDropContainer(this._getConstrainedPointerPosition(i),i)}_removeListeners(){this._pointerMoveSubscription.unsubscribe(),this._pointerUpSubscription.unsubscribe(),this._scrollSubscription.unsubscribe(),this._cleanupShadowRootSelectStart?.(),this._cleanupShadowRootSelectStart=void 0}_destroyPreview(){this._preview?.destroy(),this._preview=null}_destroyPlaceholder(){this._anchor?.remove(),this._placeholder?.remove(),this._placeholderRef?.destroy(),this._placeholder=this._anchor=this._placeholderRef=null}_pointerDown=i=>{if(this.beforeStarted.next(),this._handles.length){let t=this._getTargetHandle(i);t&&!this._disabledHandles.has(t)&&!this.disabled&&this._initializeDragSequence(t,i)}else this.disabled||this._initializeDragSequence(this._rootElement,i)};_pointerMove=i=>{let t=this._getPointerPositionOnPage(i);if(!this._hasStartedDragging()){if(Math.abs(t.x-this._pickupPositionOnPage.x)+Math.abs(t.y-this._pickupPositionOnPage.y)>=this._config.dragStartThreshold){let s=Date.now()>=this._dragStartTime+this._getDragStartDelay(i),c=this._dropContainer;if(!s){this._endDragSequence(i);return}(!c||!c.isDragging()&&!c.isReceiving())&&(i.cancelable&&i.preventDefault(),this._hasStartedDragging.set(!0),this._ngZone.run(()=>this._startDragSequence(i)))}return}i.cancelable&&i.preventDefault();let e=this._getConstrainedPointerPosition(t);if(this._hasMoved=!0,this._lastKnownPointerPosition=t,this._updatePointerDirectionDelta(e),this._dropContainer)this._updateActiveDropContainer(e,t);else{let a=this.constrainPosition?this._initialDomRect:this._pickupPositionOnPage,r=this._activeTransform;r.x=e.x-a.x+this._passiveTransform.x,r.y=e.y-a.y+this._passiveTransform.y,this._applyRootElementTransform(r.x,r.y)}this._moveEvents.observers.length&&this._ngZone.run(()=>{this._moveEvents.next({source:this,pointerPosition:e,event:i,distance:this._getDragDistance(e),delta:this._pointerDirectionDelta})})};_pointerUp=i=>{this._endDragSequence(i)};_endDragSequence(i){if(this._dragDropRegistry.isDragging(this)&&(this._removeListeners(),this._dragDropRegistry.stopDragging(this),this._toggleNativeDragInteractions(),this._handles&&(this._rootElement.style.webkitTapHighlightColor=this._rootElementTapHighlight),!!this._hasStartedDragging()))if(this.released.next({source:this,event:i}),this._dropContainer)this._dropContainer._stopScrolling(),this._animatePreviewToPlaceholder().then(()=>{this._cleanupDragArtifacts(i),this._cleanupCachedDimensions(),this._dragDropRegistry.stopDragging(this)});else{this._passiveTransform.x=this._activeTransform.x;let t=this._getPointerPositionOnPage(i);this._passiveTransform.y=this._activeTransform.y,this._ngZone.run(()=>{this.ended.next({source:this,distance:this._getDragDistance(t),dropPoint:t,event:i})}),this._cleanupCachedDimensions(),this._dragDropRegistry.stopDragging(this)}}_startDragSequence(i){ke(i)&&(this._lastTouchEventTime=Date.now()),this._toggleNativeDragInteractions();let t=this._getShadowRoot(),e=this._dropContainer;if(t&&this._ngZone.runOutsideAngular(()=>{this._cleanupShadowRootSelectStart=this._renderer.listen(t,`selectstart`,Zo,Uo)}),e){let a=this._rootElement,r=a.parentNode,o=this._placeholder=this._createPlaceholderElement(),s=this._marker=this._marker||this._document.createComment(``);r.insertBefore(s,a),this._initialTransform=a.style.transform||``,this._preview=new Vi(this._document,this._rootElement,this._direction,this._initialDomRect,this._previewTemplate||null,this.previewClass||null,this._pickupPositionOnPage,this._initialTransform,this._config.zIndex||1e3,this._renderer),this._preview.attach(this._getPreviewInsertionPoint(r,t)),lr(a,!1,gr),this._document.body.appendChild(r.replaceChild(o,a)),this.started.next({source:this,event:i}),e.start(),this._initialContainer=e,this._initialIndex=e.getItemIndex(this)}else this.started.next({source:this,event:i}),this._initialContainer=this._initialIndex=void 0;this._parentPositions.cache(e?e.getScrollableParents():[])}_initializeDragSequence(i,t){this._parentDragRef&&t.stopPropagation();let e=this.isDragging(),a=ke(t),r=!a&&t.button!==0,o=this._rootElement,s=U(t),c=!a&&this._lastTouchEventTime&&this._lastTouchEventTime+Wo>Date.now(),h=a?ze(t):Be(t);if(s&&s.draggable&&t.type===`mousedown`&&t.preventDefault(),e||r||c||h)return;if(this._handles.length){let bt=o.style;this._rootElementTapHighlight=bt.webkitTapHighlightColor||``,bt.webkitTapHighlightColor=`transparent`}this._hasMoved=!1,this._hasStartedDragging.set(this._hasMoved),this._removeListeners(),this._initialDomRect=this._rootElement.getBoundingClientRect(),this._pointerMoveSubscription=this._dragDropRegistry.pointerMove.subscribe(this._pointerMove),this._pointerUpSubscription=this._dragDropRegistry.pointerUp.subscribe(this._pointerUp),this._scrollSubscription=this._dragDropRegistry.scrolled(this._getShadowRoot()).subscribe(bt=>this._updateOnScroll(bt)),this._boundaryElement&&(this._boundaryRect=Wi(this._boundaryElement));let u=this._previewTemplate;this._pickupPositionInElement=u&&u.template&&!u.matchSize?{x:0,y:0}:this._getPointerPositionInElement(this._initialDomRect,i,t);let X=this._pickupPositionOnPage=this._lastKnownPointerPosition=this._getPointerPositionOnPage(t);this._pointerDirectionDelta={x:0,y:0},this._pointerPositionAtLastDirectionChange={x:X.x,y:X.y},this._dragStartTime=Date.now(),this._dragDropRegistry.startDragging(this,t)}_cleanupDragArtifacts(i){lr(this._rootElement,!0,gr),this._marker.parentNode.replaceChild(this._rootElement,this._marker),this._destroyPreview(),this._destroyPlaceholder(),this._initialDomRect=this._boundaryRect=this._previewRect=this._initialTransform=void 0,this._ngZone.run(()=>{let t=this._dropContainer,e=t.getItemIndex(this),a=this._getPointerPositionOnPage(i),r=this._getDragDistance(a),o=t._isOverContainer(a.x,a.y);this.ended.next({source:this,distance:r,dropPoint:a,event:i}),this.dropped.next({item:this,currentIndex:e,previousIndex:this._initialIndex,container:t,previousContainer:this._initialContainer,isPointerOverContainer:o,distance:r,dropPoint:a,event:i}),t.drop(this,e,this._initialIndex,this._initialContainer,o,r,a,i),this._dropContainer=this._initialContainer})}_updateActiveDropContainer({x:i,y:t},{x:e,y:a}){let r=this._initialContainer._getSiblingContainerFromPosition(this,i,t);!r&&this._dropContainer!==this._initialContainer&&this._initialContainer._isOverContainer(i,t)&&(r=this._initialContainer),r&&r!==this._dropContainer&&this._ngZone.run(()=>{let o=this._dropContainer.getItemIndex(this),s=this._dropContainer.getItemAtIndex(o+1)?.getVisibleElement()||null;this.exited.next({item:this,container:this._dropContainer}),this._dropContainer.exit(this),this._conditionallyInsertAnchor(r,this._dropContainer,s),this._dropContainer=r,this._dropContainer.enter(this,i,t,r===this._initialContainer&&r.sortingDisabled?this._initialIndex:void 0),this.entered.next({item:this,container:r,currentIndex:r.getItemIndex(this)})}),this.isDragging()&&(this._dropContainer._startScrollingIfNecessary(e,a),this._dropContainer._sortItem(this,i,t,this._pointerDirectionDelta),this.constrainPosition?this._applyPreviewTransform(i,t):this._applyPreviewTransform(i-this._pickupPositionInElement.x,t-this._pickupPositionInElement.y))}_animatePreviewToPlaceholder(){if(!this._hasMoved)return Promise.resolve();let i=this._placeholder.getBoundingClientRect();this._preview.addClass(`cdk-drag-animating`),this._applyPreviewTransform(i.left,i.top);let t=this._preview.getTransitionDuration();return t===0?Promise.resolve():this._ngZone.runOutsideAngular(()=>new Promise(e=>{let a=s=>{(!s||this._preview&&U(s)===this._preview.element&&s.propertyName===`transform`)&&(o(),e(),clearTimeout(r))},r=setTimeout(a,t*1.5),o=this._preview.addEventListener(`transitionend`,a)}))}_createPlaceholderElement(){let i=this._placeholderTemplate,t=i?i.template:null,e;return t?(this._placeholderRef=i.viewContainer.createEmbeddedView(t,i.context),this._placeholderRef.detectChanges(),e=vr(this._placeholderRef,this._document)):e=Fi(this._rootElement),e.style.pointerEvents=`none`,e.classList.add(pr),e}_getPointerPositionInElement(i,t,e){let a=t===this._rootElement?null:t,r=a?a.getBoundingClientRect():i,o=ke(e)?e.targetTouches[0]:e,s=this._getViewportScrollPosition(),c=o.pageX-r.left-s.left,h=o.pageY-r.top-s.top;return{x:r.left-i.left+c,y:r.top-i.top+h}}_getPointerPositionOnPage(i){let t=this._getViewportScrollPosition(),e=ke(i)?i.targetTouches[0]||i.changedTouches[0]||{pageX:0,pageY:0}:i,a=e.pageX-t.left,r=e.pageY-t.top;if(this._ownerSVGElement){let o=this._ownerSVGElement.getScreenCTM();if(o){let s=this._ownerSVGElement.createSVGPoint();return s.x=a,s.y=r,s.matrixTransform(o.inverse())}}return{x:a,y:r}}_getConstrainedPointerPosition(i){let t=this._dropContainer?this._dropContainer.lockAxis:null,{x:e,y:a}=this.constrainPosition?this.constrainPosition(i,this,this._initialDomRect,this._pickupPositionInElement):i;if(this.lockAxis===`x`||t===`x`?a=this._pickupPositionOnPage.y-(this.constrainPosition?this._pickupPositionInElement.y:0):(this.lockAxis===`y`||t===`y`)&&(e=this._pickupPositionOnPage.x-(this.constrainPosition?this._pickupPositionInElement.x:0)),this._boundaryRect){let{x:r,y:o}=this.constrainPosition?{x:0,y:0}:this._pickupPositionInElement,s=this._boundaryRect,{width:c,height:h}=this._getPreviewRect(),u=s.top+o,X=s.bottom-(h-o),bt=s.left+r,_i=s.right-(c-r);e=_r(e,bt,_i),a=_r(a,u,X)}return{x:e,y:a}}_updatePointerDirectionDelta(i){let{x:t,y:e}=i,a=this._pointerDirectionDelta,r=this._pointerPositionAtLastDirectionChange,o=Math.abs(t-r.x),s=Math.abs(e-r.y);return o>this._config.pointerDirectionChangeThreshold&&(a.x=t>r.x?1:-1,r.x=t),s>this._config.pointerDirectionChangeThreshold&&(a.y=e>r.y?1:-1,r.y=e),a}_toggleNativeDragInteractions(){if(!this._rootElement||!this._handles)return;let i=this._handles.length>0||!this.isDragging();i!==this._nativeInteractionsEnabled&&(this._nativeInteractionsEnabled=i,ce(this._rootElement,i))}_removeRootElementListeners(){this._rootElementCleanups?.forEach(i=>i()),this._rootElementCleanups=void 0}_applyRootElementTransform(i,t){let e=1/this.scale,a=Se(i*e,t*e),r=this._rootElement.style;this._initialTransform??=r.transform&&r.transform!=`none`?r.transform:``,r.transform=ii(a,this._initialTransform)}_applyPreviewTransform(i,t){let e=this._previewTemplate?.template?void 0:this._initialTransform,a=Se(i,t);this._preview.setTransform(ii(a,e))}_getDragDistance(i){let t=this._pickupPositionOnPage;return t?{x:i.x-t.x,y:i.y-t.y}:{x:0,y:0}}_cleanupCachedDimensions(){this._boundaryRect=this._previewRect=void 0,this._parentPositions.clear()}_containInsideBoundaryOnResize(){let{x:i,y:t}=this._passiveTransform;if(i===0&&t===0||this.isDragging()||!this._boundaryElement)return;let e=this._rootElement.getBoundingClientRect(),a=this._boundaryElement.getBoundingClientRect();if(a.width===0&&a.height===0||e.width===0&&e.height===0)return;let r=a.left-e.left,o=e.right-a.right,s=a.top-e.top,c=e.bottom-a.bottom;a.width>e.width?(r>0&&(i+=r),o>0&&(i-=o)):i=0,a.height>e.height?(s>0&&(t+=s),c>0&&(t-=c)):t=0,(i!==this._passiveTransform.x||t!==this._passiveTransform.y)&&this.setFreeDragPosition({y:t,x:i})}_getDragStartDelay(i){let t=this.dragStartDelay;return typeof t==`number`?t:ke(i)?t.touch:t?t.mouse:0}_updateOnScroll(i){let t=this._parentPositions.handleScroll(i);if(t){let e=U(i);this._boundaryRect&&e!==this._boundaryElement&&e.contains(this._boundaryElement)&&ye(this._boundaryRect,t.top,t.left),this._pickupPositionOnPage.x+=t.left,this._pickupPositionOnPage.y+=t.top,this._dropContainer||(this._activeTransform.x-=t.left,this._activeTransform.y-=t.top,this._applyRootElementTransform(this._activeTransform.x,this._activeTransform.y))}}_getViewportScrollPosition(){return this._parentPositions.positions.get(this._document)?.scrollPosition||this._parentPositions.getViewportScrollPosition()}_getShadowRoot(){return this._cachedShadowRoot===void 0&&(this._cachedShadowRoot=Mi(this._rootElement)),this._cachedShadowRoot}_getPreviewInsertionPoint(i,t){let e=this._previewContainer||`global`;if(e===`parent`)return i;if(e===`global`){let a=this._document;return t||a.fullscreenElement||a.webkitFullscreenElement||a.body}return q$2(e)}_getPreviewRect(){return(!this._previewRect||!this._previewRect.width&&!this._previewRect.height)&&(this._previewRect=this._preview?this._preview.getBoundingClientRect():this._initialDomRect),this._previewRect}_nativeDragStart=i=>{if(this._handles.length){let t=this._getTargetHandle(i);t&&!this._disabledHandles.has(t)&&!this.disabled&&i.preventDefault()}else this.disabled||i.preventDefault()};_getTargetHandle(i){return this._handles.find(t=>i.target&&(i.target===t||t.contains(i.target)))}_conditionallyInsertAnchor(i,t,e){if(i===this._initialContainer)this._anchor?.remove(),this._anchor=null;else if(t===this._initialContainer&&t.hasAnchor){let a=this._anchor??=Fi(this._placeholder);a.classList.remove(pr),a.classList.add(`cdk-drag-anchor`),a.style.transform=``,e?e.before(a):q$2(t.element).appendChild(a)}}};function _r(n,i,t){return Math.max(i,Math.min(t,n))}function ke(n){return n.type[0]===`t`}function Zo(n){n.preventDefault()}function xr(n,i,t){let e=ur(i,n.length-1),a=ur(t,n.length-1);if(e===a)return;let r=n[e],o=a<e?-1:1;for(let s=e;s!==a;s+=o)n[s]=n[s+o];n[a]=r}function ur(n,i){return Math.max(0,Math.min(i,n))}var ni=class{_dragDropRegistry;_element;_sortPredicate;_itemPositions=[];_activeDraggables;orientation=`vertical`;direction=`ltr`;constructor(i){this._dragDropRegistry=i}_previousSwap={drag:null,delta:0,overlaps:!1};start(i){this.withItems(i)}sort(i,t,e,a){let r=this._itemPositions,o=this._getItemIndexFromPointerPosition(i,t,e,a);if(o===-1&&r.length>0)return null;let s=this.orientation===`horizontal`,c=r.findIndex(et=>et.drag===i),h=r[o],u=r[c].clientRect,X=h.clientRect,bt=c>o?1:-1,_i=this._getItemOffsetPx(u,X,bt),Po=this._getSiblingOffsetPx(c,r,bt),Ro=r.slice();return xr(r,c,o),r.forEach((et,Oo)=>{if(Ro[Oo]===et)return;let ln=et.drag===i,ui=ln?_i:Po,cn=ln?i.getPlaceholderElement():et.drag.getRootElement();et.offset+=ui;let mn=Math.round(et.offset*(1/et.drag.scale));s?(cn.style.transform=ii(`translate3d(${mn}px, 0, 0)`,et.initialTransform),ye(et.clientRect,0,ui)):(cn.style.transform=ii(`translate3d(0, ${mn}px, 0)`,et.initialTransform),ye(et.clientRect,ui,0))}),this._previousSwap.overlaps=Bi(X,t,e),this._previousSwap.drag=h.drag,this._previousSwap.delta=s?a.x:a.y,{previousIndex:c,currentIndex:o}}enter(i,t,e,a){let r=this._activeDraggables,o=r.indexOf(i),s=i.getPlaceholderElement();o>-1&&r.splice(o,1);let c=a==null||a<0?this._getItemIndexFromPointerPosition(i,t,e):a,h=r[c];if(h===i&&(h=r[c+1]),!h&&(c==null||c===-1||c<r.length-1)&&this._shouldEnterAsFirstChild(t,e)&&(h=r[0]),h&&!this._dragDropRegistry.isDragging(h)){let u=h.getRootElement();u.parentElement.insertBefore(s,u),r.splice(c,0,i)}else this._element.appendChild(s),r.push(i);s.style.transform=``,this._cacheItemPositions()}withItems(i){this._activeDraggables=i.slice(),this._cacheItemPositions()}withSortPredicate(i){this._sortPredicate=i}reset(){this._activeDraggables?.forEach(i=>{let t=i.getRootElement();if(t){let e=this._itemPositions.find(a=>a.drag===i)?.initialTransform;t.style.transform=e||``}}),this._itemPositions=[],this._activeDraggables=[],this._previousSwap.drag=null,this._previousSwap.delta=0,this._previousSwap.overlaps=!1}getActiveItemsSnapshot(){return this._activeDraggables}getItemIndex(i){return this._getVisualItemPositions().findIndex(t=>t.drag===i)}getItemAtIndex(i){return this._getVisualItemPositions()[i]?.drag||null}updateOnScroll(i,t){this._itemPositions.forEach(({clientRect:e})=>{ye(e,i,t)}),this._itemPositions.forEach(({drag:e})=>{this._dragDropRegistry.isDragging(e)&&e._sortFromLastPointerPosition()})}withElementContainer(i){this._element=i}_cacheItemPositions(){let i=this.orientation===`horizontal`;this._itemPositions=this._activeDraggables.map(t=>{let e=t.getVisibleElement();return{drag:t,offset:0,initialTransform:e.style.transform||``,clientRect:Wi(e)}}).sort((t,e)=>i?t.clientRect.left-e.clientRect.left:t.clientRect.top-e.clientRect.top)}_getVisualItemPositions(){return this.orientation===`horizontal`&&this.direction===`rtl`?this._itemPositions.slice().reverse():this._itemPositions}_getItemOffsetPx(i,t,e){let a=this.orientation===`horizontal`,r=a?t.left-i.left:t.top-i.top;return e===-1&&(r+=a?t.width-i.width:t.height-i.height),r}_getSiblingOffsetPx(i,t,e){let a=this.orientation===`horizontal`,r=t[i].clientRect,o=t[i+e*-1],s=r[a?`width`:`height`]*e;if(o){let c=a?`left`:`top`,h=a?`right`:`bottom`;e===-1?s-=o.clientRect[c]-r[h]:s+=r[c]-o.clientRect[h]}return s}_shouldEnterAsFirstChild(i,t){if(!this._activeDraggables.length)return!1;let e=this._itemPositions,a=this.orientation===`horizontal`;if(e[0].drag!==this._activeDraggables[0]){let o=e[e.length-1].clientRect;return a?i>=o.right:t>=o.bottom}else{let o=e[0].clientRect;return a?i<=o.left:t<=o.top}}_getItemIndexFromPointerPosition(i,t,e,a){let r=this.orientation===`horizontal`,o=this._itemPositions.findIndex(({drag:s,clientRect:c})=>{if(s===i)return!1;if(a){let h=r?a.x:a.y;if(s===this._previousSwap.drag&&this._previousSwap.overlaps&&h===this._previousSwap.delta)return!1}return r?t>=Math.floor(c.left)&&t<Math.floor(c.right):e>=Math.floor(c.top)&&e<Math.floor(c.bottom)});return o===-1||!this._sortPredicate(o,i)?-1:o}};var ji=class{_document;_dragDropRegistry;_element;_sortPredicate;_rootNode;_activeItems;_previousSwap={drag:null,deltaX:0,deltaY:0,overlaps:!1};_relatedNodes=[];constructor(i,t){this._document=i,this._dragDropRegistry=t}start(i){let t=this._element.childNodes;this._relatedNodes=[];for(let e=0;e<t.length;e++){let a=t[e];this._relatedNodes.push([a,a.nextSibling])}this.withItems(i)}sort(i,t,e,a){let r=this._getItemIndexFromPointerPosition(i,t,e),o=this._previousSwap;if(r===-1||this._activeItems[r]===i)return null;let s=this._activeItems[r];if(o.drag===s&&o.overlaps&&o.deltaX===a.x&&o.deltaY===a.y)return null;let c=this.getItemIndex(i),h=i.getPlaceholderElement(),u=s.getRootElement();r>c?u.after(h):u.before(h),xr(this._activeItems,c,r);let X=this._getRootNode().elementFromPoint(t,e);return o.deltaX=a.x,o.deltaY=a.y,o.drag=s,o.overlaps=u===X||u.contains(X),{previousIndex:c,currentIndex:r}}enter(i,t,e,a){let r=this._activeItems.indexOf(i);r>-1&&this._activeItems.splice(r,1);let o=a==null||a<0?this._getItemIndexFromPointerPosition(i,t,e):a;o===-1&&(o=this._getClosestItemIndexToPointer(i,t,e));let s=this._activeItems[o];s&&!this._dragDropRegistry.isDragging(s)?(this._activeItems.splice(o,0,i),s.getRootElement().before(i.getPlaceholderElement())):(this._activeItems.push(i),this._element.appendChild(i.getPlaceholderElement()))}withItems(i){this._activeItems=i.slice()}withSortPredicate(i){this._sortPredicate=i}reset(){let i=this._element,t=this._previousSwap;for(let e=this._relatedNodes.length-1;e>-1;e--){let[a,r]=this._relatedNodes[e];a.parentNode===i&&a.nextSibling!==r&&(r===null?i.appendChild(a):r.parentNode===i&&i.insertBefore(a,r))}this._relatedNodes=[],this._activeItems=[],t.drag=null,t.deltaX=t.deltaY=0,t.overlaps=!1}getActiveItemsSnapshot(){return this._activeItems}getItemIndex(i){return this._activeItems.indexOf(i)}getItemAtIndex(i){return this._activeItems[i]||null}updateOnScroll(){this._activeItems.forEach(i=>{this._dragDropRegistry.isDragging(i)&&i._sortFromLastPointerPosition()})}withElementContainer(i){i!==this._element&&(this._element=i,this._rootNode=void 0)}_getItemIndexFromPointerPosition(i,t,e){let a=this._getRootNode().elementFromPoint(Math.floor(t),Math.floor(e)),r=a?this._activeItems.findIndex(o=>{let s=o.getRootElement();return a===s||s.contains(a)}):-1;return r===-1||!this._sortPredicate(r,i)?-1:r}_getRootNode(){return this._rootNode||(this._rootNode=Mi(this._element)||this._document),this._rootNode}_getClosestItemIndexToPointer(i,t,e){if(this._activeItems.length===0)return-1;if(this._activeItems.length===1)return 0;let a=1/0,r=-1;for(let o=0;o<this._activeItems.length;o++){let s=this._activeItems[o];if(s!==i){let{x:c,y:h}=s.getRootElement().getBoundingClientRect(),u=Math.hypot(t-c,e-h);u<a&&(a=u,r=o)}}return r}};var fr=.05;var kr=.05;var st=(function(n){return n[n.NONE=0]=`NONE`,n[n.UP=1]=`UP`,n[n.DOWN=2]=`DOWN`,n})(st||{});var $=(function(n){return n[n.NONE=0]=`NONE`,n[n.LEFT=1]=`LEFT`,n[n.RIGHT=2]=`RIGHT`,n})($||{});function yr(n,i){return new Hi(i,n.get(Gi),n.get(Cr$1),n.get(ge$1),n.get(Gt))}var Hi=class{_dragDropRegistry;_ngZone;_viewportRuler;element;disabled=!1;sortingDisabled=!1;lockAxis=null;autoScrollDisabled=!1;autoScrollStep=2;hasAnchor=!1;enterPredicate=()=>!0;sortPredicate=()=>!0;beforeStarted=new J;entered=new J;exited=new J;dropped=new J;sorted=new J;receivingStarted=new J;receivingStopped=new J;data;_container;_isDragging=!1;_parentPositions;_sortStrategy;_domRect;_draggables=[];_siblings=[];_activeSiblings=/* @__PURE__ */ new Set;_viewportScrollSubscription=V.EMPTY;_verticalScrollDirection=st.NONE;_horizontalScrollDirection=$.NONE;_scrollNode;_stopScrollTimers=new J;_cachedShadowRoot=null;_document;_scrollableElements=[];_initialScrollSnap;_direction=`ltr`;constructor(i,t,e,a,r){this._dragDropRegistry=t,this._ngZone=a,this._viewportRuler=r;let o=this.element=q$2(i);this._document=e,this.withOrientation(`vertical`).withElementContainer(o),t.registerDropContainer(this),this._parentPositions=new ei(e)}dispose(){this._stopScrolling(),this._stopScrollTimers.complete(),this._viewportScrollSubscription.unsubscribe(),this.beforeStarted.complete(),this.entered.complete(),this.exited.complete(),this.dropped.complete(),this.sorted.complete(),this.receivingStarted.complete(),this.receivingStopped.complete(),this._activeSiblings.clear(),this._scrollNode=null,this._parentPositions.clear(),this._dragDropRegistry.removeDropContainer(this)}isDragging(){return this._isDragging}start(){this._draggingStarted(),this._notifyReceivingSiblings()}enter(i,t,e,a){this._draggingStarted(),a==null&&this.sortingDisabled&&(a=this._draggables.indexOf(i)),this._sortStrategy.enter(i,t,e,a),this._cacheParentPositions(),this._notifyReceivingSiblings(),this.entered.next({item:i,container:this,currentIndex:this.getItemIndex(i)})}exit(i){this._reset(),this.exited.next({item:i,container:this})}drop(i,t,e,a,r,o,s,c){this._reset(),this.dropped.next({item:i,currentIndex:t,previousIndex:e,container:this,previousContainer:a,isPointerOverContainer:r,distance:o,dropPoint:s,event:c})}withItems(i){let t=this._draggables;return this._draggables=i,i.forEach(e=>e._withDropContainer(this)),this.isDragging()&&(t.filter(a=>a.isDragging()).every(a=>i.indexOf(a)===-1)?this._reset():this._sortStrategy.withItems(this._draggables)),this}withDirection(i){return this._direction=i,this._sortStrategy instanceof ni&&(this._sortStrategy.direction=i),this}connectedTo(i){return this._siblings=i.slice(),this}withOrientation(i){if(i===`mixed`)this._sortStrategy=new ji(this._document,this._dragDropRegistry);else{let t=new ni(this._dragDropRegistry);t.direction=this._direction,t.orientation=i,this._sortStrategy=t}return this._sortStrategy.withElementContainer(this._container),this._sortStrategy.withSortPredicate((t,e)=>this.sortPredicate(t,e,this)),this}withScrollableParents(i){let t=this._container;return this._scrollableElements=i.indexOf(t)===-1?[t,...i]:i.slice(),this}withElementContainer(i){if(i===this._container)return this;q$2(this.element);let e=this._scrollableElements.indexOf(this._container),a=this._scrollableElements.indexOf(i);return e>-1&&this._scrollableElements.splice(e,1),a>-1&&this._scrollableElements.splice(a,1),this._sortStrategy&&this._sortStrategy.withElementContainer(i),this._cachedShadowRoot=null,this._scrollableElements.unshift(i),this._container=i,this}getScrollableParents(){return this._scrollableElements}getItemIndex(i){return this._isDragging?this._sortStrategy.getItemIndex(i):this._draggables.indexOf(i)}getItemAtIndex(i){return this._isDragging?this._sortStrategy.getItemAtIndex(i):this._draggables[i]||null}isReceiving(){return this._activeSiblings.size>0}_sortItem(i,t,e,a){if(this.sortingDisabled||!this._domRect||!sr(this._domRect,fr,t,e))return;let r=this._sortStrategy.sort(i,t,e,a);r&&this.sorted.next({previousIndex:r.previousIndex,currentIndex:r.currentIndex,container:this,item:i})}_startScrollingIfNecessary(i,t){if(this.autoScrollDisabled)return;let e,a=st.NONE,r=$.NONE;if(this._parentPositions.positions.forEach((o,s)=>{s===this._document||!o.clientRect||e||sr(o.clientRect,fr,i,t)&&([a,r]=Go(s,o.clientRect,this._direction,i,t),(a||r)&&(e=s))}),!a&&!r){let{width:o,height:s}=this._viewportRuler.getViewportSize(),c={width:o,height:s,top:0,right:o,bottom:s,left:0};a=Sr(c,t),r=Cr(c,i),e=window}e&&(a!==this._verticalScrollDirection||r!==this._horizontalScrollDirection||e!==this._scrollNode)&&(this._verticalScrollDirection=a,this._horizontalScrollDirection=r,this._scrollNode=e,(a||r)&&e?this._ngZone.runOutsideAngular(this._startScrollInterval):this._stopScrolling())}_stopScrolling(){this._stopScrollTimers.next()}_draggingStarted(){let i=this._container.style;this.beforeStarted.next(),this._isDragging=!0,this._initialScrollSnap=i.msScrollSnapType||i.scrollSnapType||``,i.scrollSnapType=i.msScrollSnapType=`none`,this._sortStrategy.start(this._draggables),this._cacheParentPositions(),this._viewportScrollSubscription.unsubscribe(),this._listenToScrollEvents()}_cacheParentPositions(){this._parentPositions.cache(this._scrollableElements),this._domRect=this._parentPositions.positions.get(this._container).clientRect}_reset(){this._isDragging=!1;let i=this._container.style;i.scrollSnapType=i.msScrollSnapType=this._initialScrollSnap,this._siblings.forEach(t=>t._stopReceiving(this)),this._sortStrategy.reset(),this._stopScrolling(),this._viewportScrollSubscription.unsubscribe(),this._parentPositions.clear()}_startScrollInterval=()=>{this._stopScrolling(),jg(0,Wg).pipe(Tm(this._stopScrollTimers)).subscribe(()=>{let i=this._scrollNode,t=this.autoScrollStep;this._verticalScrollDirection===st.UP?i.scrollBy(0,-t):this._verticalScrollDirection===st.DOWN&&i.scrollBy(0,t),this._horizontalScrollDirection===$.LEFT?i.scrollBy(-t,0):this._horizontalScrollDirection===$.RIGHT&&i.scrollBy(t,0)})};_isOverContainer(i,t){return this._domRect!=null&&Bi(this._domRect,i,t)}_getSiblingContainerFromPosition(i,t,e){return this._siblings.find(a=>a._canReceive(i,t,e))}_canReceive(i,t,e){if(!this._domRect||!Bi(this._domRect,t,e)||!this.enterPredicate(i,this))return!1;let a=this._getShadowRoot().elementFromPoint(t,e);return a?a===this._container||this._container.contains(a):!1}_startReceiving(i,t){let e=this._activeSiblings;!e.has(i)&&t.every(a=>this.enterPredicate(a,this)||this._draggables.indexOf(a)>-1)&&(e.add(i),this._cacheParentPositions(),this._listenToScrollEvents(),this.receivingStarted.next({initiator:i,receiver:this,items:t}))}_stopReceiving(i){this._activeSiblings.delete(i),this._viewportScrollSubscription.unsubscribe(),this.receivingStopped.next({initiator:i,receiver:this})}_listenToScrollEvents(){this._viewportScrollSubscription=this._dragDropRegistry.scrolled(this._getShadowRoot()).subscribe(i=>{if(this.isDragging()){let t=this._parentPositions.handleScroll(i);t&&this._sortStrategy.updateOnScroll(t.top,t.left)}else this.isReceiving()&&this._cacheParentPositions()})}_getShadowRoot(){if(!this._cachedShadowRoot){let i=Mi(this._container);this._cachedShadowRoot=i||this._document}return this._cachedShadowRoot}_notifyReceivingSiblings(){let i=this._sortStrategy.getActiveItemsSnapshot().filter(t=>t.isDragging());this._siblings.forEach(t=>t._startReceiving(this,i))}};function Sr(n,i){let{top:t,bottom:e,height:a}=n,r=a*kr;return i>=t-r&&i<=t+r?st.UP:i>=e-r&&i<=e+r?st.DOWN:st.NONE}function Cr(n,i){let{left:t,right:e,width:a}=n,r=a*kr;return i>=t-r&&i<=t+r?$.LEFT:i>=e-r&&i<=e+r?$.RIGHT:$.NONE}function Go(n,i,t,e,a){let r=Sr(i,a),o=Cr(i,e),s=st.NONE,c=$.NONE;if(r){let h=n.scrollTop;r===st.UP?h>0&&(s=st.UP):n.scrollHeight-h>n.clientHeight&&(s=st.DOWN)}if(o){let h=n.scrollLeft;t===`rtl`?o===$.RIGHT?h<0&&(c=$.RIGHT):n.scrollWidth+h>n.clientWidth&&(c=$.LEFT):o===$.LEFT?h>0&&(c=$.LEFT):n.scrollWidth-h>n.clientWidth&&(c=$.RIGHT)}return[s,c]}var $o=(()=>{class n{_injector=E(ee);createDrag(t,e){return wr(this._injector,t,e)}createDropList(t){return yr(this._injector,t)}static ɵfac=function(e){return new(e||n)};static ɵprov=Hr$1({token:n,factory:n.ɵfac})}return n})();var br=new A(`CDK_DRAG_PARENT`);var Qo=new A(`CdkDragHandle`);var Dr=new A(`CDK_DRAG_CONFIG`);var Tr=new A(`CdkDropList`);var Mr=(()=>{class n{element=E(Br$1);dropContainer=E(Tr,{optional:!0,skipSelf:!0});_ngZone=E(ge$1);_viewContainerRef=E(qi$1);_dir=E(Et,{optional:!0});_changeDetectorRef=E(yj);_selfHandle=E(Qo,{optional:!0,self:!0});_parentDrag=E(br,{optional:!0,skipSelf:!0});_dragDropRegistry=E(Gi);_destroyed=new J;_handles=new Jn([]);_previewTemplate=null;_placeholderTemplate=null;_dragRef;data;lockAxis=null;rootElementSelector;boundaryElement;dragStartDelay;freeDragPosition;get disabled(){return this._disabled||!!(this.dropContainer&&this.dropContainer.disabled)}set disabled(t){this._disabled=t,this._dragRef.disabled=this._disabled}_disabled=!1;constrainPosition;previewClass;previewContainer;scale=1;started=new Qe;released=new Qe;ended=new Qe;entered=new Qe;exited=new Qe;dropped=new Qe;moved=new M(t=>{let e=this._dragRef.moved.pipe(Se$1(a=>({source:this,pointerPosition:a.pointerPosition,event:a.event,delta:a.delta,distance:a.distance}))).subscribe(t);return()=>{e.unsubscribe()}});_injector=E(ee);constructor(){let t=this.dropContainer,e=E(Dr,{optional:!0});this._dragRef=wr(this._injector,this.element,{dragStartThreshold:e&&e.dragStartThreshold!=null?e.dragStartThreshold:5,pointerDirectionChangeThreshold:e&&e.pointerDirectionChangeThreshold!=null?e.pointerDirectionChangeThreshold:5,zIndex:e?.zIndex}),this._dragRef.data=this,this._dragDropRegistry.registerDirectiveNode(this.element.nativeElement,this),e&&this._assignDefaults(e),t&&(t.addItem(this),t._dropListRef.beforeStarted.pipe(Tm(this._destroyed)).subscribe(()=>{this._dragRef.scale=this.scale})),this._syncInputs(this._dragRef),this._handleEvents(this._dragRef)}getPlaceholderElement(){return this._dragRef.getPlaceholderElement()}getRootElement(){return this._dragRef.getRootElement()}reset(){this._dragRef.reset()}resetToBoundary(){this._dragRef.resetToBoundary()}getFreeDragPosition(){return this._dragRef.getFreeDragPosition()}setFreeDragPosition(t){this._dragRef.setFreeDragPosition(t)}ngAfterViewInit(){dI(()=>{this._updateRootElement(),this._setupHandlesListener(),this._dragRef.scale=this.scale,this.freeDragPosition&&this._dragRef.setFreeDragPosition(this.freeDragPosition)},{injector:this._injector})}ngOnChanges(t){let e=t.rootElementSelector,a=t.freeDragPosition;e&&!e.firstChange&&this._updateRootElement(),this._dragRef.scale=this.scale,a&&!a.firstChange&&this.freeDragPosition&&this._dragRef.setFreeDragPosition(this.freeDragPosition)}ngOnDestroy(){this.dropContainer&&this.dropContainer.removeItem(this),this._dragDropRegistry.removeDirectiveNode(this.element.nativeElement),this._ngZone.runOutsideAngular(()=>{this._handles.complete(),this._destroyed.next(),this._destroyed.complete(),this._dragRef.dispose()})}_addHandle(t){let e=this._handles.getValue();e.push(t),this._handles.next(e)}_removeHandle(t){let e=this._handles.getValue(),a=e.indexOf(t);a>-1&&(e.splice(a,1),this._handles.next(e))}_setPreviewTemplate(t){this._previewTemplate=t}_resetPreviewTemplate(t){t===this._previewTemplate&&(this._previewTemplate=null)}_setPlaceholderTemplate(t){this._placeholderTemplate=t}_resetPlaceholderTemplate(t){t===this._placeholderTemplate&&(this._placeholderTemplate=null)}_updateRootElement(){let t=this.element.nativeElement,e=t;this.rootElementSelector&&(e=t.closest!==void 0?t.closest(this.rootElementSelector):t.parentElement?.closest(this.rootElementSelector)),this._dragRef.withRootElement(e||t)}_getBoundaryElement(){let t=this.boundaryElement;return t?typeof t==`string`?this.element.nativeElement.closest(t):q$2(t):null}_syncInputs(t){t.beforeStarted.subscribe(()=>{if(!t.isDragging()){let e=this._dir,a=this.dragStartDelay,r=this._placeholderTemplate?{template:this._placeholderTemplate.templateRef,context:this._placeholderTemplate.data,viewContainer:this._viewContainerRef}:null,o=this._previewTemplate?{template:this._previewTemplate.templateRef,context:this._previewTemplate.data,matchSize:this._previewTemplate.matchSize,viewContainer:this._viewContainerRef}:null;t.disabled=this.disabled,t.lockAxis=this.lockAxis,t.scale=this.scale,t.dragStartDelay=typeof a==`object`&&a?a:et(a),t.constrainPosition=this.constrainPosition,t.previewClass=this.previewClass,t.withBoundaryElement(this._getBoundaryElement()).withPlaceholderTemplate(r).withPreviewTemplate(o).withPreviewContainer(this.previewContainer||`global`),e&&t.withDirection(e.value)}}),t.beforeStarted.pipe(gn(1)).subscribe(()=>{if(this._parentDrag){t.withParent(this._parentDrag._dragRef);return}let e=this.element.nativeElement.parentElement;for(;e;){let a=this._dragDropRegistry.getDragDirectiveForNode(e);if(a){t.withParent(a._dragRef);break}e=e.parentElement}})}_handleEvents(t){t.started.subscribe(e=>{this.started.emit({source:this,event:e.event}),this._changeDetectorRef.markForCheck()}),t.released.subscribe(e=>{this.released.emit({source:this,event:e.event})}),t.ended.subscribe(e=>{this.ended.emit({source:this,distance:e.distance,dropPoint:e.dropPoint,event:e.event}),this._changeDetectorRef.markForCheck()}),t.entered.subscribe(e=>{this.entered.emit({container:e.container.data,item:this,currentIndex:e.currentIndex})}),t.exited.subscribe(e=>{this.exited.emit({container:e.container.data,item:this})}),t.dropped.subscribe(e=>{this.dropped.emit({previousIndex:e.previousIndex,currentIndex:e.currentIndex,previousContainer:e.previousContainer.data,container:e.container.data,isPointerOverContainer:e.isPointerOverContainer,item:this,distance:e.distance,dropPoint:e.dropPoint,event:e.event})})}_assignDefaults(t){let{lockAxis:e,dragStartDelay:a,constrainPosition:r,previewClass:o,boundaryElement:s,draggingDisabled:c,rootElementSelector:h,previewContainer:u}=t;this.disabled=c??!1,this.dragStartDelay=a||0,this.lockAxis=e||null,r&&(this.constrainPosition=r),o&&(this.previewClass=o),s&&(this.boundaryElement=s),h&&(this.rootElementSelector=h),u&&(this.previewContainer=u)}_setupHandlesListener(){this._handles.pipe(_m(t=>{let e=t.map(a=>a.element);this._selfHandle&&this.rootElementSelector&&e.push(this.element),this._dragRef.withHandles(e)}),bm(t=>fm(...t.map(e=>e._stateChanges.pipe(mu(e))))),Tm(this._destroyed)).subscribe(t=>{let e=this._dragRef,a=t.element.nativeElement;t.disabled?e.disableHandle(a):e.enableHandle(a)})}static ɵfac=function(e){return new(e||n)};static ɵdir=mD({type:n,selectors:[[``,`cdkDrag`,``]],hostAttrs:[1,`cdk-drag`],hostVars:4,hostBindings:function(e,a){e&2&&eg(`cdk-drag-disabled`,a.disabled)(`cdk-drag-dragging`,a._dragRef.isDragging())},inputs:{data:[0,`cdkDragData`,`data`],lockAxis:[0,`cdkDragLockAxis`,`lockAxis`],rootElementSelector:[0,`cdkDragRootElement`,`rootElementSelector`],boundaryElement:[0,`cdkDragBoundary`,`boundaryElement`],dragStartDelay:[0,`cdkDragStartDelay`,`dragStartDelay`],freeDragPosition:[0,`cdkDragFreeDragPosition`,`freeDragPosition`],disabled:[2,`cdkDragDisabled`,`disabled`,Ij],constrainPosition:[0,`cdkDragConstrainPosition`,`constrainPosition`],previewClass:[0,`cdkDragPreviewClass`,`previewClass`],previewContainer:[0,`cdkDragPreviewContainer`,`previewContainer`],scale:[2,`cdkDragScale`,`scale`,Ej]},outputs:{started:`cdkDragStarted`,released:`cdkDragReleased`,ended:`cdkDragEnded`,entered:`cdkDragEntered`,exited:`cdkDragExited`,dropped:`cdkDragDropped`,moved:`cdkDragMoved`},exportAs:[`cdkDrag`],features:[db([{provide:br,useExisting:n}]),Ay]})}return n})();var Ui=new A(`CdkDropListGroup`);var Nr=(()=>{class n{_items=/* @__PURE__ */ new Set;disabled=!1;ngOnDestroy(){this._items.clear()}static ɵfac=function(e){return new(e||n)};static ɵdir=mD({type:n,selectors:[[``,`cdkDropListGroup`,``]],inputs:{disabled:[2,`cdkDropListGroupDisabled`,`disabled`,Ij]},exportAs:[`cdkDropListGroup`],features:[db([{provide:Ui,useExisting:n}])]})}return n})();var ai=(()=>{class n{element=E(Br$1);_changeDetectorRef=E(yj);_scrollDispatcher=E(Oe);_dir=E(Et,{optional:!0});_group=E(Ui,{optional:!0,skipSelf:!0});_latestSortedRefs;_destroyed=new J;_scrollableParentsResolved=!1;static _dropLists=[];_dropListRef;connectedTo=[];data;orientation=`vertical`;id=E(st$1).getId(`cdk-drop-list-`);lockAxis=null;get disabled(){return this._disabled||!!this._group&&this._group.disabled}set disabled(t){this._dropListRef.disabled=this._disabled=t}_disabled=!1;sortingDisabled=!1;enterPredicate=()=>!0;sortPredicate=()=>!0;autoScrollDisabled=!1;autoScrollStep;elementContainerSelector=null;hasAnchor=!1;dropped=new Qe;entered=new Qe;exited=new Qe;sorted=new Qe;_unsortedItems=/* @__PURE__ */ new Set;constructor(){let t=E(Dr,{optional:!0}),e=E(ee);this._dropListRef=yr(e,this.element),this._dropListRef.data=this,t&&this._assignDefaults(t),this._dropListRef.enterPredicate=(a,r)=>this.enterPredicate(a.data,r.data),this._dropListRef.sortPredicate=(a,r,o)=>this.sortPredicate(a,r.data,o.data),this._setupInputSyncSubscription(this._dropListRef),this._handleEvents(this._dropListRef),n._dropLists.push(this),this._group&&this._group._items.add(this)}addItem(t){this._unsortedItems.add(t),t._dragRef._withDropContainer(this._dropListRef),this._dropListRef.isDragging()&&this._syncItemsWithRef(this.getSortedItems().map(e=>e._dragRef))}removeItem(t){if(this._unsortedItems.delete(t),this._latestSortedRefs){let e=this._latestSortedRefs.indexOf(t._dragRef);e>-1&&(this._latestSortedRefs.splice(e,1),this._syncItemsWithRef(this._latestSortedRefs))}}getSortedItems(){return Array.from(this._unsortedItems).sort((t,e)=>t._dragRef.getVisibleElement().compareDocumentPosition(e._dragRef.getVisibleElement())&Node.DOCUMENT_POSITION_FOLLOWING?-1:1)}ngOnDestroy(){let t=n._dropLists.indexOf(this);t>-1&&n._dropLists.splice(t,1),this._group&&this._group._items.delete(this),this._latestSortedRefs=void 0,this._unsortedItems.clear(),this._dropListRef.dispose(),this._destroyed.next(),this._destroyed.complete()}_setupInputSyncSubscription(t){this._dir&&this._dir.change.pipe(mu(this._dir.value),Tm(this._destroyed)).subscribe(e=>t.withDirection(e)),t.beforeStarted.subscribe(()=>{let e=ce$1(this.connectedTo).map(a=>{if(typeof a==`string`)return n._dropLists.find(o=>o.id===a);return a});if(this._group&&this._group._items.forEach(a=>{e.indexOf(a)===-1&&e.push(a)}),!this._scrollableParentsResolved){let a=this._scrollDispatcher.getAncestorScrollContainers(this.element).map(r=>r.getElementRef().nativeElement);this._dropListRef.withScrollableParents(a),this._scrollableParentsResolved=!0}if(this.elementContainerSelector){let a=this.element.nativeElement.querySelector(this.elementContainerSelector);t.withElementContainer(a)}t.disabled=this.disabled,t.lockAxis=this.lockAxis,t.sortingDisabled=this.sortingDisabled,t.autoScrollDisabled=this.autoScrollDisabled,t.autoScrollStep=et(this.autoScrollStep,2),t.hasAnchor=this.hasAnchor,t.connectedTo(e.filter(a=>a&&a!==this).map(a=>a._dropListRef)).withOrientation(this.orientation)})}_handleEvents(t){t.beforeStarted.subscribe(()=>{this._syncItemsWithRef(this.getSortedItems().map(e=>e._dragRef)),this._changeDetectorRef.markForCheck()}),t.entered.subscribe(e=>{this.entered.emit({container:this,item:e.item.data,currentIndex:e.currentIndex})}),t.exited.subscribe(e=>{this.exited.emit({container:this,item:e.item.data}),this._changeDetectorRef.markForCheck()}),t.sorted.subscribe(e=>{this.sorted.emit({previousIndex:e.previousIndex,currentIndex:e.currentIndex,container:this,item:e.item.data})}),t.dropped.subscribe(e=>{this.dropped.emit({previousIndex:e.previousIndex,currentIndex:e.currentIndex,previousContainer:e.previousContainer.data,container:e.container.data,item:e.item.data,isPointerOverContainer:e.isPointerOverContainer,distance:e.distance,dropPoint:e.dropPoint,event:e.event}),this._changeDetectorRef.markForCheck()}),fm(t.receivingStarted,t.receivingStopped).subscribe(()=>this._changeDetectorRef.markForCheck())}_assignDefaults(t){let{lockAxis:e,draggingDisabled:a,sortingDisabled:r,listAutoScrollDisabled:o,listOrientation:s}=t;this.disabled=a??!1,this.sortingDisabled=r??!1,this.autoScrollDisabled=o??!1,this.orientation=s||`vertical`,this.lockAxis=e||null}_syncItemsWithRef(t){this._latestSortedRefs=t,this._dropListRef.withItems(t)}static ɵfac=function(e){return new(e||n)};static ɵdir=mD({type:n,selectors:[[``,`cdkDropList`,``],[`cdk-drop-list`]],hostAttrs:[1,`cdk-drop-list`],hostVars:7,hostBindings:function(e,a){e&2&&(jh(`id`,a.id),eg(`cdk-drop-list-disabled`,a.disabled)(`cdk-drop-list-dragging`,a._dropListRef.isDragging())(`cdk-drop-list-receiving`,a._dropListRef.isReceiving()))},inputs:{connectedTo:[0,`cdkDropListConnectedTo`,`connectedTo`],data:[0,`cdkDropListData`,`data`],orientation:[0,`cdkDropListOrientation`,`orientation`],id:`id`,lockAxis:[0,`cdkDropListLockAxis`,`lockAxis`],disabled:[2,`cdkDropListDisabled`,`disabled`,Ij],sortingDisabled:[2,`cdkDropListSortingDisabled`,`sortingDisabled`,Ij],enterPredicate:[0,`cdkDropListEnterPredicate`,`enterPredicate`],sortPredicate:[0,`cdkDropListSortPredicate`,`sortPredicate`],autoScrollDisabled:[2,`cdkDropListAutoScrollDisabled`,`autoScrollDisabled`,Ij],autoScrollStep:[0,`cdkDropListAutoScrollStep`,`autoScrollStep`],elementContainerSelector:[0,`cdkDropListElementContainer`,`elementContainerSelector`],hasAnchor:[2,`cdkDropListHasAnchor`,`hasAnchor`,Ij]},outputs:{dropped:`cdkDropListDropped`,entered:`cdkDropListEntered`,exited:`cdkDropListExited`,sorted:`cdkDropListSorted`},exportAs:[`cdkDropList`],features:[db([{provide:Ui,useValue:void 0},{provide:Tr,useExisting:n}])]})}return n})();var ri=(()=>{class n{static ɵfac=function(e){return new(e||n)};static ɵmod=pD({type:n});static ɵinj=ku({providers:[$o],imports:[Oi$2]})}return n})();var Er=(()=>{class n{get vertical(){return this._vertical}set vertical(t){this._vertical=Sb(t)}_vertical=!1;get inset(){return this._inset}set inset(t){this._inset=Sb(t)}_inset=!1;static ɵfac=function(e){return new(e||n)};static ɵcmp=dD({type:n,selectors:[[`mat-divider`]],hostAttrs:[`role`,`separator`,1,`mat-divider`],hostVars:7,hostBindings:function(e,a){e&2&&(jh(`aria-orientation`,a.vertical?`vertical`:`horizontal`),eg(`mat-divider-vertical`,a.vertical)(`mat-divider-horizontal`,!a.vertical)(`mat-divider-inset`,a.inset))},inputs:{vertical:`vertical`,inset:`inset`},decls:0,vars:0,template:function(e,a){},styles:[`.mat-divider {
  display: block;
  margin: 0;
  border-top-style: solid;
  border-top-color: var(--%NS%mat-divider-color, var(--%NS%mat-sys-outline-variant));
  border-top-width: var(--%NS%mat-divider-width, 1px);
}
.mat-divider.mat-divider-vertical {
  border-top: 0;
  border-right-style: solid;
  border-right-color: var(--%NS%mat-divider-color, var(--%NS%mat-sys-outline-variant));
  border-right-width: var(--%NS%mat-divider-width, 1px);
}
.mat-divider.mat-divider-inset {
  margin-left: 80px;
}
[dir=rtl] .mat-divider.mat-divider-inset {
  margin-left: auto;
  margin-right: 80px;
}
`],encapsulation:2})}return n})();var Ko=new A(`ListOption`);var $i=(()=>{class n{_elementRef=E(Br$1);static ɵfac=function(e){return new(e||n)};static ɵdir=mD({type:n,selectors:[[``,`matListItemTitle`,``]],hostAttrs:[1,`mat-mdc-list-item-title`,`mdc-list-item__primary-text`]})}return n})();var Yo=(()=>{class n{_elementRef=E(Br$1);static ɵfac=function(e){return new(e||n)};static ɵdir=mD({type:n,selectors:[[``,`matListItemLine`,``]],hostAttrs:[1,`mat-mdc-list-item-line`,`mdc-list-item__secondary-text`]})}return n})();var Qi=(()=>{class n{static ɵfac=function(e){return new(e||n)};static ɵdir=mD({type:n,selectors:[[``,`matListItemMeta`,``]],hostAttrs:[1,`mat-mdc-list-item-meta`,`mdc-list-item__end`]})}return n})();var Pr=(()=>{class n{_listOption=E(Ko,{optional:!0});_isAlignedAtStart(){return!this._listOption||this._listOption?._getTogglePosition()===`after`}static ɵfac=function(e){return new(e||n)};static ɵdir=mD({type:n,hostVars:4,hostBindings:function(e,a){e&2&&eg(`mdc-list-item__start`,a._isAlignedAtStart())(`mdc-list-item__end`,!a._isAlignedAtStart())}})}return n})();var Xo=(()=>{class n extends Pr{static ɵfac=(()=>{let t;return function(a){return(t||(t=Yy(n)))(a||n)}})();static ɵdir=mD({type:n,selectors:[[``,`matListItemAvatar`,``]],hostAttrs:[1,`mat-mdc-list-item-avatar`],features:[_h]})}return n})();var Ki=(()=>{class n extends Pr{static ɵfac=(()=>{let t;return function(a){return(t||(t=Yy(n)))(a||n)}})();static ɵdir=mD({type:n,selectors:[[``,`matListItemIcon`,``]],hostAttrs:[1,`mat-mdc-list-item-icon`],features:[_h]})}return n})();var Jo=new A(`MAT_LIST_CONFIG`);var Ce=(()=>{class n{_isNonInteractive=!0;get disableRipple(){return this._disableRipple}set disableRipple(t){this._disableRipple=Sb(t)}_disableRipple=!1;get disabled(){return this._disabled()}set disabled(t){this._disabled.set(Sb(t))}_disabled=ni$1(!1);_defaultOptions=E(Jo,{optional:!0});static ɵfac=function(e){return new(e||n)};static ɵdir=mD({type:n,hostVars:1,hostBindings:function(e,a){e&2&&jh(`aria-disabled`,a.disabled)},inputs:{disableRipple:`disableRipple`,disabled:`disabled`}})}return n})();var ts=(()=>{class n{_elementRef=E(Br$1);_ngZone=E(ge$1);_listBase=E(Ce,{optional:!0});_platform=E(I$1);_hostElement;_isButtonElement;_noopAnimations=xt();_avatars;_icons;set lines(t){this._explicitLines=et(t,null),this._updateItemLines(!1)}_explicitLines=null;get disableRipple(){return this.disabled||this._disableRipple||this._noopAnimations||!!this._listBase?.disableRipple}set disableRipple(t){this._disableRipple=Sb(t)}_disableRipple=!1;get disabled(){return this._disabled()||!!this._listBase?.disabled}set disabled(t){this._disabled.set(Sb(t))}_disabled=ni$1(!1);_subscriptions=new V;_rippleRenderer=null;_hasUnscopedTextContent=!1;rippleConfig;get rippleDisabled(){return this.disableRipple||!!this.rippleConfig.disabled}constructor(){E(K).load(Ya);let t=E(mo$2,{optional:!0});this.rippleConfig=t||{},this._hostElement=this._elementRef.nativeElement,this._isButtonElement=this._hostElement.nodeName.toLowerCase()===`button`,this._listBase&&!this._listBase._isNonInteractive&&this._initInteractiveListItem(),this._isButtonElement&&!this._hostElement.hasAttribute(`type`)&&this._hostElement.setAttribute(`type`,`button`)}ngAfterViewInit(){this._monitorProjectedLinesAndTitle(),this._updateItemLines(!0)}ngOnDestroy(){this._subscriptions.unsubscribe(),this._rippleRenderer!==null&&this._rippleRenderer._removeTriggerEvents()}_hasIconOrAvatar(){return!!(this._avatars.length||this._icons.length)}_initInteractiveListItem(){this._hostElement.classList.add(`mat-mdc-list-item-interactive`),this._rippleRenderer=new Xe(this,this._ngZone,this._hostElement,this._platform,E(ee)),this._rippleRenderer.setupTriggerEvents(this._hostElement)}_monitorProjectedLinesAndTitle(){this._ngZone.runOutsideAngular(()=>{this._subscriptions.add(fm(this._lines.changes,this._titles.changes).subscribe(()=>this._updateItemLines(!1)))})}_updateItemLines(t){if(!this._lines||!this._titles||!this._unscopedContent)return;t&&this._checkDomForUnscopedTextContent();let e=this._explicitLines??this._inferLinesFromContent(),a=this._unscopedContent.nativeElement;if(this._hostElement.classList.toggle(`mat-mdc-list-item-single-line`,e<=1),this._hostElement.classList.toggle(`mdc-list-item--with-one-line`,e<=1),this._hostElement.classList.toggle(`mdc-list-item--with-two-lines`,e===2),this._hostElement.classList.toggle(`mdc-list-item--with-three-lines`,e===3),this._hasUnscopedTextContent){let r=this._titles.length===0&&e===1;a.classList.toggle(`mdc-list-item__primary-text`,r),a.classList.toggle(`mdc-list-item__secondary-text`,!r)}else a.classList.remove(`mdc-list-item__primary-text`),a.classList.remove(`mdc-list-item__secondary-text`)}_inferLinesFromContent(){let t=this._titles.length+this._lines.length;return this._hasUnscopedTextContent&&(t+=1),t}_checkDomForUnscopedTextContent(){this._hasUnscopedTextContent=Array.from(this._unscopedContent.nativeElement.childNodes).filter(t=>t.nodeType!==t.COMMENT_NODE).some(t=>!!(t.textContent&&t.textContent.trim()))}static ɵfac=function(e){return new(e||n)};static ɵdir=mD({type:n,contentQueries:function(e,a,r){if(e&1&&zh(r,Xo,4)(r,Ki,4),e&2){let o;Aw(o=Rw())&&(a._avatars=o),Aw(o=Rw())&&(a._icons=o)}},hostVars:4,hostBindings:function(e,a){e&2&&(jh(`aria-disabled`,a.disabled)(`disabled`,a._isButtonElement&&a.disabled||null),eg(`mdc-list-item--disabled`,a.disabled))},inputs:{lines:`lines`,disableRipple:`disableRipple`,disabled:`disabled`}})}return n})();var Rr=(()=>{class n extends Ce{_isNonInteractive=!1;static ɵfac=(()=>{let t;return function(a){return(t||(t=Yy(n)))(a||n)}})();static ɵcmp=(function(){return dD({type:n,selectors:[[`mat-action-list`]],hostAttrs:[`role`,`group`,1,`mat-mdc-action-list`,`mat-mdc-list-base`,`mdc-list`],exportAs:[`matActionList`],features:[db([{provide:Ce,useExisting:n}]),_h],ngContentSelectors:[`*`],decls:1,vars:0,template:function(a,r){a&1&&(Nw(),Sw(0))},styles:[`.mdc-list {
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
`],encapsulation:2})})()}return n})();var Bt=(()=>{class n extends ts{_lines;_titles;_meta;_unscopedContent;_itemText;get activated(){return this._activated}set activated(t){this._activated=Sb(t)}_activated=!1;_getAriaCurrent(){return this._hostElement.nodeName===`A`&&this._activated?`page`:null}_hasBothLeadingAndTrailing(){return this._meta.length!==0&&(this._avatars.length!==0||this._icons.length!==0)}static ɵfac=(()=>{let t;return function(a){return(t||(t=Yy(n)))(a||n)}})();static ɵcmp=(function(){let t=[`unscopedContent`],e=[`text`],a=[[[``,`matListItemAvatar`,``],[``,`matListItemIcon`,``]],[[``,`matListItemTitle`,``]],[[``,`matListItemLine`,``]],`*`,[[``,`matListItemMeta`,``]],[[`mat-divider`]]];return dD({type:n,selectors:[[`mat-list-item`],[`a`,`mat-list-item`,``],[`button`,`mat-list-item`,``]],contentQueries:function(s,c,h){if(s&1&&zh(h,Yo,5)(h,$i,5)(h,Qi,5),s&2){let u;Aw(u=Rw())&&(c._lines=u),Aw(u=Rw())&&(c._titles=u),Aw(u=Rw())&&(c._meta=u)}},viewQuery:function(s,c){if(s&1&&Qh(t,5)(e,5),s&2){let h;Aw(h=Rw())&&(c._unscopedContent=h.first),Aw(h=Rw())&&(c._itemText=h.first)}},hostAttrs:[1,`mat-mdc-list-item`,`mdc-list-item`],hostVars:13,hostBindings:function(s,c){s&2&&(jh(`aria-current`,c._getAriaCurrent()),eg(`mdc-list-item--activated`,c.activated)(`mdc-list-item--with-leading-avatar`,c._avatars.length!==0)(`mdc-list-item--with-leading-icon`,c._icons.length!==0)(`mdc-list-item--with-trailing-meta`,c._meta.length!==0)(`mat-mdc-list-item-both-leading-and-trailing`,c._hasBothLeadingAndTrailing())(`_mat-animation-noopable`,c._noopAnimations))},inputs:{activated:`activated`},exportAs:[`matListItem`],features:[_h],ngContentSelectors:[`[matListItemAvatar],[matListItemIcon]`,`[matListItemTitle]`,`[matListItemLine]`,`*`,`[matListItemMeta]`,`mat-divider`],decls:10,vars:0,consts:[[`unscopedContent`,``],[1,`mdc-list-item__content`],[1,`mat-mdc-list-item-unscoped-content`,3,`cdkObserveContent`],[1,`mat-focus-indicator`]],template:function(s,c){s&1&&(Nw(a),Sw(0),Oi$3(1,`span`,1),Sw(2,1),Sw(3,2),Oi$3(4,`span`,2,0),qh(`cdkObserveContent`,function(){return c._updateItemLines(!0)}),Sw(6,3),yl$1()(),Sw(7,4),Sw(8,5),Hh(9,`div`,3))},dependencies:[tf],encapsulation:2})})()}return n})();var oi=(()=>{class n extends Ce{_isNonInteractive=!1;static ɵfac=(()=>{let t;return function(a){return(t||(t=Yy(n)))(a||n)}})();static ɵcmp=(function(){return dD({type:n,selectors:[[`mat-nav-list`]],hostAttrs:[`role`,`navigation`,1,`mat-mdc-nav-list`,`mat-mdc-list-base`,`mdc-list`],exportAs:[`matNavList`],features:[db([{provide:Ce,useExisting:n}]),_h],ngContentSelectors:[`*`],decls:1,vars:0,template:function(a,r){a&1&&(Nw(),Sw(0))},styles:[`.mdc-list {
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
`],encapsulation:2})})()}return n})();var is=new A(`MAT_DRAWER_DEFAULT_AUTOSIZE`,{providedIn:`root`,factory:()=>!1});var Or=new A(`MAT_DRAWER_CONTAINER`);var De=(()=>{class n extends Te{_platform=E(I$1);_changeDetectorRef=E(yj);_element=E(Br$1);_ngZone=E(ge$1);_isInert=!1;_container=E(Xi);ngAfterContentInit(){this._container._contentMarginChanges.subscribe(()=>this._changeDetectorRef.markForCheck())}_drawerToggled(t){t.opened?this._ngZone.runOutsideAngular(()=>{t._animationEnd.pipe(mm(50),gn(1)).subscribe(()=>this._updateInert())}):this._updateInert()}_drawerModeChanged(){this._updateInert()}_updateInert(){let t=this._container._isShowingBackdrop();if(t!==this._isInert){let e=this._element.nativeElement;this._isInert=t,t?e.setAttribute(`inert`,`true`):e.removeAttribute(`inert`)}}_shouldBeHidden(){if(this._platform.isBrowser)return!1;let{start:t,end:e}=this._container;return t!=null&&t.mode!==`over`&&t.opened||e!=null&&e.mode!==`over`&&e.opened}static ɵfac=(()=>{let t;return function(a){return(t||(t=Yy(n)))(a||n)}})();static ɵcmp=(function(){return dD({type:n,selectors:[[`mat-drawer-content`]],hostAttrs:[1,`mat-drawer-content`],hostVars:6,hostBindings:function(a,r){a&2&&(Xh(`margin-left`,r._container._contentMargins.left,`px`)(`margin-right`,r._container._contentMargins.right,`px`),eg(`mat-drawer-content-hidden`,r._shouldBeHidden()))},features:[db([{provide:Te,useExisting:n}]),_h],ngContentSelectors:[`*`],decls:1,vars:0,template:function(a,r){a&1&&(Nw(),Sw(0))},encapsulation:2})})()}return n})();var Yi=(()=>{class n{_elementRef=E(Br$1);_focusTrapFactory=E(qn);_focusMonitor=E(ge);_platform=E(I$1);_ngZone=E(ge$1);_renderer=E(sc);_interactivityChecker=E(Kn);_doc=E(Cr$1);_isAnimating=!1;_container=E(Or,{optional:!0});_focusTrap=null;_elementFocusedBeforeDrawerWasOpened=null;_eventCleanups;_isAttached=!1;_anchor=null;get position(){return this._position}set position(t){t=t===`end`?`end`:`start`,t!==this._position&&(this._isAttached&&this._updatePositionInParent(t),this._position=t,this.onPositionChanged.emit())}_position=`start`;get mode(){return this._mode}set mode(t){this._mode=t,this._updateFocusTrapState(),this._modeChanged.next(),this._getContent()?._drawerModeChanged()}_mode=`over`;get disableClose(){return this._disableClose}set disableClose(t){this._disableClose=Sb(t)}_disableClose=!1;get autoFocus(){return this._autoFocus??(this.mode===`side`?`dialog`:`first-tabbable`)}set autoFocus(t){(t===`true`||t===`false`||t==null)&&(t=Sb(t)),this._autoFocus=t}_autoFocus;get opened(){return this._opened()}set opened(t){this.toggle(Sb(t))}_opened=ni$1(!1);_openedVia=null;_animationStarted=new J;_animationEnd=new J;openedChange=new Qe(!0);_openedStream=this.openedChange.pipe(hn(t=>t),Se$1(()=>{}));openedStart=this._animationStarted.pipe(hn(()=>this.opened),us(void 0));_closedStream=this.openedChange.pipe(hn(t=>!t),Se$1(()=>{}));closedStart=this._animationStarted.pipe(hn(()=>!this.opened),us(void 0));_destroyed=new J;onPositionChanged=new Qe;_content;_modeChanged=new J;_injector=E(ee);_changeDetectorRef=E(yj);constructor(){this.openedChange.pipe(Tm(this._destroyed)).subscribe(t=>{t?(this._elementFocusedBeforeDrawerWasOpened=this._doc.activeElement,this._takeFocus()):this._isFocusWithinDrawer()&&this._restoreFocus(this._openedVia||`program`)}),this._eventCleanups=this._ngZone.runOutsideAngular(()=>{let t=this._renderer,e=this._elementRef.nativeElement;return[t.listen(e,`keydown`,a=>{a.keyCode===27&&!this.disableClose&&!Tt(a)&&this._ngZone.run(()=>{this.close(),a.stopPropagation(),a.preventDefault()})}),t.listen(e,`transitionend`,this._handleTransitionEvent),t.listen(e,`transitioncancel`,this._handleTransitionEvent)]}),this._animationEnd.subscribe(()=>{this.openedChange.emit(this.opened)})}_focusByCssSelector(t,e){let a=this._elementRef.nativeElement.querySelector(t);a&&(this._interactivityChecker.isFocusable(a)||(a.tabIndex=-1,this._ngZone.runOutsideAngular(()=>{let r=()=>{o(),s(),a.removeAttribute(`tabindex`)},o=this._renderer.listen(a,`blur`,r),s=this._renderer.listen(a,`mousedown`,r)})),a.focus(e))}_takeFocus(){if(!this._focusTrap)return;let t=this._elementRef.nativeElement;switch(this.autoFocus){case!1:case`dialog`:return;case!0:case`first-tabbable`:dI(()=>{let e=this._isAnimating?{preventScroll:!0}:void 0;!this._focusTrap.focusInitialElement(e)&&typeof t.focus==`function`&&t.focus(e)},{injector:this._injector});break;case`first-heading`:this._focusByCssSelector(`h1, h2, h3, h4, h5, h6, [role="heading"]`);break;default:this._focusByCssSelector(this.autoFocus)}}_restoreFocus(t){this.autoFocus!==`dialog`&&(this._elementFocusedBeforeDrawerWasOpened?this._focusMonitor.focusVia(this._elementFocusedBeforeDrawerWasOpened,t):this._elementRef.nativeElement.blur(),this._elementFocusedBeforeDrawerWasOpened=null)}_isFocusWithinDrawer(){let t=this._doc.activeElement;return!!t&&this._elementRef.nativeElement.contains(t)}ngAfterViewInit(){this._isAttached=!0,this._position===`end`&&this._updatePositionInParent(`end`),this._platform.isBrowser&&(this._focusTrap=this._focusTrapFactory.create(this._elementRef.nativeElement),this._updateFocusTrapState())}ngOnDestroy(){this._eventCleanups.forEach(t=>t()),this._focusTrap?.destroy(),this._anchor?.remove(),this._anchor=null,this._animationStarted.complete(),this._animationEnd.complete(),this._modeChanged.complete(),this._destroyed.next(),this._destroyed.complete()}open(t){return this.toggle(!0,t)}close(){return this.toggle(!1)}_closeViaBackdropClick(){return this._setOpen(!1,!0,`mouse`)}toggle(t=!this.opened,e){t&&e&&(this._openedVia=e);let a=this._setOpen(t,!t&&this._isFocusWithinDrawer(),this._openedVia||`program`);return t||(this._openedVia=null),a}_setOpen(t,e,a){return t===this.opened?Promise.resolve(t?`open`:`close`):(this._opened.set(t),this._getContent()?._drawerToggled(this),this._container?._transitionsEnabled?this._isAnimating?(this._setIsAnimating(!1),this._simulateAnimation()):(this._setIsAnimating(!0),setTimeout(()=>this._animationStarted.next())):this._simulateAnimation(),this._elementRef.nativeElement.classList.toggle(`mat-drawer-opened`,t),!t&&e&&this._restoreFocus(a),this._changeDetectorRef.markForCheck(),this._updateFocusTrapState(),new Promise(r=>{this.openedChange.pipe(gn(1)).subscribe(o=>r(o?`open`:`close`))}))}_getContent(){return this._container?._content||this._container?._userContent}_setIsAnimating(t){t!==this._isAnimating&&(this._isAnimating=t,this._elementRef.nativeElement.classList.toggle(`mat-drawer-animating`,t))}_simulateAnimation(){setTimeout(()=>{this._animationStarted.next(),this._animationEnd.next()})}_getWidth(){return this._elementRef.nativeElement.offsetWidth||0}_updateFocusTrapState(){this._focusTrap&&(this._focusTrap.enabled=this.opened&&!!this._container?._isShowingBackdrop())}_updatePositionInParent(t){if(!this._platform.isBrowser)return;let e=this._elementRef.nativeElement,a=e.parentNode;t===`end`?(this._anchor||(this._anchor=this._doc.createComment(`mat-drawer-anchor`),a.insertBefore(this._anchor,e)),a.appendChild(e)):this._anchor&&this._anchor.parentNode.insertBefore(e,this._anchor)}_handleTransitionEvent=t=>{let e=this._elementRef.nativeElement;t.target===e&&this._ngZone.run(()=>{t.type===`transitionend`&&this._setIsAnimating(!1),this._animationEnd.next(t)})};static ɵfac=function(e){return new(e||n)};static ɵcmp=(function(){let t=[`content`];return dD({type:n,selectors:[[`mat-drawer`]],viewQuery:function(r,o){if(r&1&&Qh(t,5),r&2){let s;Aw(s=Rw())&&(o._content=s.first)}},hostAttrs:[1,`mat-drawer`],hostVars:12,hostBindings:function(r,o){r&2&&(jh(`align`,null)(`tabIndex`,o.mode!==`side`?`-1`:null),Xh(`visibility`,!o._container&&!o.opened?`hidden`:null),eg(`mat-drawer-end`,o.position===`end`)(`mat-drawer-over`,o.mode===`over`)(`mat-drawer-push`,o.mode===`push`)(`mat-drawer-side`,o.mode===`side`))},inputs:{position:`position`,mode:`mode`,disableClose:`disableClose`,autoFocus:`autoFocus`,opened:`opened`},outputs:{openedChange:`openedChange`,_openedStream:`opened`,openedStart:`openedStart`,_closedStream:`closed`,closedStart:`closedStart`,onPositionChanged:`positionChanged`},exportAs:[`matDrawer`],ngContentSelectors:[`*`],decls:3,vars:0,consts:[[`content`,``],[`cdkScrollable`,``,1,`mat-drawer-inner-container`]],template:function(r,o){r&1&&(Nw(),Oi$3(0,`div`,1,0),Sw(2),yl$1())},dependencies:[Te],encapsulation:2})})()}return n})();var Xi=(()=>{class n{_dir=E(Et,{optional:!0});_element=E(Br$1);_ngZone=E(ge$1);_changeDetectorRef=E(yj);_animationDisabled=xt();_transitionsEnabled=!1;_allDrawers;_drawers=new Di;_content;_userContent;get start(){return this._start}get end(){return this._end}get autosize(){return this._autosize}set autosize(t){this._autosize=Sb(t)}_autosize=E(is);get hasBackdrop(){return this._drawerHasBackdrop(this._start)||this._drawerHasBackdrop(this._end)}set hasBackdrop(t){this._backdropOverride=t==null?null:Sb(t)}_backdropOverride=null;backdropClick=new Qe;_start=null;_end=null;_left=null;_right=null;_destroyed=new J;_doCheckSubject=new J;_contentMargins={left:null,right:null};_contentMarginChanges=new J;get scrollable(){return this._userContent||this._content}_injector=E(ee);constructor(){let t=E(I$1),e=E(Gt);this._dir?.change.pipe(Tm(this._destroyed)).subscribe(()=>{this._validateDrawers(),this.updateContentMargins()}),e.change().pipe(Tm(this._destroyed)).subscribe(()=>this.updateContentMargins()),!this._animationDisabled&&t.isBrowser&&this._ngZone.runOutsideAngular(()=>{setTimeout(()=>{this._element.nativeElement.classList.add(`mat-drawer-transition`),this._transitionsEnabled=!0},200)})}ngAfterContentInit(){this._allDrawers.changes.pipe(mu(this._allDrawers),Tm(this._destroyed)).subscribe(t=>{this._drawers.reset(t.filter(e=>!e._container||e._container===this)),this._drawers.notifyOnChanges()}),this._drawers.changes.pipe(mu(null)).subscribe(()=>{this._validateDrawers(),this._drawers.forEach(t=>{this._watchDrawerToggle(t),this._watchDrawerPosition(t),this._watchDrawerMode(t)}),(!this._drawers.length||this._isDrawerOpen(this._start)||this._isDrawerOpen(this._end))&&this.updateContentMargins(),this._changeDetectorRef.markForCheck()}),this._ngZone.runOutsideAngular(()=>{this._doCheckSubject.pipe(Ul$1(10),Tm(this._destroyed)).subscribe(()=>this.updateContentMargins())})}ngOnDestroy(){this._contentMarginChanges.complete(),this._doCheckSubject.complete(),this._drawers.destroy(),this._destroyed.next(),this._destroyed.complete()}open(){this._drawers.forEach(t=>t.open())}close(){this._drawers.forEach(t=>t.close())}updateContentMargins(){let t=0,e=0;if(this._left&&this._left.opened){if(this._left.mode==`side`)t+=this._left._getWidth();else if(this._left.mode==`push`){let a=this._left._getWidth();t+=a,e-=a}}if(this._right&&this._right.opened){if(this._right.mode==`side`)e+=this._right._getWidth();else if(this._right.mode==`push`){let a=this._right._getWidth();e+=a,t-=a}}t=t||null,e=e||null,(t!==this._contentMargins.left||e!==this._contentMargins.right)&&(this._contentMargins={left:t,right:e},this._ngZone.run(()=>this._contentMarginChanges.next(this._contentMargins)))}ngDoCheck(){this._autosize&&this._isPushed()&&this._ngZone.runOutsideAngular(()=>this._doCheckSubject.next())}_watchDrawerToggle(t){t._animationStarted.pipe(Tm(this._drawers.changes)).subscribe(()=>{this.updateContentMargins(),this._changeDetectorRef.markForCheck()}),t.mode!==`side`&&t.openedChange.pipe(Tm(this._drawers.changes)).subscribe(()=>this._setContainerClass(t.opened))}_watchDrawerPosition(t){t.onPositionChanged.pipe(Tm(this._drawers.changes)).subscribe(()=>{dI({read:()=>this._validateDrawers()},{injector:this._injector})})}_watchDrawerMode(t){t._modeChanged.pipe(Tm(fm(this._drawers.changes,this._destroyed))).subscribe(()=>{this.updateContentMargins(),this._changeDetectorRef.markForCheck()})}_setContainerClass(t){let e=this._element.nativeElement.classList,a=`mat-drawer-container-has-open`;t?e.add(a):e.remove(a)}_validateDrawers(){this._start=this._end=null,this._drawers.forEach(t=>{t.position==`end`?(this._end,this._end=t):(this._start,this._start=t)}),this._right=this._left=null,this._dir&&this._dir.value===`rtl`?(this._left=this._end,this._right=this._start):(this._left=this._start,this._right=this._end)}_isPushed(){return this._isDrawerOpen(this._start)&&this._start.mode!=`over`||this._isDrawerOpen(this._end)&&this._end.mode!=`over`}_onBackdropClicked(){this.backdropClick.emit(),this._closeModalDrawersViaBackdrop()}_closeModalDrawersViaBackdrop(){[this._start,this._end].filter(t=>t&&!t.disableClose&&this._drawerHasBackdrop(t)).forEach(t=>t._closeViaBackdropClick())}_isShowingBackdrop(){return this._isDrawerOpen(this._start)&&this._drawerHasBackdrop(this._start)||this._isDrawerOpen(this._end)&&this._drawerHasBackdrop(this._end)}_isDrawerOpen(t){return t!=null&&t.opened}_drawerHasBackdrop(t){return this._backdropOverride==null?!!t&&t.mode!==`side`:this._backdropOverride}static ɵfac=function(e){return new(e||n)};static ɵcmp=(function(){let t=[[[`mat-drawer`],[`mat-sidenav`]],[[`mat-drawer-content`],[`mat-sidenav-content`]],`*`],e=[`mat-drawer, mat-sidenav`,`mat-drawer-content, mat-sidenav-content`,`*`];function a(o,s){if(o&1){let c=Tw();Oi$3(0,`div`,1),qh(`click`,function(){nd(c);let u=_w();return rd(u._onBackdropClicked())}),yl$1()}if(o&2){let c=_w();eg(`mat-drawer-shown`,c._isShowingBackdrop())}}function r(o,s){o&1&&(Oi$3(0,`mat-drawer-content`),Sw(1,2),yl$1())}return dD({type:n,selectors:[[`mat-drawer-container`]],contentQueries:function(s,c,h){if(s&1&&zh(h,De,5)(h,Yi,5),s&2){let u;Aw(u=Rw())&&(c._content=u.first),Aw(u=Rw())&&(c._allDrawers=u)}},viewQuery:function(s,c){if(s&1&&Qh(De,5),s&2){let h;Aw(h=Rw())&&(c._userContent=h.first)}},hostAttrs:[1,`mat-drawer-container`],hostVars:2,hostBindings:function(s,c){s&2&&eg(`mat-drawer-container-explicit-backdrop`,c._backdropOverride)},inputs:{autosize:`autosize`,hasBackdrop:`hasBackdrop`},outputs:{backdropClick:`backdropClick`},exportAs:[`matDrawerContainer`],features:[db([{provide:Or,useExisting:n}])],ngContentSelectors:e,decls:4,vars:2,consts:[[1,`mat-drawer-backdrop`,3,`mat-drawer-shown`],[1,`mat-drawer-backdrop`,3,`click`]],template:function(s,c){s&1&&(Nw(t),fw(0,a,1,2,`div`,0),Sw(1),Sw(2,1),fw(3,r,2,0,`mat-drawer-content`)),s&2&&(hw(c.hasBackdrop?0:-1),xI(3),hw(c._content?-1:3))},dependencies:[De],styles:[`.mat-drawer-container {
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
`],encapsulation:2})})()}return n})();var ns=4e4;var Lr=(()=>{class n{store=E(Wl$1);fileSync=E(Kt);async import(t){let e=t.target;if(!(e instanceof HTMLInputElement))return;let a=e?.files?.[0];if(!a)return;e.value=``;let r=this.fileSync.engine();if(r?.fileName()&&!await r.confirmImport())return;let o=new FileReader;o.addEventListener(`load`,()=>{typeof o.result==`string`&&this.store.loadTasks(bo$1(JSON.parse(o.result)))},{once:!0}),o.readAsText(a)}export(){let t=JSON.stringify(wo$2(this.store.tasks()),null,`  `),e=URL.createObjectURL(new Blob([t],{type:`application/json;charset=utf-8;`})),a=document.createElement(`a`);a.href=e,a.download=`timer-data.json`,a.click(),setTimeout(()=>URL.revokeObjectURL(e),ns)}static ɵfac=function(e){return new(e||n)};static ɵprov=Hr$1({token:n,factory:n.ɵfac})}return n})();function rs(n,i){if(n&1&&(Oi$3(0,`small`),nb(1),yl$1()),n&2){let t=_w(2);xI(),wl(`Last saved `,t.formatDateTime(i))}}function os(n,i){if(n&1){let t=Tw();Oi$3(0,`button`,10),qh(`click`,function(){nd(t),_w(2);let a=ab(0);return rd(a.resolveConflict())}),nb(1,` Choose which tasks to keep… `),yl$1()}}function ss(n,i){if(n&1){let t=Tw();Oi$3(0,`button`,11),qh(`click`,function(){nd(t),_w(2);let a=ab(0);return rd(a.reconnect())}),nb(1,`Reconnect`),yl$1()}}function ls(n,i){if(n&1){let t=Tw();Oi$3(0,`div`,6)(1,`span`),nb(2),yl$1(),fw(3,rs,2,1,`small`),yl$1(),fw(4,os,2,0,`button`,7)(5,ss,2,0,`button`,8),Oi$3(6,`button`,9),qh(`click`,function(){nd(t),_w();let a=ab(0);return rd(a.unlink())}),nb(7,`Stop syncing`),yl$1()}if(n&2){let t;_w();let e=ab(0);qw(e.status()),xI(2),ag(``,e.status()===`synced`?`Synced`:`Not syncing`,` to `,i),xI(),hw((t=e.savedAt())?3:-1,t),xI(),hw(e.status()===`conflict`?4:e.status()!==`synced`?5:-1)}}function cs(n,i){if(n&1){let t=Tw();Oi$3(0,`button`,13),qh(`click`,function(){nd(t);let a=_w(2);return rd(a.fileSync.setUp())}),nb(1,`Sync to a file…`),yl$1()}}function ms(n,i){if(n&1&&(Oi$3(0,`div`,6)(1,`span`),nb(2,`Saved in this browser`),yl$1(),Oi$3(3,`small`),nb(4,`Only on this PC`),yl$1()(),fw(5,cs,2,0,`button`,12)),n&2){let t=_w();xI(5),hw(t.fileSync.supported?5:-1)}}var Ar=(()=>{class n{importExport=E(Lr);fileSync=E(Kt);formatDateTime=S;static ɵfac=function(e){return new(e||n)};static ɵcmp=dD({type:n,selectors:[[`button-import-export`]],decls:13,vars:5,consts:[[`importExportMenu`,`matMenu`],[`mat-list-item`,``,`matTooltip`,`Import/Export`,`data-e2e`,`navigation__button-import-export`,3,`matMenuTriggerFor`],[`svgIcon`,`swap_vert`],[`mat-menu-item`,``,1,`import-label`],[`type`,`file`,`data-e2e`,`navigation__input-import`,3,`change`],[`mat-menu-item`,``,`data-e2e`,`navigation__button-export`,3,`click`],[`data-e2e`,`file-sync__status`,1,`status`],[`mat-menu-item`,``,`data-e2e`,`file-sync__button-resolve`],[`mat-menu-item`,``,`data-e2e`,`file-sync__button-reconnect`],[`mat-menu-item`,``,`data-e2e`,`file-sync__button-stop`,3,`click`],[`mat-menu-item`,``,`data-e2e`,`file-sync__button-resolve`,3,`click`],[`mat-menu-item`,``,`data-e2e`,`file-sync__button-reconnect`,3,`click`],[`mat-menu-item`,``,`data-e2e`,`file-sync__button-set-up`],[`mat-menu-item`,``,`data-e2e`,`file-sync__button-set-up`,3,`click`]],template:function(e,a){if(e&1&&(ug(0),Oi$3(1,`button`,1),Hh(2,`mat-icon`,2),yl$1(),Oi$3(3,`mat-menu`,null,0),fw(5,ls,8,6)(6,ms,6,1),Hh(7,`mat-divider`),Oi$3(8,`label`,3)(9,`input`,4),qh(`change`,function(o){return a.importExport.import(o)}),yl$1(),nb(10,` Import `),yl$1(),Oi$3(11,`button`,5),qh(`click`,function(){return a.importExport.export()}),nb(12,`Export`),yl$1()()),e&2){let r,o=kw(4),s=sb(a.fileSync.engine());xI(),eg(`needs-attention`,s&&s.status()!==`synced`),Vh(`matMenuTriggerFor`,o),xI(4),hw((r=s&&s.fileName())?5:6,r)}},dependencies:[Xt,ue,Bt,tn$1,ie,fe,en$1,Er],styles:[`[_nghost-%COMP%]{display:block}.needs-attention[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%]{color:var(--%NS%status-level-red)}.status[_ngcontent-%COMP%]{display:grid;grid-template-columns:auto 1fr;align-items:center;column-gap:8px;padding:8px 12px;font-size:14px;font-weight:500;line-height:20px;color:var(--%NS%mat-menu-item-label-text-color)}.status[_ngcontent-%COMP%]:before{content:"";width:8px;height:8px;border-radius:50%;background:var(--%NS%status-level-neutral)}.status.synced[_ngcontent-%COMP%]:before{background:var(--%NS%status-level-green)}.status[_ngcontent-%COMP%]:is(.blocked,.conflict,.failed):before{background:var(--%NS%status-level-red)}.status[_ngcontent-%COMP%]   small[_ngcontent-%COMP%]{grid-column:2;font-size:12px;font-weight:400;line-height:16px;opacity:.65}.import-label[_ngcontent-%COMP%]{position:relative;cursor:pointer}.import-label[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]{width:100%;height:100%;position:absolute;opacity:0;z-index:-1}
/*# sourceMappingURL=button-import-export-ZUX4YAU3.css.map */`]})}return n})();var ds=(n,i)=>i.label;function hs(n,i){if(n&1&&(Oi$3(0,`span`,6),nb(1),yl$1()),n&2){let t=_w().$implicit;xI(),wl(`· `,t.hint)}}function ps(n,i){n&1&&Hh(0,`mat-pseudo-checkbox`,7)}function gs(n,i){if(n&1){let t=Tw();Oi$3(0,`button`,4),qh(`click`,function(){let a=nd(t).$implicit,r=_w();return rd(r.store.setTheme(a.theme))}),Hh(1,`mat-icon`,2),Oi$3(2,`span`,5)(3,`span`),nb(4),fw(5,hs,2,1,`span`,6),yl$1(),fw(6,ps,1,0,`mat-pseudo-checkbox`,7),yl$1()()}if(n&2){let t=i.$implicit;eg(`theme-option-selected`,t.selected),jh(`aria-current`,t.selected?`true`:null),xI(),Vh(`svgIcon`,t.icon),xI(3),wl(` `,t.label,` `),xI(),hw(t.hint?5:-1),xI(),hw(t.selected?6:-1)}}var zr=(()=>{class n{store=E(Wl$1);options=[{theme:{mode:`manual`,variant:`light`},label:`Light`,icon:`light_mode`},{theme:{mode:`manual`,variant:`dark`},label:`Dark`,icon:`dark_mode`},{theme:{mode:`auto`,variant:`light`},label:`System`,icon:`brightness_medium`}];currentOption=sn$1(()=>{let t=this.store.theme();return this.options.find(e=>t?.mode===`manual`?lr$1(e.theme,t):e.theme.mode===`auto`)});systemVariant=sn$1(()=>this.store.theme()?.variant===`dark`?`dark`:`light`);menuOptions=sn$1(()=>{let t=this.currentOption();return this.options.map(e=>m$1(l({},e),{selected:e===t,hint:e.theme.mode===`auto`?`${this.systemVariant()} now`:void 0}))});currentThemeTooltip=sn$1(()=>{let t=this.currentOption();return t?t.theme.mode===`auto`?`Theme: ${t.label} (${this.systemVariant()} now)`:`Theme: ${t.label}`:`Theme`});static ɵfac=function(e){return new(e||n)};static ɵcmp=dD({type:n,selectors:[[`button-theme-switcher`]],decls:6,vars:3,consts:[[`themeMenu`,`matMenu`],[`mat-list-item`,``,`data-e2e`,`navigation__button-theme`,`matTooltipPosition`,`right`,3,`matTooltip`,`matMenuTriggerFor`],[3,`svgIcon`],[`mat-menu-item`,``,`data-e2e`,`theme-button`,1,`theme-option`,3,`theme-option-selected`],[`mat-menu-item`,``,`data-e2e`,`theme-button`,1,`theme-option`,3,`click`],[1,`theme-option-row`],[`data-e2e`,`theme-button-hint`,1,`theme-option-hint`],[`appearance`,`minimal`,`state`,`checked`,`aria-hidden`,`true`,`data-e2e`,`theme-button-check`]],template:function(e,a){if(e&1&&(Oi$3(0,`button`,1),Hh(1,`mat-icon`,2),yl$1(),Oi$3(2,`mat-menu`,null,0),yw(4,gs,7,7,`button`,3,ds),yl$1()),e&2){let r=kw(3);Vh(`matTooltip`,a.currentThemeTooltip())(`matMenuTriggerFor`,r),xI(),Vh(`svgIcon`,a.currentOption()?.icon??``),xI(3),vw(a.menuOptions())}},dependencies:[Xt,ue,Bt,tn$1,ie,fe,en$1,ut],styles:[`[_nghost-%COMP%]{position:relative;overflow:hidden;width:100%;height:48px;display:block}.theme-option-row[_ngcontent-%COMP%]{display:flex;align-items:center;justify-content:space-between;gap:16px}.theme-option-hint[_ngcontent-%COMP%]{opacity:.6}.theme-option-selected[_ngcontent-%COMP%]:not(:hover,:focus){background-color:var(--%NS%mat-option-selected-state-layer-color, #abf853);color:var(--%NS%mat-option-selected-state-label-text-color, #2e4f00);--%NS%mat-pseudo-checkbox-minimal-selected-checkmark-color: var( --%NS%mat-option-selected-state-label-text-color, #2e4f00 )}
/*# sourceMappingURL=button-theme-switcher-2655KYPD.css.map */`]})}return n})();var Vt=(()=>{class n{transform(t){let e=ll$1(t),a=typeof t==`string`?t:null,r=e?.state??a;if(e&&mn(e))return`pause_circle`;if(!r)return`timer-logo`;switch(r){case _.active:return`play_circle`;case _.finished:return`check_circle`;case _.dropped:return`delete`;default:return ur$1(r)}}static ɵfac=function(e){return new(e||n)};static ɵpipe=yD({name:`taskStateIcon`,type:n,pure:!0})}return n})();var Fr=(()=>{class n{document=E(Cr$1);setIcon(t){this.document.querySelector(`link[rel="icon"]`)?.setAttribute(`href`,t)}static ɵfac=function(e){return new(e||n)};static ɵprov=Hr$1({token:n,factory:n.ɵfac})}return n})();var Br=(()=>{class n{router=E(q$1);favicon=E(Fr);store=E(Wl$1);routedDialogs=E(Mo$1);taskState=_;constructor(){Nr$1([{hotkey:`?`,callback:()=>this.routedDialogs.navigate([`help`,`hotkeys`]),options:{meta:{name:`Show / hide this help menu`,group:`General`}}},{hotkey:Ui$1,callback:()=>this.router.navigate([`all`],{queryParamsHandling:`merge`}),options:{meta:{name:`Go to all tasks`,group:`Navigation`}}},{hotkey:Bi$1,callback:()=>this.router.navigate([_.active],{queryParamsHandling:`merge`}),options:{meta:{name:`Go to active tasks`,group:`Navigation`}}},{hotkey:zi$1,callback:()=>this.router.navigate([_.finished],{queryParamsHandling:`merge`}),options:{meta:{name:`Go to finished tasks`,group:`Navigation`}}}]),ba(()=>{this.store.isAnyTaskActive()?this.favicon.setIcon(`assets/favicon-active.svg`):this.favicon.setIcon(`assets/favicon.svg`)})}openHelp(){this.routedDialogs.navigate([`help`])}static ɵfac=function(e){return new(e||n)};static ɵcmp=dD({type:n,selectors:[[`app-root`]],decls:26,vars:17,consts:[[`rlaActive`,`routerLinkActive`],[`rlaFinished`,`routerLinkActive`],[`rlaDropped`,`routerLinkActive`],[`mode`,`side`,3,`opened`,`disableClose`],[1,`drawer-container`,`list-centered-icons`],[`mat-list-item`,``,`routerLink`,`all`,`queryParamsHandling`,`merge`,`routerLinkActive`,`nav-link-active`,`data-e2e`,`navigation__button-tasks-all`,`matTooltip`,`All tasks`,1,`link-all`],[`src`,`assets/favicon.svg`,`alt`,`Timer`],[1,`states`],[`mat-list-item`,``,`routerLinkActive`,``,`queryParamsHandling`,`merge`,`matTooltip`,`Active tasks`,`data-e2e`,`navigation__button-tasks-active`,3,`activated`,`routerLink`],[3,`svgIcon`],[`mat-list-item`,``,`routerLinkActive`,``,`queryParamsHandling`,`merge`,`matTooltip`,`Finished tasks`,`data-e2e`,`navigation__button-tasks-finished`,3,`activated`,`routerLink`],[`mat-list-item`,``,`routerLinkActive`,``,`queryParamsHandling`,`merge`,`matTooltip`,`Dropped tasks`,`data-e2e`,`navigation__button-tasks-dropped`,3,`activated`,`routerLink`],[`mat-list-item`,``,`matTooltip`,`Help`,`data-e2e`,`navigation__button-help`,3,`click`],[`svgIcon`,`help`],[`cdkDropListGroup`,``]],template:function(e,a){if(e&1&&(Oi$3(0,`mat-drawer-container`)(1,`mat-drawer`,3)(2,`div`,4)(3,`mat-nav-list`)(4,`a`,5),Hh(5,`img`,6),yl$1()(),Oi$3(6,`mat-nav-list`,7)(7,`a`,8,0),Hh(9,`mat-icon`,9),gb(10,`taskStateIcon`),yl$1(),Oi$3(11,`a`,10,1),Hh(13,`mat-icon`,9),gb(14,`taskStateIcon`),yl$1(),Oi$3(15,`a`,11,2),Hh(17,`mat-icon`,9),gb(18,`taskStateIcon`),yl$1()(),Oi$3(19,`mat-action-list`)(20,`button`,12),qh(`click`,function(){return a.openHelp()}),Hh(21,`mat-icon`,13),yl$1(),Hh(22,`button-import-export`)(23,`button-theme-switcher`),yl$1()()(),Oi$3(24,`mat-drawer-content`,14),Hh(25,`router-outlet`),yl$1()()),e&2){let r=kw(8),o=kw(12),s=kw(16);xI(),Vh(`opened`,!0)(`disableClose`,!0),xI(6),Vh(`activated`,r.isActive)(`routerLink`,a.taskState.active),xI(2),Vh(`svgIcon`,yb(10,11,a.taskState.active)),xI(2),Vh(`activated`,o.isActive)(`routerLink`,a.taskState.finished),xI(2),Vh(`svgIcon`,yb(14,13,a.taskState.finished)),xI(2),Vh(`activated`,s.isActive)(`routerLink`,a.taskState.dropped),xI(2),Vh(`svgIcon`,yb(18,15,a.taskState.dropped))}},dependencies:[Xi,Yi,De,oi,Bt,Rr,ue,Xt,ri,Nr,fe$1,Ea,un,Ar,zr,Vt],styles:[`[_nghost-%COMP%]{flex:1;display:flex;flex-direction:column}.link-all[_ngcontent-%COMP%]   img[_ngcontent-%COMP%]{width:32px;height:32px;vertical-align:middle}mat-drawer[_ngcontent-%COMP%]{border-right:1px solid var(--%NS%mat-menu-divider-color)}mat-drawer-container[_ngcontent-%COMP%]{flex:1}mat-drawer-content[_ngcontent-%COMP%]{display:flex}.drawer-container[_ngcontent-%COMP%]{height:100%;display:flex;flex-direction:column;padding-bottom:1rem;box-sizing:border-box;overflow-x:hidden}.states[_ngcontent-%COMP%]{margin-top:auto;margin-bottom:auto}
/*# sourceMappingURL=app-I4ZNW6FZ.css.map */`]})}return n})();var Vr=(n,i)=>{let t=n.params.state;return t&&dl$1(t)||t===`all`?!0:new ie$1(E(q$1).parseUrl(`/active`))};var qr=n=>{let i=E(Wl$1),t=n.params.taskId;if(i.tasks().has(t))return!0;let e=Oi$1(n,[`..`],n.queryParams);return yn(n.root).some(r=>r!==n&&r.params.taskId===t)&&delete e.root.children[`dialog`],e};var Ji=n=>{let i=n.children.find(t=>t.outlet===g);return i?Ji(i):n.paramMap.get(`taskId`)};var jr=(n,i)=>{let t=E(q$1),e=E(ee),a=!Ji(n.root)!=!Ji(i.root);return!t.navigated||!a||!document.startViewTransition||matchMedia(`(prefers-reduced-motion: reduce)`).matches?!0:new Promise(r=>{document.startViewTransition(()=>(r(!0),new Promise(s=>dI({read:()=>setTimeout(s)},{injector:e})))).ready.catch(()=>{})})};var Hr=(n,i)=>jr(E(q$1).routerState.snapshot,i);var Ur=(n,i,t,e)=>jr(t,e);var co={add:`<svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#currentColor"><path d="M440-440H200v-80h240v-240h80v240h240v80H520v240h-80v-240Z"/></svg>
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
`};var mo=150;var Os=15e3;var Ls=`https://github.com/Klaster1/timer-5/issues/new`;var As=2e3;var tn=n=>{let t=(String(n?.message??n).split(/\n\s*at /,1)[0]??``).replace(/https?:\/\/\S*\//g,``).replace(/\s+/g,` `);return t.length>mo?`${t.slice(0,mo)}\u2026`:t};var ho=n=>{let i=n?.cause,t=i instanceof Error?i:n,e=String(t?.message??t),a=t?.stack??``,o=[`**What were you doing when this appeared?**`,``,``,`**Error**`,"```",(a.includes(e)?a:`${e}
${a}`).slice(0,As),"```",``,`**Browser:** ${navigator.userAgent}`].join(`
`);return`${Ls}?${new URLSearchParams({title:tn(n),body:o})}`};var si=class extends Je{injector=E(ee);toastOpen=!1;handleError(i){super.handleError(i);let t=tn(i);if(t.includes(`ResizeObserver loop`)||this.toastOpen)return;this.toastOpen=!0;let e=this.injector.get(Qt).open(t,`Report issue`,{duration:Os,panelClass:`error-toast`});e.onAction().subscribe(()=>window.open(ho(i),`_blank`,`noopener`)),e.afterDismissed().subscribe(()=>this.toastOpen=!1)}};var en=n=>{let i=document.createElement(`p`);i.className=`startup-error`,i.role=`alert`;let t=document.createElement(`a`);throw t.href=ho(n),t.target=`_blank`,t.rel=`noopener`,t.textContent=`Report issue`,i.append(`The app failed to start: ${tn(n)} `,t),document.body.append(i),n};var zs=.3;var Fs=4;var Bs=n=>n.split(/(\s+)/).map(i=>/\d/.test(i)&&!/^['=!^"]/.test(i)&&!i.endsWith(`$`)?`'${i}`:i).join(``);var li=(()=>{class n{worker;ids=[];names=[];synced;lowerNames=[];lowered;queue=Promise.resolve();constructor(){E(se).onDestroy(()=>this.worker?.terminate())}prepare(t){return this.enqueue(async()=>{await this.sync(t)})}release(){return this.enqueue(async()=>{this.worker?.terminate(),this.worker=void 0,this.ids=[],this.names=[],this.synced=void 0,this.lowerNames=[],this.lowered=void 0})}search(t,e){let a=this.exactMatches(t,e);return a.size?Promise.resolve(a):this.enqueue(async()=>{let o=await(await this.sync(e)).search(Bs(t));return new Map(o.map(({refIndex:s,score:c})=>[this.ids[s],c??0]))})}exactMatches(t,e){this.lowered!==e&&(this.lowerNames=e.map(o=>o.name.toLowerCase()),this.lowered=e);let a=t.toLowerCase(),r=/* @__PURE__ */ new Map;return this.lowerNames.forEach((o,s)=>o.includes(a)&&r.set(e[s].id,0)),r}enqueue(t){let e=this.queue.then(t,t);return this.queue=e.catch(()=>{}),e}async sync(t){if(this.worker&&this.synced===t)return this.worker;let e=t.map(r=>r.name),a=e.length===this.names.length&&t.every((r,o)=>r.id===this.ids[o]&&e[o]===this.names[o]);if(this.worker&&a)return this.synced=t,this.worker;if(this.worker)await this.worker.setCollection(e);else{let{FuseWorker:r}=await import(`./chunk-Dqg7J6vJ.js`);this.worker=new r(e,{useExtendedSearch:!0,threshold:zs,ignoreLocation:!0,shouldSort:!1,includeScore:!0},{numWorkers:Fs,workerUrl:new URL(`assets/fuse.worker.mjs`,document.baseURI)})}return this.ids=t.map(r=>r.id),this.names=e,this.synced=t,this.worker}static ɵfac=function(e){return new(e||n)};static ɵprov=Hr$1({token:n,factory:n.ɵfac})}return n})();var q=class extends Error{};var nn=`Times are ISO 8601 in the user's local time zone, with the UTC offset, for example "2026-11-05T09:30:00.000+01:00". Durations are in milliseconds.`;var po=`Accepts an ISO 8601 date-time with an offset ("2026-11-05T09:30:00+01:00") or without one (local time), or a date ("2026-11-05", local midnight).`;var mi=`Sessions are numbered from 0, in the order get_task lists them.`;var jt=n=>g$1(n);var wo=n=>Fe(n)?jt(n):null;var pt=n=>JSON.stringify(n)??String(n);var on=(n,i)=>{let t=n[i];if(typeof t!=`string`||!t.trim())throw new q(`Input "${i}" must be a non-empty string, got ${pt(t)}.`);return t.trim()};var go=(n,i,t)=>{let e=n[i];if(e==null)return t;if(typeof e!=`boolean`)throw new q(`Input "${i}" must be true or false, got ${pt(e)}.`);return e};var Vs=(n,i,t,e,a)=>{let r=n[i];if(r==null)return t;if(typeof r!=`number`||!Number.isInteger(r)||r<e||r>a)throw new q(`Input "${i}" must be an integer from ${e} to ${a}, got ${pt(r)}.`);return r};var _o=[_.active,_.finished,_.dropped];var uo=(n,i,t)=>{let e=n[i];if(e==null)return;let a=t.find(r=>r===e);if(!a)throw new q(`Input "${i}" must be one of ${t.join(`, `)}, got ${pt(e)}.`);return a};var xo=(n,i)=>{let t=typeof i==`string`?I(i):void 0;if(!t)throw new q(`Input "${n}" must be an ISO 8601 date or date-time, got ${pt(i)}.`);return t.epochMilliseconds};var an=(n,i)=>xo(i,n[i]);var qs=(n,i)=>{let t=n[i];return t==null?void 0:xo(i,t)};var Q=(n,i)=>{let t=on(n,`taskId`),e=i.tasks().get(t);if(!e)throw new q(`No task with id ${pt(t)}.`);return e};var fo=(n,i)=>{let t=n.sessionIndex;if(typeof t!=`number`||!Number.isInteger(t)||t<0||t>=i.sessions.length)throw new q(`Task ${pt(i.id)} has no session ${pt(t)}; it has ${i.sessions.length} sessions, numbered from 0.`);return t};var kt=(n,i)=>({id:n.id,name:n.name,state:n.state,running:mn(n),totalMs:Ba(n)(i),lastSessionStart:wo(n.sessions.at(-1)?.start)});var js=(n,i,t,e)=>Math.max(0,Math.min(Fe(n.end)?n.end:e,t)-Math.max(n.start,i));var ht=(n,i)=>m$1(l({},n),{execute:async t=>{let e=E(Wl$1);try{return JSON.stringify(await i(t??{},e,T()))}catch(a){if(a instanceof q)return JSON.stringify({error:a.message});throw a}}});var qt={type:`string`,description:`The task id, as returned by list_tasks.`};var bo={type:`integer`,minimum:0,description:mi};var ci=n=>({type:`string`,description:n});var rn={readOnlyHint:!0};var vo={consequentialHint:!0};var ko=[ht({name:`list_tasks`,description:`Lists the time tracker tasks in the order the app shows them: tasks without sessions first, then running tasks, then the rest by most recent session start. With a "query" that finds names by typo, the closest names come first. "totalMs" is the time tracked so far, a running session counted up to now. "total" is the number of matching tasks, "tasks" holds at most "limit" of them. ${nn}`,inputSchema:{type:`object`,properties:{state:{type:`string`,enum:[`active`,`finished`,`dropped`,`all`],description:`Only tasks in this state. Default "active".`},query:{type:`string`,description:`Only tasks whose name contains this text, case-insensitive. When no name does, the tasks whose name matches every word of it, a typo allowed in each word without a digit. Operators: 'text includes it exactly, ^text starts with, text$ ends with, !text excludes, a | b is either.`},runningOnly:{type:`boolean`,description:`Only tasks with a running session. Default false.`},limit:{type:`integer`,minimum:1,maximum:500,description:`Most tasks to return. Default 50.`}}},annotations:rn},async(n,i,t)=>{let e=uo(n,`state`,[..._o,`all`])??_.active,a=typeof n.query==`string`?n.query:void 0,r=go(n,`runningOnly`,!1),o=Vs(n,`limit`,50,1,500),s=E(li),c=a?.trim()?await s.search(a.trim(),i.allTasks()):void 0,h=pl$1({state:e},i.allTasks(),c).filter(u=>!r||mn(u));return{total:h.length,tasks:h.slice(0,o).map(u=>kt(u,t))}}),ht({name:`get_task`,description:`Returns one task with all its sessions. "end" is null while the session runs, and its "durationMs" counts up to now. ${mi} ${nn}`,inputSchema:{type:`object`,properties:{taskId:qt},required:[`taskId`]},annotations:rn},(n,i,t)=>{let e=Q(n,i);return m$1(l({},kt(e,t)),{sessions:e.sessions.map((a,r)=>({index:r,start:jt(a.start),end:wo(a.end),durationMs:(Fe(a.end)?a.end:t)-a.start}))})}),ht({name:`get_time_report`,description:`Reports the time tracked per task between "from" (inclusive) and "to" (exclusive). A session that crosses an edge counts only for the part inside the range, and a running session counts up to now. Tasks with no time in the range are left out. Tasks are sorted by time, longest first. ${po} ${nn}`,inputSchema:{type:`object`,properties:{from:ci(`Start of the range, inclusive.`),to:ci(`End of the range, exclusive. A bare date is the start of that day, so a "to" of 2026-11-06 covers all of 2026-11-05.`)},required:[`from`,`to`]},annotations:rn},(n,i,t)=>{let e=an(n,`from`),a=an(n,`to`);if(a<=e)throw new q(`Input "to" (${jt(a)}) must be after "from" (${jt(e)}).`);let r=i.allTasks().map(o=>({id:o.id,name:o.name,totalMs:o.sessions.reduce((s,c)=>s+js(c,e,a,t),0)})).filter(o=>o.totalMs>0).sort((o,s)=>s.totalMs-o.totalMs||o.name.localeCompare(s.name));return{from:jt(e),to:jt(a),totalMs:r.reduce((o,s)=>o+s.totalMs,0),tasks:r}}),ht({name:`create_task`,description:`Creates an active task and opens it in the app. With "start" true, also starts a session now. Returns the new task, including its id.`,inputSchema:{type:`object`,properties:{name:{type:`string`,description:`The task name.`},start:{type:`boolean`,description:`Start a session right away. Default false.`}},required:[`name`]}},(n,i,t)=>{let e=on(n,`name`),a=go(n,`start`,!1),r=i.createTask(e);return a&&i.startTask(r,t),kt(Q({taskId:r},i),t)}),ht({name:`start_task`,description:`Starts a session on a task now. A finished or dropped task becomes active. Fails if the task already has a running session.`,inputSchema:{type:`object`,properties:{taskId:qt},required:[`taskId`]}},(n,i,t)=>{let e=Q(n,i);if(mn(e))throw new q(`Task ${pt(e.id)} is already running.`);return i.startTask(e.id,t),kt(Q(n,i),t)}),ht({name:`stop_task`,description:`Ends the running session of a task now. Fails if the task is not running.`,inputSchema:{type:`object`,properties:{taskId:qt},required:[`taskId`]}},(n,i,t)=>{let e=Q(n,i);if(!mn(e))throw new q(`Task ${pt(e.id)} is not running.`);return i.stopTask(e.id,t),kt(Q(n,i),t)}),ht({name:`rename_task`,description:`Changes the name of a task.`,inputSchema:{type:`object`,properties:{taskId:qt,name:{type:`string`,description:`The new task name.`}},required:[`taskId`,`name`]}},(n,i,t)=>{let e=Q(n,i);return i.renameTask(e.id,on(n,`name`)),kt(Q(n,i),t)}),ht({name:`set_task_state`,description:`Moves a task to the active, finished or dropped list. Moving a running task to finished or dropped stops its running session.`,inputSchema:{type:`object`,properties:{taskId:qt,state:{type:`string`,enum:[`active`,`finished`,`dropped`],description:`The new task state.`}},required:[`taskId`,`state`]}},(n,i,t)=>{let e=Q(n,i),a=uo(n,`state`,_o);if(!a)throw new q(`Input "state" is required.`);return i.updateTaskState(e.id,a),kt(Q(n,i),t)}),ht({name:`edit_session`,description:`Changes the start and end of one session. Omit "end" to make the session running, which fails if another session of the task is running. "end" must not be before "start". ${mi} ${po}`,inputSchema:{type:`object`,properties:{taskId:qt,sessionIndex:bo,start:ci(`The new session start.`),end:ci(`The new session end. Omit for a running session.`)},required:[`taskId`,`sessionIndex`,`start`]}},(n,i,t)=>{let e=Q(n,i),a=fo(n,e),r=an(n,`start`),o=qs(n,`end`);if(o!==void 0&&o<r)throw new q(`Input "end" (${jt(o)}) must not be before "start" (${jt(r)}).`);if(o===void 0&&e.sessions.some((s,c)=>c!==a&&vn(s)))throw new q(`Task ${pt(e.id)} already has another running session.`);return i.editSession(e.id,a,{start:r,end:o}),kt(Q(n,i),t)}),ht({name:`delete_session`,description:`Deletes one session of a task for good. Ask the user to confirm before you call this tool. Later sessions move down by one index. ${mi}`,inputSchema:{type:`object`,properties:{taskId:qt,sessionIndex:bo},required:[`taskId`,`sessionIndex`]},annotations:vo},(n,i,t)=>{let e=Q(n,i),a=e.sessions[fo(n,e)];return a&&i.deleteSession(e.id,qa(a)),kt(Q(n,i),t)}),ht({name:`delete_task`,description:`Deletes a task and all its sessions for good. Ask the user to confirm before you call this tool.`,inputSchema:{type:`object`,properties:{taskId:qt},required:[`taskId`]},annotations:vo},(n,i)=>{let t=Q(n,i);return i.deleteTask(t.id),{deleted:{id:t.id,name:t.name}}})];var Hs=(()=>{class n{static ɵfac=function(e){return new(e||n)};static ɵdir=mD({type:n,selectors:[[`mat-toolbar-row`]],hostAttrs:[1,`mat-toolbar-row`],exportAs:[`matToolbarRow`]})}return n})();var di=(()=>{class n{_elementRef=E(Br$1);_platform=E(I$1);_document=E(Cr$1);color;_toolbarRows;ngAfterViewInit(){this._platform.isBrowser&&(this._checkToolbarMixedModes(),this._toolbarRows.changes.subscribe(()=>this._checkToolbarMixedModes()))}_checkToolbarMixedModes(){this._toolbarRows.length}static ɵfac=function(e){return new(e||n)};static ɵcmp=(function(){let t=[`*`,[[`mat-toolbar-row`]]];return dD({type:n,selectors:[[`mat-toolbar`]],contentQueries:function(r,o,s){if(r&1&&zh(s,Hs,5),r&2){let c;Aw(c=Rw())&&(o._toolbarRows=c)}},hostAttrs:[1,`mat-toolbar`],hostVars:6,hostBindings:function(r,o){r&2&&(qw(o.color?`mat-`+o.color:``),eg(`mat-toolbar-multiple-rows`,o._toolbarRows.length>0)(`mat-toolbar-single-row`,o._toolbarRows.length===0))},inputs:{color:`color`},exportAs:[`matToolbar`],ngContentSelectors:[`*`,`mat-toolbar-row`],decls:2,vars:0,template:function(r,o){r&1&&(Nw(t),Sw(0),Sw(1,1))},styles:[`.mat-toolbar {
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
`],encapsulation:2})})()}return n})();var yo=(()=>{class n{static ɵfac=function(e){return new(e||n)};static ɵmod=pD({type:n});static ɵinj=ku({imports:[Wt]})}return n})();var me=(()=>{class n{transform(t){switch(t){case _.active:return`Active`;case _.dropped:return`Dropped`;case _.finished:return`Finished`;case`all`:return`All`;case void 0:return`😵`;default:return ur$1(t)}}static ɵfac=function(e){return new(e||n)};static ɵpipe=yD({name:`taskState`,type:n,pure:!0})}return n})();var Ws=6e3;var hi=(()=>{class n{store=E(Wl$1);snackbar=E(Qt);change(t,e){let a=$a(t),r=t.state;if(this.store.updateTaskState(t.id,e),!a||e===_.active)return;let o=new me().transform(e);this.snackbar.open(`Stopped \u201C${t.name}\u201D and moved it to ${o}`,`Undo`,{duration:Ws}).onAction().subscribe(()=>this.store.reopenTask(t.id,r,a.start))}static ɵfac=function(e){return new(e||n)};static ɵprov=Hr$1({token:n,factory:n.ɵfac})}return n})();var Zs=n=>[`tasks`,n,`rename`];function Gs(n,i){if(n&1){let t=Tw();Oi$3(0,`button`,9),Hh(1,`mat-icon`,6),gb(2,`taskStateIcon`),nb(3),gb(4,`taskState`),yl$1(),Oi$3(5,`a`,10),nb(6,` Rename `),yl$1(),Oi$3(7,`button`,11),qh(`click`,function(){nd(t);let a=_w(2);return rd(a.deleteTask())}),nb(8,` Delete `),yl$1()}if(n&2){let t=_w(),e=kw(6);Vh(`mat-menu-trigger-for`,e),xI(),Vh(`svgIcon`,yb(2,4,t.state)),xI(2),wl(` State: `,yb(4,6,t.state),` `),xI(2),Vh(`dialogLink`,pb(8,Zs,t.id))}}function $s(n,i){if(n&1){let t=Tw();Oi$3(0,`button`,2),qh(`click`,function(a){return nd(t),a.stopPropagation(),rd(a.preventDefault())}),Hh(1,`mat-icon`,3),yl$1(),Oi$3(2,`mat-menu`,null,0),Nh(4,Gs,9,10,`ng-template`,4),yl$1(),Oi$3(5,`mat-menu`,null,1)(7,`button`,5),qh(`click`,function(){nd(t);let a=_w();return rd(a.changeTaskState(a.taskState.active))}),Hh(8,`mat-icon`,6),gb(9,`taskStateIcon`),nb(10,`Change to active `),yl$1(),Oi$3(11,`button`,7),qh(`click`,function(){nd(t);let a=_w();return rd(a.changeTaskState(a.taskState.finished))}),Hh(12,`mat-icon`,6),gb(13,`taskStateIcon`),nb(14,`Change to finished `),yl$1(),Oi$3(15,`button`,8),qh(`click`,function(){nd(t);let a=_w();return rd(a.changeTaskState(a.taskState.dropped))}),Hh(16,`mat-icon`,6),gb(17,`taskStateIcon`),nb(18,`Change to dropped `),yl$1()()}if(n&2){let t=i,e=kw(3),a=_w();Vh(`matMenuTriggerFor`,e),xI(7),Vh(`disabled`,t.state===a.taskState.active)(`matTooltipDisabled`,t.state!==a.taskState.active),xI(),Vh(`svgIcon`,yb(9,10,a.taskState.active)),xI(3),Vh(`disabled`,t.state===a.taskState.finished)(`matTooltipDisabled`,t.state!==a.taskState.finished),xI(),Vh(`svgIcon`,yb(13,12,a.taskState.finished)),xI(3),Vh(`disabled`,t.state===a.taskState.dropped)(`matTooltipDisabled`,t.state!==a.taskState.dropped),xI(),Vh(`svgIcon`,yb(17,14,a.taskState.dropped))}}var pi=(()=>{class n{store=E(Wl$1);taskStateChanger=E(hi);task=pj();taskState=_;deleteTask(){let t=this.task();t&&this.store.deleteTask(t.id)}changeTaskState(t){let e=this.task();e&&this.taskStateChanger.change(e,t)}static ɵfac=function(e){return new(e||n)};static ɵcmp=dD({type:n,selectors:[[`button-task-actions`]],inputs:{task:[1,`task`]},decls:1,vars:1,consts:[[`menu`,`matMenu`],[`statuses`,`matMenu`],[`type`,`button`,`mat-icon-button`,``,`data-e2e`,`button-task-actions__trigger`,3,`click`,`matMenuTriggerFor`],[`svgIcon`,`more_vert`],[`matMenuContent`,``],[`mat-menu-item`,``,`type`,`button`,`data-e2e`,`button-task-actions__state-option-active`,`disabledInteractive`,``,`matTooltip`,`Already active`,`matTooltipPosition`,`right`,3,`click`,`disabled`,`matTooltipDisabled`],[3,`svgIcon`],[`mat-menu-item`,``,`type`,`button`,`data-e2e`,`button-task-actions__state-option-finished`,`disabledInteractive`,``,`matTooltip`,`Already finished`,`matTooltipPosition`,`right`,3,`click`,`disabled`,`matTooltipDisabled`],[`mat-menu-item`,``,`type`,`button`,`data-e2e`,`button-task-actions__state-option-dropped`,`disabledInteractive`,``,`matTooltip`,`Already dropped`,`matTooltipPosition`,`right`,3,`click`,`disabled`,`matTooltipDisabled`],[`mat-menu-item`,``,`data-e2e`,`button-task-actions__selector-state`,3,`mat-menu-trigger-for`],[`mat-menu-item`,``,`type`,`button`,`data-e2e`,`button-task-actions__button-rename`,3,`dialogLink`],[`mat-menu-item`,``,`type`,`button`,`data-e2e`,`button-task-actions__button-delete`,3,`click`]],template:function(e,a){if(e&1&&fw(0,$s,19,16),e&2){let r;hw((r=a.task())?0:-1,r)}},dependencies:[ie,en$1,Jt,fe,lc,ue,Xt,Nl$1,Vt,me],styles:[`[_nghost-%COMP%]{display:inline-block;flex:0 0 auto}mat-select[_ngcontent-%COMP%]{width:140px}
/*# sourceMappingURL=button-task-actions-64Q6NT3L.css.map */`]})}return n})();var gi=(()=>{class n{syncWidthTo=pj();elementRef=E(Br$1);destroyRef=E(se);constructor(){dI({read:()=>{let t=this.syncWidthTo();if(!t)return;let e=new ResizeObserver(a=>{let r=a.at(0)?.target.parentElement?.clientWidth,o=a.at(0)?.contentRect.width;if(!r||!o)return;let s=r-o;this.elementRef.nativeElement.style.paddingRight=`${16+s}px`});e.observe(t.getElementRef().nativeElement),this.destroyRef.onDestroy(()=>e.disconnect())}})}static ɵfac=function(e){return new(e||n)};static ɵdir=mD({type:n,selectors:[[`mat-toolbar`]],inputs:{syncWidthTo:[1,`syncWidthTo`]}})}return n})();var sn=n=>{if(!(n==null||n===``))return I(decodeURIComponent(String(n)))};var Qs=(n,i)=>[`tasks`,n,`sessions`,i,`edit`];var Ks=(n,i)=>[`tasks`,n,`sessions`,i,`split`];function Ys(n,i){if(n&1){let t=Tw();Oi$3(0,`a`,4),nb(1,` Edit `),yl$1(),Oi$3(2,`a`,5),nb(3,` Split `),yl$1(),Oi$3(4,`button`,6),qh(`click`,function(){nd(t);let a=_w();return rd(a.remove())}),nb(5,`Delete`),yl$1(),Oi$3(6,`a`,7),nb(7,`Skip everything after`),yl$1(),Oi$3(8,`a`,8),nb(9,`Skip everything before`),yl$1()}if(n&2){let t=_w();Vh(`dialogLink`,hb(5,Qs,t.task().id,t.sessionIndex())),xI(2),Vh(`dialogLink`,hb(8,Ks,t.task().id,t.sessionIndex()))(`disabled`,t.isSplitDisabled()),xI(4),Vh(`queryParams`,t.skipAfterParams),xI(2),Vh(`queryParams`,t.skipBeforeParams)}}var So=(()=>{class n{store=E(Wl$1);task=pj.required();session=pj.required();sessionIndex=sn$1(()=>this.task().sessions.indexOf(this.session()));isSplitDisabled=sn$1(()=>vn(this.session()));remove(){this.store.deleteSession(this.task().id,qa(this.session()))}get skipBeforeParams(){return Dn({from:m(this.session().start)})}get skipAfterParams(){return Dn({to:m(this.session()?.end??T())})}static ɵfac=function(e){return new(e||n)};static ɵcmp=dD({type:n,selectors:[[`button-session-actions`]],inputs:{task:[1,`task`],session:[1,`session`]},decls:5,vars:1,consts:[[`menu`,`matMenu`],[`mat-icon-button`,``,3,`matMenuTriggerFor`],[`svgIcon`,`more_vert`],[`matMenuContent`,``],[`mat-menu-item`,``,`type`,`button`,`data-e2e`,`menu-session__button-edit`,3,`dialogLink`],[`mat-menu-item`,``,`type`,`button`,`data-e2e`,`menu-session__button-split`,3,`dialogLink`,`disabled`],[`mat-menu-item`,``,`type`,`button`,`data-e2e`,`menu-session__button-delete`,3,`click`],[`mat-menu-item`,``,`type`,`button`,`routerLink`,`.`,`queryParamsHandling`,`merge`,`data-e2e`,`menu-session__button-skip-after`,3,`queryParams`],[`mat-menu-item`,``,`type`,`button`,`routerLink`,`.`,`queryParamsHandling`,`merge`,`data-e2e`,`menu-session__button-skip-before`,3,`queryParams`]],template:function(e,a){if(e&1&&(Oi$3(0,`button`,1),Hh(1,`mat-icon`,2),yl$1(),Oi$3(2,`mat-menu`,null,0),Nh(4,Ys,10,11,`ng-template`,3),yl$1()),e&2){let r=kw(3);Vh(`matMenuTriggerFor`,r)}},dependencies:[ie,Jt,fe,en$1,lc,ue,fe$1,Nl$1],styles:[`[_nghost-%COMP%]{display:inline-block}
/*# sourceMappingURL=button-session-actions-DFM6E35U.css.map */`]})}return n})();var tl=(n,i)=>[n,i];function el(n,i){n&1&&(Oi$3(0,`th`,30),nb(1,`Start`),yl$1())}function il(n,i){if(n&1&&(Oi$3(0,`td`,31),nb(1),gb(2,`sessionTime`),yl$1()),n&2){let t=i.$implicit;xI(),wl(` `,yb(2,1,t.start),` `)}}function nl(n,i){n&1&&(Oi$3(0,`td`,32),nb(1,`Total`),yl$1())}function al(n,i){n&1&&(Oi$3(0,`th`,33),nb(1,`End`),yl$1())}function rl(n,i){if(n&1&&(Oi$3(0,`td`,34),nb(1),gb(2,`sessionTime`),yl$1()),n&2){let t=i.$implicit;xI(),wl(` `,yb(2,1,t.end),` `)}}function ol(n,i){n&1&&Hh(0,`td`,35)}function sl(n,i){n&1&&(Oi$3(0,`th`,36),nb(1,`Duration`),yl$1())}function ll(n,i){if(n&1&&(Oi$3(0,`td`,37),Hh(1,`duration`,38),gb(2,`map`),yl$1()),n&2){let t=i.$implicit,e=_w(2);xI(),Vh(`value`,vb(2,1,t,e.sessionDuration))}}function cl(n,i){if(n&1&&(Oi$3(0,`td`,39),Hh(1,`duration`,38),gb(2,`map`),yl$1()),n&2){let t=_w(),e=_w();xI(),Vh(`value`,vb(2,1,t,e.taskDuration))}}function ml(n,i){n&1&&Hh(0,`th`,40)}function dl(n,i){if(n&1&&(Oi$3(0,`td`,41),Hh(1,`button-session-actions`,42),yl$1()),n&2){let t=i.$implicit,e=_w();xI(),Vh(`session`,t)(`task`,e)}}function hl(n,i){n&1&&Hh(0,`td`,43)}function pl(n,i){n&1&&Hh(0,`tr`,44)}function gl(n,i){if(n&1&&Hh(0,`tr`,45),n&2){let t=i.$implicit,e=_w();Vh(`cdkDragData`,hb(1,tl,t,e.id))}}function _l(n,i){n&1&&Hh(0,`tr`,46)}function ul(n,i){if(n&1){let t=Tw();Oi$3(0,`button`,47),qh(`click`,function(){nd(t);let a=_w(),r=_w();return rd(r.start(a.id))}),Hh(1,`mat-icon`,48),yl$1()}}function fl(n,i){if(n&1){let t=Tw();Oi$3(0,`button`,49),qh(`click`,function(){nd(t);let a=_w(),r=_w();return rd(r.stop(a.id))}),Hh(1,`mat-icon`,50),yl$1()}}function bl(n,i){if(n&1&&(Oi$3(0,`mat-toolbar`,1)(1,`button`,2),Hh(2,`mat-icon`,3),yl$1(),Oi$3(3,`h2`),Hh(4,`mat-icon`,4),gb(5,`taskStateIcon`),Oi$3(6,`span`,5),nb(7),yl$1()(),Hh(8,`button-task-actions`,6),yl$1(),Oi$3(9,`cdk-virtual-scroll-viewport`,7,0)(11,`table`,8),El$1(12,9),Nh(13,el,2,0,`th`,10)(14,il,3,3,`td`,11)(15,nl,2,0,`td`,12),Dl$1(),El$1(16,13),Nh(17,al,2,0,`th`,14)(18,rl,3,3,`td`,15)(19,ol,1,0,`td`,16),Dl$1(),El$1(20,17),Nh(21,sl,2,0,`th`,18)(22,ll,3,4,`td`,19)(23,cl,3,4,`td`,20),Dl$1(),El$1(24,21),Nh(25,ml,1,0,`th`,22)(26,dl,2,2,`td`,23)(27,hl,1,0,`td`,24),Dl$1(),Nh(28,pl,1,0,`tr`,25)(29,gl,1,4,`tr`,26)(30,_l,1,0,`tr`,27),yl$1()(),fw(31,ul,2,0,`button`,28),fw(32,fl,2,0,`button`,29)),n&2){let t=i,e=kw(10),a=_w();Vh(`syncWidthTo`,e),xI(4),Vh(`svgIcon`,yb(5,15,t)),xI(3),sg(t.name),xI(),Vh(`task`,t),xI(),Vh(`itemSize`,52),xI(2),Vh(`dataSource`,a.sortSessions(t.sessions))(`trackBy`,a.trackSession)(`cdkDropListSortingDisabled`,!0),xI(17),Vh(`matHeaderRowDef`,a.displayedColumns)(`matHeaderRowDefSticky`,!0),xI(),Vh(`matRowDefColumns`,a.displayedColumns),xI(),Vh(`matFooterRowDef`,a.displayedColumns)(`matFooterRowDefSticky`,!0),xI(),hw(a.taskIsInProgress()===!1?31:-1),xI(),hw(a.taskIsInProgress()===!0?32:-1)}}var Co=(()=>{class n{store=E(Wl$1);taskStateChanger=E(hi);routedDialogs=E(Mo$1);taskId=pj();from=pj(void 0,{transform:sn});to=pj(void 0,{transform:sn});currentTask=sn$1(()=>{let t=this.taskId();if(!t)return;let e=this.store.tasks().get(t);if(e)return gl$1(e,{from:this.from(),to:this.to()})});taskIsInProgress=sn$1(()=>mn(this.currentTask()));viewport=hj(Ys$1);taskDuration=Ba;sessionDuration=Ha;sortSessions=hl$1;trackSession=(t,e)=>`${e.start}-${e.end??`running`}`;displayedColumns=[`start`,`end`,`duration`,`action`];constructor(){Nr$1([{hotkey:`S`,callback:()=>{let t=this.currentTask(),e=this.taskIsInProgress();t&&(e?this.stop(t.id):this.start(t.id))},options:{requireReset:!0,meta:{name:`Start/stop task`,group:`Open task`}}},{hotkey:$i$1,callback:()=>{let t=this.currentTask();t&&this.taskStateChanger.change(t,_.finished)},options:{meta:{name:`Mark as finished`,group:`Open task`}}},{hotkey:Vi$1,callback:()=>{let t=this.currentTask();t&&this.store.updateTaskState(t.id,_.active)},options:{meta:{name:`Mark as active`,group:`Open task`}}},{hotkey:Wi$1,callback:()=>{let t=this.currentTask();t&&this.routedDialogs.navigate([`tasks`,t.id,`rename`])},options:{ignoreInputs:!0,meta:{name:`Rename task`,group:`Open task`}}},{hotkey:Gi$1,callback:()=>{let t=this.currentTask();t&&this.store.deleteTask(t.id)},options:{meta:{name:`Delete task`,group:`Open task`}}}]),ba(()=>{this.taskId(),this.viewport()?.scrollToIndex(0)})}start(t){this.store.startTask(t,T())}stop(t){this.store.stopTask(t,T())}static ɵfac=function(e){return new(e||n)};static ɵcmp=dD({type:n,selectors:[[`screen-task`]],viewQuery:function(e,a){e&1&&Yh(a.viewport,Ys$1,5),e&2&&Ow()},inputs:{taskId:[1,`taskId`],from:[1,`from`],to:[1,`to`]},decls:1,vars:1,consts:[[`viewport`,``],[3,`syncWidthTo`],[`routerLink`,`./..`,`queryParamsHandling`,`merge`,`mat-icon-button`,``],[`svgIcon`,`arrow_back`],[`data-e2e`,`screen-task__state-icon`,1,`fix-icon-color`,3,`svgIcon`],[`data-e2e`,`screen-task__name`],[3,`task`],[`minBufferPx`,`200`,`maxBufferPx`,`2000`,3,`itemSize`],[`mat-table`,``,`cdkDropList`,``,3,`dataSource`,`trackBy`,`cdkDropListSortingDisabled`],[`matColumnDef`,`start`],[`mat-header-cell`,``,`class`,`header-start`,4,`matHeaderCellDef`],[`mat-cell`,``,`class`,`header-start`,`data-e2e`,`screen-task__session-start`,4,`matCellDef`],[`mat-footer-cell`,``,`class`,`header-start`,4,`matFooterCellDef`],[`matColumnDef`,`end`],[`mat-header-cell`,``,`class`,`header-end`,4,`matHeaderCellDef`],[`mat-cell`,``,`class`,`header-end`,`data-e2e`,`screen-task__session-end`,4,`matCellDef`],[`mat-footer-cell`,``,`class`,`header-end`,4,`matFooterCellDef`],[`matColumnDef`,`duration`],[`mat-header-cell`,``,`class`,`header-duration`,4,`matHeaderCellDef`],[`mat-cell`,``,`class`,`header-duration`,`data-e2e`,`screen-task__session-duration`,4,`matCellDef`],[`mat-footer-cell`,``,`class`,`header-duration`,`data-e2e`,`screen-task__task-duration`,4,`matFooterCellDef`],[`matColumnDef`,`action`],[`mat-header-cell`,``,`class`,`header-action`,4,`matHeaderCellDef`],[`mat-cell`,``,`class`,`header-action`,4,`matCellDef`],[`mat-footer-cell`,``,`class`,`header-action`,4,`matFooterCellDef`],[`mat-header-row`,``,4,`matHeaderRowDef`,`matHeaderRowDefSticky`],[`mat-row`,``,`data-e2e`,`screen-task__session-row`,`cdkDrag`,``,3,`cdkDragData`,4,`matRowDef`,`matRowDefColumns`],[`mat-footer-row`,``,4,`matFooterRowDef`,`matFooterRowDefSticky`],[`mat-fab`,``,`color`,`accent`,`matTooltip`,`Start`,`data-e2e`,`screen-task__button-start`],[`mat-fab`,``,`color`,`primary`,`matTooltip`,`Stop`,`data-e2e`,`screen-task__button-stop`],[`mat-header-cell`,``,1,`header-start`],[`mat-cell`,``,`data-e2e`,`screen-task__session-start`,1,`header-start`],[`mat-footer-cell`,``,1,`header-start`],[`mat-header-cell`,``,1,`header-end`],[`mat-cell`,``,`data-e2e`,`screen-task__session-end`,1,`header-end`],[`mat-footer-cell`,``,1,`header-end`],[`mat-header-cell`,``,1,`header-duration`],[`mat-cell`,``,`data-e2e`,`screen-task__session-duration`,1,`header-duration`],[3,`value`],[`mat-footer-cell`,``,`data-e2e`,`screen-task__task-duration`,1,`header-duration`],[`mat-header-cell`,``,1,`header-action`],[`mat-cell`,``,1,`header-action`],[`data-e2e`,`screen-task__button-session-action`,3,`session`,`task`],[`mat-footer-cell`,``,1,`header-action`],[`mat-header-row`,``],[`mat-row`,``,`data-e2e`,`screen-task__session-row`,`cdkDrag`,``,3,`cdkDragData`],[`mat-footer-row`,``],[`mat-fab`,``,`color`,`accent`,`matTooltip`,`Start`,`data-e2e`,`screen-task__button-start`,3,`click`],[`svgIcon`,`play_arrow`],[`mat-fab`,``,`color`,`primary`,`matTooltip`,`Stop`,`data-e2e`,`screen-task__button-stop`,3,`click`],[`svgIcon`,`pause`]],template:function(e,a){if(e&1&&fw(0,bl,33,17),e&2){let r;hw((r=a.currentTask())?0:-1,r)}},dependencies:[yo,di,ue,Xt,pi,So,Mr,ai,fe$1,lc,Zg,Ti,js$1,Ys$1,Ro,so,co$1,yo$1,fo$1,lo,wo$1,uo$1,go$1,mo$1,po$1,ho$1,_o$1,Do$1,Co$1,Fo$1,gi,Vt,Oo,Ho$1],styles:[`[_nghost-%COMP%]{position:relative;flex:1;flex-direction:column;max-height:100vh;display:grid;grid-template-rows:auto 1fr}h2[_ngcontent-%COMP%]{display:grid;grid-template-columns:auto 1fr}h2[_ngcontent-%COMP%] > span[_ngcontent-%COMP%]{overflow:hidden;text-overflow:ellipsis}h2[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%]{position:relative;top:2px;margin-right:.25em}[mat-fab][_ngcontent-%COMP%]{position:absolute;bottom:var(--%NS%fab-offset);right:var(--%NS%fab-offset);left:50%}.session-tabular-data[_ngcontent-%COMP%]{display:grid;grid-template-columns:1fr 1fr 1fr}mat-toolbar[_ngcontent-%COMP%]{grid-row:1;display:grid;grid-template-columns:auto 1fr auto;overflow:clip}mat-toolbar[_ngcontent-%COMP%]   button-task-actions[_ngcontent-%COMP%]{margin-right:-16px}.header-start[_ngcontent-%COMP%], .header-end[_ngcontent-%COMP%]{width:50%}.header-duration[_ngcontent-%COMP%]{max-width:95px;min-width:95px}.header-action[_ngcontent-%COMP%]{max-width:40px;min-width:40px}.header-action.mat-mdc-header-cell[_ngcontent-%COMP%], .header-action.mat-mdc-cell[_ngcontent-%COMP%], .header-action.mat-mdc-footer-cell[_ngcontent-%COMP%]{padding-left:0;padding-right:0}cdk-virtual-scroll-viewport[_ngcontent-%COMP%]{grid-row:2}duration[_ngcontent-%COMP%]{--%NS%unit-font-size: 10px}
/*# sourceMappingURL=screen-task-UEZPXRNK.css.map */`]})}return n})();var Do=(()=>{class n{cdkVirtualForTypes=pj();static ngTemplateContextGuard(t,e){return!0}static ɵfac=function(e){return new(e||n)};static ɵdir=mD({type:n,selectors:[[``,`cdkVirtualFor`,``]],inputs:{cdkVirtualForTypes:[1,`cdkVirtualForTypes`]}})}return n})();var To=(()=>{class n{viewport=E(Ys$1);checkViewportSizeWhenValueChanges=pj();constructor(){ba(()=>{this.checkViewportSizeWhenValueChanges(),this.viewport.checkViewportSize()})}static ɵfac=function(e){return new(e||n)};static ɵdir=mD({type:n,selectors:[[``,`checkViewportSizeWhenValueChanges`,``]],inputs:{checkViewportSizeWhenValueChanges:[1,`checkViewportSizeWhenValueChanges`]}})}return n})();var Mo=(()=>{class n{viewport=E(Ys$1);itemSize=pj();scrollToIndex=pj();previousIndex;constructor(){ba(()=>{let t=this.scrollToIndex(),e=this.itemSize();if(!Fe(t)||t===-1||!e){this.previousIndex=t;return}let a=t*e,r=Fe(this.previousIndex)?void 0:`smooth`;setTimeout(()=>{this.viewport.scrollToOffset(a-this.viewport.getViewportSize()/2,r),this.previousIndex=t})})}static ɵfac=function(e){return new(e||n)};static ɵdir=mD({type:n,selectors:[[``,`scrollToIndex`,``]],inputs:{itemSize:[1,`itemSize`],scrollToIndex:[1,`scrollToIndex`]}})}return n})();var kl=()=>[import(`./chunk-zjBdf3W3.js`).then(n=>n.TasksFilterComponent)];var yl=()=>[import(`./chunk-BX9ji7gZ.js`).then(n=>n.EmptyStateComponent),fe$1,ue,Xg];var Sl=n=>[n];var No=()=>[`tasks`,`create`];var Cl=()=>[`active`];var Dl=(n,i)=>({dialog:n,primary:i});var Tl=n=>({outlets:n});var Ml=n=>[`/`,n];function Nl(n,i){if(n&1){let t=Tw();Oi$3(0,`tasks-filter`,15),qh(`keyup.esc`,function(){nd(t);let a=_w(2);return rd(a.toggleFilter(!1))})(`hoveredBarChange`,function(a){nd(t);let r=_w(2);return rd(r.hoveredBar.set(a))}),yl$1()}if(n&2){_w();let t=kw(17),e=_w();Vh(`opened`,e.searchOpened())(`list`,t)(`chartModel`,e.filterChart().model)(`chartHighlightedTask`,e.filterChart().highlighted)(`filterRange`,e.filterRange())(`decodedFilterParams`,e.decodedFilterParams())}}function Il(n,i){if(n&1&&(Hh(0,`span`,26),gb(1,`map`)),n&2){let t=_w().$implicit,e=_w(3);Xh(`background`,vb(1,2,t.id,e.taskColor))}}function El(n,i){n&1&&(Oi$3(0,`span`,23),nb(1),yl$1()),n&2&&(xI(),sg(i))}function Pl(n,i){if(n&1){let t=Tw();Oi$3(0,`a`,17,3),qh(`cdkDropListDropped`,function(a){let r=nd(t).$implicit,o=_w(3);return rd(o.onDrop(a,r))})(`focusin`,function(){let a=nd(t).$implicit,r=_w(3);return rd(r.focusedTaskId.set(a.id))})(`focusout`,function(){nd(t);let a=_w(3);return rd(a.focusedTaskId.set(void 0))})(`pointerenter`,function(){let a=nd(t).$implicit,r=_w(3);return rd(r.pointedTaskId.set(a.id))})(`pointerleave`,function(){nd(t);let a=_w(3);return rd(a.pointedTaskId.set(void 0))}),Hh(2,`mat-icon`,18),gb(3,`map`),gb(4,`taskStateIcon`),Oi$3(5,`div`,19)(6,`span`,20),fw(7,Il,2,5,`span`,21),Oi$3(8,`span`,22),nb(9),yl$1(),fw(10,El,2,1,`span`,23),yl$1(),Hh(11,`duration`,24),gb(12,`map`),yl$1(),Hh(13,`button-task-actions`,25),yl$1()}if(n&2){let t,e=i.$implicit,a=kw(1),r=_w(3);eg(`chart-highlighted`,r.chartHints()?.has(e.id))(`chart-dimmed`,r.chartHints()&&!r.chartHints()?.has(e.id)),Vh(`activated`,a.isActive)(`routerLink`,pb(22,Sl,e.id)),xI(2),eg(`running`,vb(3,14,e,r.isTaskRunning)),Vh(`svgIcon`,yb(4,17,e)),xI(5),hw(r.searchOpened()?7:-1),xI(2),sg(e.name),xI(),hw((t=r.chartHints()?.get(e.id))?10:-1,t),xI(),Vh(`value`,vb(12,19,e,r.taskDuration)),xI(2),Vh(`task`,e)}}function Rl(n,i){if(n&1&&(Oi$3(0,`cdk-virtual-scroll-viewport`,13,2)(2,`mat-nav-list`),Nh(3,Pl,14,24,`a`,16),yl$1()()),n&2){let t=_w(2);Vh(`itemSize`,48)(`scrollToIndex`,t.currentTaskIndex())(`checkViewportSizeWhenValueChanges`,t.listTasks()),xI(3),Vh(`cdkVirtualForOf`,t.listTasks())(`cdkVirtualForTrackBy`,t.taskId)(`cdkVirtualForTypes`,t.listTasks())}}function Ol(n,i){n&1&&nb(0,` Create a task and it will show up here `)}function Ll(n,i){n&1&&nb(0,` Create a task and it will show up here `)}function Al(n,i){n&1&&nb(0,` You didn't finish any tasks yet `)}function zl(n,i){n&1&&nb(0,` You didn't abandon any tasks yet `)}function Fl(n,i){if(n&1&&(Oi$3(0,`empty-state`),Hh(1,`img`,27),Oi$3(2,`span`,28),nb(3,`No tasks`),yl$1(),Oi$3(4,`span`,29),fw(5,Ol,1,0)(6,Ll,1,0)(7,Al,1,0)(8,zl,1,0),yl$1(),Oi$3(9,`button`,30),nb(10,` Create a task `),yl$1()()),n&2){let t,e=_w(4);xI(5),hw((t=e.state())===`all`?5:t===e.taskState.active?6:t===e.taskState.finished?7:t===e.taskState.dropped?8:-1),xI(4),Vh(`routerLink`,pb(9,Ml,pb(7,Tl,hb(4,Dl,fb(2,No),fb(3,Cl)))))}}function Bl(n,i){if(n&1){let t=Tw();Oi$3(0,`empty-state`),Hh(1,`mat-icon`,31),Oi$3(2,`span`,28),nb(3,`Nothing found`),yl$1(),Oi$3(4,`span`,29),nb(5,`Could not find tasks matching the criteria`),yl$1(),Oi$3(6,`button`,32),qh(`click`,function(){nd(t);let a=_w(4);return rd(a.toggleFilter(!1))}),nb(7,`Reset filter`),yl$1()()}}function Vl(n,i){if(n&1&&fw(0,Fl,11,11,`empty-state`)(1,Bl,8,0,`empty-state`),n&2){let t=_w(3);hw(t.searchOpened()===!1?0:1)}}function ql(n,i){n&1&&(Sh(0,Vl,2,1),aw(1,0,yl),lw())}function jl(n,i){n&1&&(Oi$3(0,`button`,14),Hh(1,`mat-icon`,33),yl$1()),n&2&&Vh(`dialogLink`,fb(1,No))}function Hl(n,i){if(n&1){let t=Tw();Oi$3(0,`section`,5)(1,`mat-toolbar`,8)(2,`h1`),El$1(3),nb(4),gb(5,`taskState`),Dl$1(),nb(6,` (`),Hh(7,`duration`,9),gb(8,`map`),nb(9,`) `),yl$1(),Oi$3(10,`button`,10,0),qh(`click`,function(){nd(t);let a=_w();return rd(a.toggleFilter())})(`pointerenter`,function(){nd(t);let a=_w();return rd(a.filterTogglePointed.set(!0))})(`pointerleave`,function(){nd(t);let a=_w();return rd(a.filterTogglePointed.set(!1))}),Hh(12,`mat-icon`,11),yl$1()(),Sh(13,Nl,1,6),aw(14,13,kl),lw(),uw(10),Oi$3(16,`div`,12,1),fw(18,Rl,4,6,`cdk-virtual-scroll-viewport`,13)(19,ql,3,0),yl$1(),fw(20,jl,2,2,`button`,14),yl$1()}if(n&2){let t=_w();xI(),Vh(`syncWidthTo`,t.viewport()),xI(3),wl(` `,yb(5,6,t.state()),` `),xI(3),Vh(`value`,vb(8,8,i,t.tasksDuration)),xI(7),cw(t.searchOpened()),xI(4),hw(t.listTasks().length?18:19),xI(2),hw(t.listTasks().length?20:-1)}}var Ul=100;var Wl=n=>new Promise(i=>setTimeout(i,n));var Zl=()=>new Promise(n=>requestAnimationFrame(()=>n()));var Io=(()=>{class n$1{store=E(Wl$1);nameSearch=E(li);router=E(q$1);routedDialogs=E(Mo$1);viewport=hj(Ys$1);injector=E(ee);state=pj(void 0,{transform:In});search=pj();from=pj();to=pj();durationSort=pj();decodedFilterParams=sn$1(()=>wn({search:this.search(),from:this.from(),to:this.to(),durationSort:this.durationSort()}));listSearch=Tj(()=>this.decodedFilterParams().search,(t,e)=>!t||e.status===`error`||!e.value?void 0:Wl(Ul));taskFilterParams=sn$1(()=>{let a=this.decodedFilterParams(),{search:t}=a,e=n(a,[`search`]);return m$1(l({},e),{state:this.state()})},{equal:lr$1});nameMatches=ni$1(void 0);currentTasks=sn$1(()=>pl$1(this.taskFilterParams(),this.store.allTasks(),this.nameMatches()));listedTasks=Tj(()=>this.currentTasks(),Zl);listTasks=sn$1(()=>this.listedTasks.value()??[]);chartDays=sn$1(()=>Pn(this.store.allTasks()));chartModel=sn$1(()=>({days:this.chartDays(),allTasks:this.store.allTasks(),current:new Set(this.currentTasks().map(t=>t.id))}));filterRange=sn$1(()=>[this.decodedFilterParams().from??null,this.decodedFilterParams().to??null]);filterPresent=sn$1(()=>!!Object.keys(this.decodedFilterParams()).length);filterToggles=ni$1(void 0);searchOpened=sn$1(()=>{let t=this.filterPresent(),e=this.filterToggles();return e!==void 0?e:t});filterTogglePointed=ni$1(!1);hoveredBar=ni$1(null);chartHints=sn$1(()=>{let t=this.searchOpened()?this.hoveredBar():null;if(!t)return null;let e=t.size===`hour`?`at ${D(t.bar.start)}`:`on ${$$1(t.bar.start)}`;return new Map([...t.bar.tasks].map(([a,r])=>[a,`${h(r)} ${e}`]))});openTask=ni$1(void 0);currentTaskIndex=sn$1(()=>{let t=this.openTask()?.taskId();return t?this.listTasks().findIndex(e=>e.id===t):-1});isCurrentTaskOpened=sn$1(()=>!!this.openTask());focusedTaskId=ni$1(void 0);pointedTaskId=ni$1(void 0);chartHighlightedTask=sn$1(()=>this.pointedTaskId()??this.focusedTaskId()??this.openTask()?.taskId());filterChart=Ig({source:()=>this.searchOpened()||this.filterTogglePointed()?{model:this.chartModel(),highlighted:this.chartHighlightedTask()}:void 0,computation:(t,e)=>t??e?.value??{model:Tl$1(this.chartModel)}});constructor(){ba(()=>{this.searchOpened()?this.nameSearch.prepare(this.store.allTasks()).catch(t=>console.error(t)):this.nameSearch.release().catch(t=>console.error(t))}),ba(t=>{let e=(this.listSearch.value()??``).trim(),a=this.store.allTasks();if(!e)return void this.nameMatches.set(void 0);let r=!0;t(()=>r=!1),this.nameSearch.search(e,a).then(o=>r&&this.nameMatches.set(o),o=>console.error(o))}),Nr$1([{hotkey:`A`,callback:()=>this.routedDialogs.navigate([`tasks`,`create`]),options:{meta:{name:`Add task`,group:`General`}}},{hotkey:`J`,callback:()=>this.openAdjacentTask(1),options:{meta:{name:`Next/prev task`,group:`Navigation`}}},{hotkey:`K`,callback:()=>this.openAdjacentTask(-1),options:{meta:{name:`Next/prev task`,group:`Navigation`}}},{hotkey:Yi$1,callback:()=>this.toggleFilter(),options:{meta:{name:`Toggle search`,group:`General`}}}]),Dj({earlyRead:()=>{this.searchOpened(),this.viewport()?.checkViewportSize()}}),ba(()=>{this.listTasks(),dI({read:()=>{this.viewport()?.scrollToIndex(0)}},{injector:this.injector})})}taskDuration=Ba;taskColor=En;tasksDuration=fl$1;taskState=_;isTaskRunning=mn;taskId=(t,e)=>e.id;openAdjacentTask(t){let e=this.state(),a=this.currentTasks(),r=a.findIndex(h=>h.id===this.openTask()?.taskId()),o=a.length,c=o?a[((r<0?t>0?-1:0:r)+t+o)%o]?.id:null;e&&c&&this.router.navigate([e,c],{queryParamsHandling:`merge`})}toggleFilter(t){this.filterToggles.update(()=>t??!this.searchOpened())}onDrop({item:{data:[t,e]}},a){t&&e&&this.store.moveSessionToTask(e,a.id,t)}static ɵfac=function(e){return new(e||n$1)};static ɵcmp=dD({type:n$1,selectors:[[`screen-tasks`]],viewQuery:function(e,a){e&1&&Yh(a.viewport,Ys$1,5),e&2&&Ow()},inputs:{state:[1,`state`],search:[1,`search`],from:[1,`from`],to:[1,`to`],durationSort:[1,`durationSort`]},decls:4,vars:5,consts:[[`toggle`,``],[`list`,``],[`scroll`,``],[`rla`,`routerLinkActive`],[1,`container`],[1,`tasks`],[1,`task`],[3,`activate`,`deactivate`],[3,`syncWidthTo`],[`data-e2e`,`screen-tasks__total`,1,`state-duration`,3,`value`],[`mat-icon-button`,``,`matTooltip`,`Toggle filter panel`,`data-e2e`,`screen-tasks__button-toggle-filter`,3,`click`,`pointerenter`,`pointerleave`],[`svgIcon`,`filter_list`],[1,`list`],[3,`itemSize`,`scrollToIndex`,`checkViewportSizeWhenValueChanges`],[`mat-fab`,``,`color`,`accent`,`data-e2e`,`button-add-task`,`matTooltip`,`Create a task`,3,`dialogLink`],[3,`keyup.esc`,`hoveredBarChange`,`opened`,`list`,`chartModel`,`chartHighlightedTask`,`filterRange`,`decodedFilterParams`],[`mat-list-item`,``,`cdkDropList`,``,`data-e2e`,`screen-tasks__task-item`,`routerLinkActive`,``,`queryParamsHandling`,`merge`,3,`activated`,`routerLink`,`chart-highlighted`,`chart-dimmed`,`cdkDropListDropped`,`focusin`,`focusout`,`pointerenter`,`pointerleave`,4,`cdkVirtualFor`,`cdkVirtualForOf`,`cdkVirtualForTrackBy`,`cdkVirtualForTypes`],[`mat-list-item`,``,`cdkDropList`,``,`data-e2e`,`screen-tasks__task-item`,`routerLinkActive`,``,`queryParamsHandling`,`merge`,3,`cdkDropListDropped`,`focusin`,`focusout`,`pointerenter`,`pointerleave`,`activated`,`routerLink`],[`data-e2e`,`screen-tasks__task-state-icon`,`matListItemIcon`,``,3,`svgIcon`],[`matListItemTitle`,``,1,`item-title`],[1,`name-cell`],[`data-e2e`,`screen-tasks__task-color`,1,`task-color`,3,`background`],[`data-e2e`,`screen-tasks__task-name`,1,`name`],[`data-e2e`,`screen-tasks__task-chart-hint`,1,`chart-hint`],[`data-e2e`,`screen-tasks__task-duration`,3,`value`],[`matListItemMeta`,``,3,`task`],[`data-e2e`,`screen-tasks__task-color`,1,`task-color`],[`src`,`assets/favicon.svg`,`alt`,`Timer`,`illustration`,``],[`title`,``],[`subtitle`,``],[`mat-flat-button`,``,`type`,`button`,`queryParamsHandling`,`preserve`,`data-e2e`,`screen-tasks__button-add-task-empty-state`,1,`tertiary-button`,3,`routerLink`],[`color`,`accent`,`illustration`,``,`svgIcon`,`search`],[`mat-flat-button`,``,`type`,`button`,3,`click`],[`svgIcon`,`add`]],template:function(e,a){if(e&1&&(Oi$3(0,`div`,4),fw(1,Hl,21,11,`section`,5),Oi$3(2,`section`,6)(3,`router-outlet`,7),qh(`activate`,function(o){return a.openTask.set(o)})(`deactivate`,function(){return a.openTask.set(void 0)}),yl$1()()()),e&2){let r;eg(`task-opened`,a.isCurrentTaskOpened()),xI(),hw((r=a.currentTasks())?1:-1,r),xI(),eg(`task-hidden`,!a.isCurrentTaskOpened())}},dependencies:[Nl$1,fe$1,un,Ea,Ti,js$1,Xs,Ys$1,di,ue,lc,Zg,oi,Ki,$i,Qi,Bt,Xt,pi,ri,ai,To,Mo,Do,Fo$1,gi,me,Vt,Oo],styles:[`[_nghost-%COMP%]{display:contents}.container[_ngcontent-%COMP%]{display:grid;grid-template-rows:1fr;flex:1;--%NS%fab-offset: 1rem}@media(min-width:900px){.container[_ngcontent-%COMP%]:not(.task-opened){grid-template-areas:"left tasks right";grid-template-columns:1fr 50% 1fr}.container.task-opened[_ngcontent-%COMP%]{grid-template-areas:"tasks task";grid-template-columns:1fr 1fr}}@media(max-width:900px){.container[_ngcontent-%COMP%]{grid-template-columns:[tasks-start task-start] 1fr;grid-template-rows:[tasks-start task-start] 1fr}.container[_ngcontent-%COMP%]   .task[_ngcontent-%COMP%]{z-index:1}}mat-icon.running[_ngcontent-%COMP%]{background:var(--%NS%timer-logo-color)!important;color:var(--%NS%mat-app-background-color)!important;border-radius:100%}[matlistitemtitle][_ngcontent-%COMP%]{display:grid;grid-template-columns:1fr auto}.name-cell[_ngcontent-%COMP%]{display:flex;align-items:baseline;gap:10px;min-width:0}.name[_ngcontent-%COMP%]{overflow:hidden;text-overflow:ellipsis}.task-color[_ngcontent-%COMP%]{flex:none;width:10px;height:10px;border-radius:50%;align-self:center}.chart-hint[_ngcontent-%COMP%]{flex:none;font-size:13px;opacity:.7}.chart-highlighted[_ngcontent-%COMP%]{background:color-mix(in srgb,var(--%NS%timer-logo-color) 16%,transparent)}.chart-dimmed[_ngcontent-%COMP%]{opacity:.45}.tasks[_ngcontent-%COMP%]{grid-area:tasks;position:relative;max-height:100vh;display:flex;flex-direction:column;overflow:clip;view-transition-name:task-list}.task[_ngcontent-%COMP%]{grid-area:task;display:flex;flex-direction:column;overflow:hidden;view-transition-name:task-panel}.tasks[_ngcontent-%COMP%], .task[_ngcontent-%COMP%]{background-color:var(--%NS%mat-sidenav-content-background-color, var(--%NS%mat-sys-background))}.task.task-hidden[_ngcontent-%COMP%]{display:none}mat-toolbar[_ngcontent-%COMP%]{flex:0 0 auto}.list[_ngcontent-%COMP%]{flex:1;min-height:0;display:flex;flex-direction:column;position:relative;z-index:1;background-color:inherit}[mat-fab][_ngcontent-%COMP%]{position:absolute;z-index:1;bottom:var(--%NS%fab-offset);right:var(--%NS%fab-offset);left:50%}h1[_ngcontent-%COMP%]{width:100%}.search-form[_ngcontent-%COMP%], h1[_ngcontent-%COMP%]{display:flex;align-items:center}.range-filter[_ngcontent-%COMP%]{margin-left:auto;flex:0 0 42.5px}.search-form[_ngcontent-%COMP%]{margin-left:auto}.state-duration[_ngcontent-%COMP%]{position:relative;top:1px}.filter-trigger-icon[_ngcontent-%COMP%]{position:relative;top:3px}cdk-virtual-scroll-viewport[_ngcontent-%COMP%]{flex:1}empty-state[_ngcontent-%COMP%]{margin:auto}.cdk-drop-list-dragging[_ngcontent-%COMP%]{position:relative}.cdk-drop-list-dragging[_ngcontent-%COMP%]:after{display:block;content:"";position:absolute;inset:0;border:dotted 2px grey}.item-content[_ngcontent-%COMP%]{display:flex;flex-direction:row;align-items:center}mat-nav-list[_ngcontent-%COMP%]{padding:0}.item-title[_ngcontent-%COMP%]{position:relative;top:1px}
/*# sourceMappingURL=screen-tasks-BGER2REV.css.map */`]})}return n$1})();({production:!1}).production;`Temporal`in globalThis||await import(`./chunk-BXFosEFK.js`).catch(en);fl$2(Br,{providers:[Eb(),uy(),{provide:Je,useClass:si},_j(ko),Ta([{path:``,redirectTo:`active`,pathMatch:`full`},{path:`:state`,component:Io,canActivate:[Vr],children:[{path:`:taskId`,component:Co,canActivate:[qr,Hr],canDeactivate:[Ur],runGuardsAndResolvers:`always`}]}],La()),Ol$1([{path:`tasks`,children:[{path:`create`,loadComponent:()=>import(`./chunk-tEzZW05r.js`)},{path:`:taskId`,children:[{path:`rename`,loadComponent:()=>import(`./chunk-N1i9-Ez7.js`)},{path:`sessions/:sessionIndex`,children:[{path:`split`,loadComponent:()=>import(`./chunk-8myhsR_z.js`)},{path:`edit`,loadComponent:()=>import(`./chunk-CzWAwtWs.js`)}]}]}]},{path:`help`,loadComponent:()=>import(`./chunk-DZmvdBir.js`)},{path:`help/:tab`,loadComponent:()=>import(`./chunk-DZmvdBir.js`)}]),{provide:tc,useFactory(){return{width:`600px`,autoFocus:!0}}},{provide:Nt,useValue:{disableTooltipInteractivity:!0}},nr(`ngsw-worker.js`,{enabled:!Cj(),registrationStrategy:`registerWhenStable:30000`}),fs(),{provide:cl$1,multi:!0,useFactory:()=>{let n=E(Li),i=E(se),t=E(Qt);return()=>{n.isEnabled&&(jg(y(60)).pipe(hi$1(i)).subscribe(()=>n.checkForUpdate()),n.versionUpdates.pipe(hi$1(i)).subscribe(e=>{e.type===`VERSION_READY`&&t.open(`New version available`,`Reload`).onAction().subscribe(()=>{location.reload()})}))}}},{provide:cl$1,multi:!0,useFactory:()=>{let n=E(Dt),i=E(Qi$1);return()=>{for(let[t,e]of Object.entries(co))n.addSvgIconLiteral(t,i.bypassSecurityTrustHtml(e))}}}]}).catch(en);
//# debugId=958218be-cb57-5392-b172-846b11f232ab
//# sourceMappingURL=main-GNXZO6WE.js.map