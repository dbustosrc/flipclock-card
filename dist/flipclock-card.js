const t=globalThis,e=t.ShadowRoot&&(void 0===t.ShadyCSS||t.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,i=Symbol(),s=new WeakMap;let o=class{constructor(t,e,s){if(this._$cssResult$=!0,s!==i)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o;const i=this.t;if(e&&void 0===t){const e=void 0!==i&&1===i.length;e&&(t=s.get(i)),void 0===t&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),e&&s.set(i,t))}return t}toString(){return this.cssText}};const n=(t,...e)=>{const s=1===t.length?t[0]:e.reduce((e,i,s)=>e+(t=>{if(!0===t._$cssResult$)return t.cssText;if("number"==typeof t)return t;throw Error("Value passed to 'css' function must be a 'css' function result: "+t+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+t[s+1],t[0]);return new o(s,t,i)},r=e?t=>t:t=>t instanceof CSSStyleSheet?(t=>{let e="";for(const i of t.cssRules)e+=i.cssText;return(t=>new o("string"==typeof t?t:t+"",void 0,i))(e)})(t):t,{is:a,defineProperty:c,getOwnPropertyDescriptor:l,getOwnPropertyNames:h,getOwnPropertySymbols:d,getPrototypeOf:p}=Object,u=globalThis,f=u.trustedTypes,m=f?f.emptyScript:"",_=u.reactiveElementPolyfillSupport,g=(t,e)=>t,v={toAttribute(t,e){switch(e){case Boolean:t=t?m:null;break;case Object:case Array:t=null==t?t:JSON.stringify(t)}return t},fromAttribute(t,e){let i=t;switch(e){case Boolean:i=null!==t;break;case Number:i=null===t?null:Number(t);break;case Object:case Array:try{i=JSON.parse(t)}catch(t){i=null}}return i}},$=(t,e)=>!a(t,e),y={attribute:!0,type:String,converter:v,reflect:!1,useDefault:!1,hasChanged:$};Symbol.metadata??=Symbol("metadata"),u.litPropertyMetadata??=new WeakMap;let w=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=y){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){const i=Symbol(),s=this.getPropertyDescriptor(t,i,e);void 0!==s&&c(this.prototype,t,s)}}static getPropertyDescriptor(t,e,i){const{get:s,set:o}=l(this.prototype,t)??{get(){return this[e]},set(t){this[e]=t}};return{get:s,set(e){const n=s?.call(this);o?.call(this,e),this.requestUpdate(t,n,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??y}static _$Ei(){if(this.hasOwnProperty(g("elementProperties")))return;const t=p(this);t.finalize(),void 0!==t.l&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(g("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(g("properties"))){const t=this.properties,e=[...h(t),...d(t)];for(const i of e)this.createProperty(i,t[i])}const t=this[Symbol.metadata];if(null!==t){const e=litPropertyMetadata.get(t);if(void 0!==e)for(const[t,i]of e)this.elementProperties.set(t,i)}this._$Eh=new Map;for(const[t,e]of this.elementProperties){const i=this._$Eu(t,e);void 0!==i&&this._$Eh.set(i,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){const e=[];if(Array.isArray(t)){const i=new Set(t.flat(1/0).reverse());for(const t of i)e.unshift(r(t))}else void 0!==t&&e.push(r(t));return e}static _$Eu(t,e){const i=e.attribute;return!1===i?void 0:"string"==typeof i?i:"string"==typeof t?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),void 0!==this.renderRoot&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){const t=new Map,e=this.constructor.elementProperties;for(const i of e.keys())this.hasOwnProperty(i)&&(t.set(i,this[i]),delete this[i]);t.size>0&&(this._$Ep=t)}createRenderRoot(){const i=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((i,s)=>{if(e)i.adoptedStyleSheets=s.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(const e of s){const s=document.createElement("style"),o=t.litNonce;void 0!==o&&s.setAttribute("nonce",o),s.textContent=e.cssText,i.appendChild(s)}})(i,this.constructor.elementStyles),i}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,i){this._$AK(t,i)}_$ET(t,e){const i=this.constructor.elementProperties.get(t),s=this.constructor._$Eu(t,i);if(void 0!==s&&!0===i.reflect){const o=(void 0!==i.converter?.toAttribute?i.converter:v).toAttribute(e,i.type);this._$Em=t,null==o?this.removeAttribute(s):this.setAttribute(s,o),this._$Em=null}}_$AK(t,e){const i=this.constructor,s=i._$Eh.get(t);if(void 0!==s&&this._$Em!==s){const t=i.getPropertyOptions(s),o="function"==typeof t.converter?{fromAttribute:t.converter}:void 0!==t.converter?.fromAttribute?t.converter:v;this._$Em=s;const n=o.fromAttribute(e,t.type);this[s]=n??this._$Ej?.get(s)??n,this._$Em=null}}requestUpdate(t,e,i,s=!1,o){if(void 0!==t){const n=this.constructor;if(!1===s&&(o=this[t]),i??=n.getPropertyOptions(t),!((i.hasChanged??$)(o,e)||i.useDefault&&i.reflect&&o===this._$Ej?.get(t)&&!this.hasAttribute(n._$Eu(t,i))))return;this.C(t,e,i)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(t,e,{useDefault:i,reflect:s,wrapped:o},n){i&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,n??e??this[t]),!0!==o||void 0!==n)||(this._$AL.has(t)||(this.hasUpdated||i||(e=void 0),this._$AL.set(t,e)),!0===s&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}const t=this.scheduleUpdate();return null!=t&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[t,e]of this._$Ep)this[t]=e;this._$Ep=void 0}const t=this.constructor.elementProperties;if(t.size>0)for(const[e,i]of t){const{wrapped:t}=i,s=this[e];!0!==t||this._$AL.has(e)||void 0===s||this.C(e,void 0,i,s)}}let t=!1;const e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(e)):this._$EM()}catch(e){throw t=!1,this._$EM(),e}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(t){}firstUpdated(t){}};w.elementStyles=[],w.shadowRootOptions={mode:"open"},w[g("elementProperties")]=new Map,w[g("finalized")]=new Map,_?.({ReactiveElement:w}),(u.reactiveElementVersions??=[]).push("2.1.2");const A=globalThis,b=t=>t,S=A.trustedTypes,E=S?S.createPolicy("lit-html",{createHTML:t=>t}):void 0,k="$lit$",x=`lit$${Math.random().toFixed(9).slice(2)}$`,C="?"+x,T=`<${C}>`,P=document,z=()=>P.createComment(""),U=t=>null===t||"object"!=typeof t&&"function"!=typeof t,N=Array.isArray,H="[ \t\n\f\r]",M=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,O=/-->/g,R=/>/g,D=RegExp(`>|${H}(?:([^\\s"'>=/]+)(${H}*=${H}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),I=/'/g,L=/"/g,j=/^(?:script|style|textarea|title)$/i,B=(t=>(e,...i)=>({_$litType$:t,strings:e,values:i}))(1),F=Symbol.for("lit-noChange"),V=Symbol.for("lit-nothing"),q=new WeakMap,W=P.createTreeWalker(P,129);function X(t,e){if(!N(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==E?E.createHTML(e):e}const G=(t,e)=>{const i=t.length-1,s=[];let o,n=2===e?"<svg>":3===e?"<math>":"",r=M;for(let e=0;e<i;e++){const i=t[e];let a,c,l=-1,h=0;for(;h<i.length&&(r.lastIndex=h,c=r.exec(i),null!==c);)h=r.lastIndex,r===M?"!--"===c[1]?r=O:void 0!==c[1]?r=R:void 0!==c[2]?(j.test(c[2])&&(o=RegExp("</"+c[2],"g")),r=D):void 0!==c[3]&&(r=D):r===D?">"===c[0]?(r=o??M,l=-1):void 0===c[1]?l=-2:(l=r.lastIndex-c[2].length,a=c[1],r=void 0===c[3]?D:'"'===c[3]?L:I):r===L||r===I?r=D:r===O||r===R?r=M:(r=D,o=void 0);const d=r===D&&t[e+1].startsWith("/>")?" ":"";n+=r===M?i+T:l>=0?(s.push(a),i.slice(0,l)+k+i.slice(l)+x+d):i+x+(-2===l?e:d)}return[X(t,n+(t[i]||"<?>")+(2===e?"</svg>":3===e?"</math>":"")),s]};class K{constructor({strings:t,_$litType$:e},i){let s;this.parts=[];let o=0,n=0;const r=t.length-1,a=this.parts,[c,l]=G(t,e);if(this.el=K.createElement(c,i),W.currentNode=this.el.content,2===e||3===e){const t=this.el.content.firstChild;t.replaceWith(...t.childNodes)}for(;null!==(s=W.nextNode())&&a.length<r;){if(1===s.nodeType){if(s.hasAttributes())for(const t of s.getAttributeNames())if(t.endsWith(k)){const e=l[n++],i=s.getAttribute(t).split(x),r=/([.?@])?(.*)/.exec(e);a.push({type:1,index:o,name:r[2],strings:i,ctor:"."===r[1]?tt:"?"===r[1]?et:"@"===r[1]?it:Q}),s.removeAttribute(t)}else t.startsWith(x)&&(a.push({type:6,index:o}),s.removeAttribute(t));if(j.test(s.tagName)){const t=s.textContent.split(x),e=t.length-1;if(e>0){s.textContent=S?S.emptyScript:"";for(let i=0;i<e;i++)s.append(t[i],z()),W.nextNode(),a.push({type:2,index:++o});s.append(t[e],z())}}}else if(8===s.nodeType)if(s.data===C)a.push({type:2,index:o});else{let t=-1;for(;-1!==(t=s.data.indexOf(x,t+1));)a.push({type:7,index:o}),t+=x.length-1}o++}}static createElement(t,e){const i=P.createElement("template");return i.innerHTML=t,i}}function Z(t,e,i=t,s){if(e===F)return e;let o=void 0!==s?i._$Co?.[s]:i._$Cl;const n=U(e)?void 0:e._$litDirective$;return o?.constructor!==n&&(o?._$AO?.(!1),void 0===n?o=void 0:(o=new n(t),o._$AT(t,i,s)),void 0!==s?(i._$Co??=[])[s]=o:i._$Cl=o),void 0!==o&&(e=Z(t,o._$AS(t,e.values),o,s)),e}class J{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:e},parts:i}=this._$AD,s=(t?.creationScope??P).importNode(e,!0);W.currentNode=s;let o=W.nextNode(),n=0,r=0,a=i[0];for(;void 0!==a;){if(n===a.index){let e;2===a.type?e=new Y(o,o.nextSibling,this,t):1===a.type?e=new a.ctor(o,a.name,a.strings,this,t):6===a.type&&(e=new st(o,this,t)),this._$AV.push(e),a=i[++r]}n!==a?.index&&(o=W.nextNode(),n++)}return W.currentNode=P,s}p(t){let e=0;for(const i of this._$AV)void 0!==i&&(void 0!==i.strings?(i._$AI(t,i,e),e+=i.strings.length-2):i._$AI(t[e])),e++}}class Y{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,i,s){this.type=2,this._$AH=V,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=i,this.options=s,this._$Cv=s?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode;const e=this._$AM;return void 0!==e&&11===t?.nodeType&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=Z(this,t,e),U(t)?t===V||null==t||""===t?(this._$AH!==V&&this._$AR(),this._$AH=V):t!==this._$AH&&t!==F&&this._(t):void 0!==t._$litType$?this.$(t):void 0!==t.nodeType?this.T(t):(t=>N(t)||"function"==typeof t?.[Symbol.iterator])(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==V&&U(this._$AH)?this._$AA.nextSibling.data=t:this.T(P.createTextNode(t)),this._$AH=t}$(t){const{values:e,_$litType$:i}=t,s="number"==typeof i?this._$AC(t):(void 0===i.el&&(i.el=K.createElement(X(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===s)this._$AH.p(e);else{const t=new J(s,this),i=t.u(this.options);t.p(e),this.T(i),this._$AH=t}}_$AC(t){let e=q.get(t.strings);return void 0===e&&q.set(t.strings,e=new K(t)),e}k(t){N(this._$AH)||(this._$AH=[],this._$AR());const e=this._$AH;let i,s=0;for(const o of t)s===e.length?e.push(i=new Y(this.O(z()),this.O(z()),this,this.options)):i=e[s],i._$AI(o),s++;s<e.length&&(this._$AR(i&&i._$AB.nextSibling,s),e.length=s)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){const e=b(t).nextSibling;b(t).remove(),t=e}}setConnected(t){void 0===this._$AM&&(this._$Cv=t,this._$AP?.(t))}}class Q{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,i,s,o){this.type=1,this._$AH=V,this._$AN=void 0,this.element=t,this.name=e,this._$AM=s,this.options=o,i.length>2||""!==i[0]||""!==i[1]?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=V}_$AI(t,e=this,i,s){const o=this.strings;let n=!1;if(void 0===o)t=Z(this,t,e,0),n=!U(t)||t!==this._$AH&&t!==F,n&&(this._$AH=t);else{const s=t;let r,a;for(t=o[0],r=0;r<o.length-1;r++)a=Z(this,s[i+r],e,r),a===F&&(a=this._$AH[r]),n||=!U(a)||a!==this._$AH[r],a===V?t=V:t!==V&&(t+=(a??"")+o[r+1]),this._$AH[r]=a}n&&!s&&this.j(t)}j(t){t===V?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}}class tt extends Q{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===V?void 0:t}}class et extends Q{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==V)}}class it extends Q{constructor(t,e,i,s,o){super(t,e,i,s,o),this.type=5}_$AI(t,e=this){if((t=Z(this,t,e,0)??V)===F)return;const i=this._$AH,s=t===V&&i!==V||t.capture!==i.capture||t.once!==i.once||t.passive!==i.passive,o=t!==V&&(i===V||s);s&&this.element.removeEventListener(this.name,this,i),o&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}}class st{constructor(t,e,i){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(t){Z(this,t)}}const ot=A.litHtmlPolyfillSupport;ot?.(K,Y),(A.litHtmlVersions??=[]).push("3.3.3");const nt=globalThis;class rt extends w{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){const e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=((t,e,i)=>{const s=i?.renderBefore??e;let o=s._$litPart$;if(void 0===o){const t=i?.renderBefore??null;s._$litPart$=o=new Y(e.insertBefore(z(),t),t,void 0,i??{})}return o._$AI(t),o})(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return F}}rt._$litElement$=!0,rt.finalized=!0,nt.litElementHydrateSupport?.({LitElement:rt});const at=nt.litElementPolyfillSupport;at?.({LitElement:rt}),(nt.litElementVersions??=[]).push("4.2.2");const ct={weekday:"long",day:"numeric",month:"long",year:"numeric"};function lt(t){return"string"==typeof t?{id:t,title:t}:{id:t.id,title:t.title??t.id}}function ht(t){return String(t).padStart(2,"0")}class dt extends rt{static properties={value:{type:String},shouldAnimate:{type:Boolean},_flipping:{state:!0}};static styles=n`
    :host {
      display: inline-block;
      width: var(--flipclock-digit-width, 4.15em);
      height: var(--flipclock-digit-height, 5.8em);
      perspective: 18em;
      contain: layout paint style;
    }

    .digit {
      position: relative;
      width: 100%;
      height: 100%;
      color: var(--flipclock-face-color, var(--primary-text-color, #202124));
      filter: drop-shadow(var(--flipclock-digit-shadow, 0 0.18em 0.24em rgba(0, 0, 0, 0.22)));
      font-family: var(--flipclock-font-family, "Arial Narrow", "Roboto Condensed", Arial, sans-serif);
      font-variant-numeric: tabular-nums;
      font-weight: var(--flipclock-font-weight, 600);
      transform-style: preserve-3d;
    }

    .half {
      position: absolute;
      left: 0;
      width: 100%;
      height: 50%;
      overflow: hidden;
      background: var(
        --flipclock-face-background,
        var(--secondary-background-color, var(--card-background-color, #eceff1))
      );
      box-sizing: border-box;
    }

    .top {
      top: 0;
      border-radius: var(--flipclock-face-radius, 0.34em) var(--flipclock-face-radius, 0.34em) 0 0;
      border-bottom: 1px solid var(--flipclock-divider-color, var(--divider-color, rgba(127, 127, 127, 0.45)));
    }

    .bottom {
      bottom: 0;
      border-radius: 0 0 var(--flipclock-face-radius, 0.34em) var(--flipclock-face-radius, 0.34em);
      border-top: 1px solid var(--flipclock-divider-color, var(--divider-color, rgba(127, 127, 127, 0.45)));
      filter: brightness(0.97);
    }

    .value {
      position: absolute;
      left: 0;
      display: flex;
      width: 100%;
      /*
       * Each face is half the digit height, so 200% reconstructs the full
       * face without resolving an em length against this element's much
       * larger digit font size.
       */
      height: 200%;
      align-items: center;
      justify-content: center;
      box-sizing: border-box;
      font-size: var(--flipclock-digit-font-size, 4.7em);
      line-height: 1;
      user-select: none;
    }

    .top .value {
      top: 0;
    }

    .bottom .value {
      bottom: 0;
    }

    .flip-top {
      z-index: 3;
      transform-origin: center bottom;
      backface-visibility: hidden;
      animation: fold-up var(--flipclock-animation-duration, 600ms) cubic-bezier(0.37, 0.01, 0.94, 0.35) both;
    }

    .flip-bottom {
      z-index: 4;
      transform: rotateX(90deg);
      transform-origin: center top;
      backface-visibility: hidden;
      animation: fold-down var(--flipclock-animation-duration, 600ms) cubic-bezier(0.15, 0.45, 0.28, 1) both;
    }

    .flip-top::after,
    .flip-bottom::after {
      position: absolute;
      inset: 0;
      background: rgba(0, 0, 0, 0.24);
      content: "";
      pointer-events: none;
    }

    .flip-top::after {
      animation: shade-in var(--flipclock-animation-duration, 600ms) linear both;
    }

    .flip-bottom::after {
      animation: shade-out var(--flipclock-animation-duration, 600ms) linear both;
    }

    @keyframes fold-up {
      0%, 49.9% {
        transform: rotateX(0deg);
      }
      50%, 100% {
        transform: rotateX(-90deg);
      }
    }

    @keyframes fold-down {
      0%, 49.9% {
        transform: rotateX(90deg);
      }
      50%, 100% {
        transform: rotateX(0deg);
      }
    }

    @keyframes shade-in {
      0% { opacity: 0; }
      50%, 100% { opacity: 0.42; }
    }

    @keyframes shade-out {
      0%, 50% { opacity: 0.42; }
      100% { opacity: 0; }
    }

    @media (prefers-reduced-motion: reduce) {
      .flip-top,
      .flip-bottom,
      .flip-top::after,
      .flip-bottom::after {
        animation: none;
      }
    }
  `;_previous="0";_finishTimer;constructor(){super(),this.value="0",this.shouldAnimate=!0,this._flipping=!1}willUpdate(t){if(!t.has("value"))return;const e=t.get("value"),i="undefined"!=typeof window&&window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;"string"==typeof e&&e!==this.value&&this.shouldAnimate&&!i?(this._previous=e,this._flipping=!0,this._clearFinishTimer(),this._finishTimer=window.setTimeout(()=>{this._flipping=!1,this._finishTimer=void 0},680)):(this._previous=this.value,this._flipping=!1,this._clearFinishTimer())}disconnectedCallback(){this._clearFinishTimer(),super.disconnectedCallback()}render(){const t=this._flipping?this._previous:this.value;return B`
      <div class="digit" aria-hidden="true">
        <div class="half top"><span class="value">${this.value}</span></div>
        <div class="half bottom"><span class="value">${t}</span></div>
        ${this._flipping?B`
              <div class="half top flip-top"><span class="value">${this._previous}</span></div>
              <div class="half bottom flip-bottom"><span class="value">${this.value}</span></div>
            `:null}
      </div>
    `}_clearFinishTimer(){void 0!==this._finishTimer&&(window.clearTimeout(this._finishTimer),this._finishTimer=void 0)}}customElements.get("ha-flipclock-digit")||customElements.define("ha-flipclock-digit",dt);const pt=n`
  :host {
    display: block;
    color: var(--primary-text-color, #202124);
  }

  ha-card {
    display: block;
    overflow: hidden;
    background: var(--ha-card-background, var(--card-background-color, #fff));
    color: var(--primary-text-color, #202124);
  }

  .fc-content {
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: var(--flipclock-card-padding, 16px);
    gap: var(--flipclock-content-gap, 10px);
  }

  .fc-header {
    width: 100%;
    color: var(--ha-card-header-color, var(--primary-text-color, #202124));
    font-size: var(--ha-card-header-font-size, 24px);
    font-weight: 500;
    line-height: 1.25;
  }

  .fc-time {
    display: flex;
    max-width: 100%;
    align-items: center;
    justify-content: center;
  }

  .flip-clock {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: var(--flipclock-digit-gap, 0.32em);
    font-size: clamp(9px, 2.7vw, 16px);
  }

  .digit-group {
    display: flex;
    gap: var(--flipclock-digit-gap, 0.32em);
  }

  .separator {
    align-self: center;
    margin: 0 0.06em;
    color: var(--flipclock-separator-color, var(--primary-text-color, #202124));
    font-family: var(--flipclock-font-family, "Arial Narrow", "Roboto Condensed", Arial, sans-serif);
    font-size: 4em;
    font-weight: 600;
    line-height: 1;
    opacity: 0.8;
    transform: translateY(-0.06em);
  }

  .period {
    align-self: flex-end;
    margin: 0 0 0.45em 0.18em;
    color: var(--secondary-text-color, #5f6368);
    font-size: 1.1em;
    font-weight: 600;
  }

  .fc-date {
    color: var(--secondary-text-color, #5f6368);
    font-size: var(--flipclock-date-font-size, 1rem);
    line-height: 1.4;
    text-align: center;
  }

  .fc-timezone {
    display: grid;
    width: 100%;
    margin-top: 4px;
    grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
    gap: 8px 16px;
  }

  .timezone-item {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    color: var(--secondary-text-color, #5f6368);
    font-size: 0.9rem;
  }

  .timezone-title {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .timezone-value {
    color: var(--primary-text-color, #202124);
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
  }

  @media (max-width: 420px) {
    .fc-content {
      padding: var(--flipclock-card-padding-compact, 12px);
    }

    .flip-clock {
      font-size: clamp(7px, 2.7vw, 11px);
    }
  }
`;class ut extends rt{static properties={_now:{state:!0},_animateChanges:{state:!0}};static styles=pt;_hass;_config;_scheduler;_lastSyncMs;constructor(){super(),this._now=new Date,this._animateChanges=!1,this._lastSyncMs=this._now.getTime()}_handleVisibilityChange=()=>{"hidden"!==document.visibilityState?this._resyncAfterInterruption():this._clearScheduler()};_resyncAfterInterruption=()=>{this._syncNow(!1),this._scheduleNextTick()};set hass(t){const e=this._locale;this._hass=t,e!==this._locale&&this.requestUpdate()}setConfig(t){const e=this._config?.time.showSeconds;this._config=function(t){if(!t||"object"!=typeof t)throw new Error("Invalid configuration");const e=t.time?.face??"TwentyFourHourClock";if("TwentyFourHourClock"!==e&&"TwelveHourClock"!==e)throw new Error(`Unsupported clock face: ${String(e)}`);return{type:t.type??"custom:flipclock-card",title:t.title??null,time:{face:e,showSeconds:t.time?.showSeconds??!1},date:{hidden:t.date?.hidden??!1,locale:t.date?.locale,format:{...ct,...t.date?.format}},timezones:(t.timezones??[]).map(lt)}}(t),this._syncNow(!1),e!==this._config.time.showSeconds&&this._scheduleNextTick(),this.requestUpdate()}connectedCallback(){super.connectedCallback(),document.addEventListener("visibilitychange",this._handleVisibilityChange),window.addEventListener("focus",this._resyncAfterInterruption),window.addEventListener("pageshow",this._resyncAfterInterruption),this._syncNow(!1),this._scheduleNextTick()}disconnectedCallback(){this._clearScheduler(),document.removeEventListener("visibilitychange",this._handleVisibilityChange),window.removeEventListener("focus",this._resyncAfterInterruption),window.removeEventListener("pageshow",this._resyncAfterInterruption),super.disconnectedCallback()}getCardSize(){return this._config?.timezones.length?4:3}static getStubConfig(){return{type:"custom:flipclock-card",time:{face:"TwentyFourHourClock",showSeconds:!1},date:{hidden:!1}}}render(){if(!this._config)return V;const t=function(t,e,i){const s=t.getHours(),o="TwelveHourClock"===e;return{hours:ht(o?s%12||12:s),minutes:ht(t.getMinutes()),seconds:i?ht(t.getSeconds()):void 0,period:o?s>=12?"PM":"AM":void 0}}(this._now,this._config.time.face,this._config.time.showSeconds),e=[t.hours,t.minutes,t.seconds].filter(Boolean).join(":");return B`
      <ha-card>
        <div class="fc-content">
          ${this._config.title?B`<div class="fc-header">${this._config.title}</div>`:V}
          <div class="fc-time">
            <div class="flip-clock" role="timer" aria-label=${e}>
              ${this._renderDigitGroup(t.hours)}
              <span class="separator" aria-hidden="true">:</span>
              ${this._renderDigitGroup(t.minutes)}
              ${void 0!==t.seconds?B`
                    <span class="separator" aria-hidden="true">:</span>
                    ${this._renderDigitGroup(t.seconds)}
                  `:V}
              ${t.period?B`<span class="period">${t.period}</span>`:V}
            </div>
          </div>
          ${this._renderDate()} ${this._renderTimezones()}
        </div>
      </ha-card>
    `}_renderDigitGroup(t){return B`
      <span class="digit-group">
        ${[...t].map(t=>B`
            <ha-flipclock-digit
              .value=${t}
              .shouldAnimate=${this._animateChanges}
            ></ha-flipclock-digit>
          `)}
      </span>
    `}_renderDate(){return!this._config||this._config.date.hidden?V:B`
      <div class="fc-date">
        ${function(t,e,i){try{return new Intl.DateTimeFormat(e,i).format(t)}catch{return new Intl.DateTimeFormat(void 0,i).format(t)}}(this._now,this._config.date.locale??this._locale,this._config.date.format)}
      </div>
    `}_renderTimezones(){if(!this._config?.timezones.length)return V;const t=this._config.date.locale??this._locale;return B`
      <div class="fc-timezone">
        ${this._config.timezones.map(e=>B`
            <div class="timezone-item">
              <span class="timezone-title">${e.title}</span>
              <span class="timezone-value">
                ${function(t,e,i){try{return new Intl.DateTimeFormat(e,{weekday:"short",hour:"numeric",minute:"2-digit",timeZone:i.id}).format(t)}catch{return"—"}}(this._now,t,e)}
              </span>
            </div>
          `)}
      </div>
    `}get _locale(){return this._config?.date.locale??this._hass?.locale?.language??this._hass?.language}_syncNow(t){const e=Date.now(),i=e-this._lastSyncMs;this._animateChanges=t&&function(t,e){return t>=0&&t<2.5*(e?1e3:6e4)}(i,this._config?.time.showSeconds??!1),this._lastSyncMs=e,this._now=new Date(e)}_scheduleNextTick(){if(this._clearScheduler(),!this.isConnected||"hidden"===document.visibilityState)return;const t=this._config?.time.showSeconds??!1;this._scheduler=window.setTimeout(()=>{this._scheduler=void 0,this._syncNow(!0),this._scheduleNextTick()},function(t,e){const i=e?1e3:6e4;return i-(t%i+i)%i+15}(Date.now(),t))}_clearScheduler(){void 0!==this._scheduler&&(window.clearTimeout(this._scheduler),this._scheduler=void 0)}}customElements.get("flipclock-card")||customElements.define("flipclock-card",ut);console.info("%c FLIPCLOCK-CARD %c 1.0.0 ","color: white; font-weight: 700; background: #455a64; padding: 2px 6px;","color: #202124; font-weight: 700; background: #eceff1; padding: 2px 6px;"),window.customCards=window.customCards??[],window.customCards.push({type:"flipclock-card",name:"Flipclock Card",description:"A theme-aware, drift-resistant flip clock.",preview:!0});
