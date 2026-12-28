import{html,LitElement,nothing}from"lit";var SLOTS=[{id:1529247707,ar:"سيروم بلانتنري بالرمان",en:"Plantnery Pomegranate Serum",box:[11.75,2.6,8.79,8.29],art:[.17,85.25]},{id:641670250,ar:"سيروم د. بونغ بالريتنال",en:"Dr.PONG Retinal-X Serum",box:[38.29,2.6,9.13,8.29],art:[11.76,85.25]},{id:1631293151,ar:"صابونة جام بالأرز والحليب",en:"Jam Rice Milk Soap",box:[65.17,4.2,9.47,6.7],art:[23.35,85.25]},{id:2121903207,ar:"مقشر ليتا للجسم",en:"Lita Body Scrub",box:[3.63,15.1,16.74,9.62],art:[34.94,85.25]},{id:714747925,ar:"كريم اورينتال برنسس للركب والأكواع",en:"Oriental Princess Knee and Elbow Cream",box:[29.5,15.1,8.79,9.62],art:[46.52,85.25]},{id:1112757773,ar:"كريم اورينتال برنسس للبكيني",en:"Oriental Princess Bikini Care Cream",box:[56.55,15.1,8.96,9.62],art:[58.11,85.25]},{id:306153469,ar:"كريم شيروي جلوتا بيري للجسم",en:"Shiroi Gluta Berry Body Cream",box:[3.63,28.39,16.57,10.15],art:[69.7,85.25]},{id:1259070183,ar:"زيت الجسم جوسي",en:"JOSE Body Oil",box:[20.2,28.12,9.3,10.42],art:[81.29,85.25]},{id:1807873993,ar:"كريم الاستحمام سنتيو بالحليب",en:"Scentio Double Milk Bath Cream",box:[47.42,26.53,8.96,12.01],art:[92.87,85.25]},{id:1705353855,ar:"سيروم د. بونغ MC1",en:"Dr.PONG MC1+ Serum",box:[65.34,30.25,9.3,8.29],art:[.17,99.68]},{id:770428615,ar:"كريم اورينتال برنسس للإبط",en:"Oriental Princess Underarm Cream",box:[3.3,42.74,8.28,9.52],art:[11.76,99.68]},{id:1972403925,ar:"ماسك وبدلة كينغ شي للجسم",en:"Qingxi Body Mask",box:[20.71,40.62,25.53,11.64],art:[23.35,99.68]},{id:1002317116,ar:"ماسك فارغر للشعر",en:"Farger Hair Treatment",box:[56.04,40.35,9.64,11.91],art:[34.94,99.68]},{id:1104677124,ar:"صابونة ومقشر جوسي بالقهوة",en:"JOSE Coffee Soap and Scrub",box:[28.66,56.83,10.48,9.46],art:[46.52,99.68]},{id:1798690058,ar:"كريم رابي بالحليب والعسل",en:"Rabye Milk and Honey Cream",box:[47.93,56.83,17.24,9.46],art:[58.11,99.68]}],KEYS=[[83.52,39.87,3.04,2.02],[87.32,39.87,3.04,2.02],[91.12,39.87,3.04,2.02],[83.52,42.34,3.04,2.02],[87.32,42.34,3.04,2.02],[91.12,42.34,3.04,2.02],[83.52,44.82,3.04,2.02],[87.32,44.82,3.04,2.02],[91.12,44.82,3.04,2.02],[83.52,47.29,3.04,2.02],[87.32,47.29,3.04,2.02],[91.12,47.29,3.04,2.02]];import{css}from"lit";var styles=css`
  :host {
    display: block;
  }
  * {
    box-sizing: border-box;
  }
  .stage {
    direction: rtl;
    overflow: hidden;
    padding: 52px 14px;
    background: repeating-linear-gradient(90deg, var(--one) 0 67px, var(--two) 67px 134px);
    color: #523327;
    font-family: inherit;
    line-height: 1.6;
  }
  .stage[dir='ltr'] {
    direction: ltr;
  }
  button,
  a {
    font: inherit;
    color: inherit;
    text-decoration: none;
    cursor: pointer;
    -webkit-tap-highlight-color: transparent;
  }
  button {
    margin: 0;
    padding: 0;
    border: 0;
    background: none;
  }
  :focus-visible {
    outline: 3px solid #523327;
    outline-offset: 2px;
  }
  .title,
  .upper,
  .lower,
  .drop i {
    background-image: var(--picture);
    background-repeat: no-repeat;
  }
  .title {
    width: min(74%, 620px);
    aspect-ratio: 900 / 33;
    margin: 0 auto 40px;
    mix-blend-mode: darken;
    background-size: 213.33% auto;
    background-position: 0 73.54%;
  }
  .row {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 48px;
    max-width: 1060px;
    margin: 0 auto;
  }
  .machine {
    position: relative;
    flex: 0 1 600px;
    min-width: 0;
    width: 100%;
    aspect-ratio: 960 / 1526;
    box-shadow: 0 14px 26px rgb(82 51 39 / 28%);
    direction: ltr;
  }
  .upper,
  .lower {
    position: absolute;
    left: 0;
    width: 100%;
    height: 50.262%;
    background-size: 200% auto;
  }
  .upper {
    top: 0;
    background-position: 0 0;
  }
  .lower {
    bottom: 0;
    background-position: 100% 0;
  }
  .slot,
  .key {
    position: absolute;
    border-radius: 10px;
    transition:
      background 0.2s,
      box-shadow 0.2s;
  }
  .slot:hover {
    background: rgb(255 249 245 / 16%);
  }
  .slot[aria-pressed='true'] {
    box-shadow: 0 0 0 2px #ffe5f2;
  }
  .slot:focus-visible {
    outline-color: #ffe5f2;
  }
  .key {
    border-radius: 14%;
  }
  .key:hover {
    background: rgb(255 229 242 / 55%);
  }
  .drop {
    position: absolute;
    left: 14.2%;
    top: 80.54%;
    width: 50.89%;
    height: 10.21%;
    overflow: hidden;
    border-radius: 2px;
    background: #2b1912;
  }
  .drop i {
    position: absolute;
    right: 0;
    bottom: 3%;
    left: 0;
    height: 90%;
    aspect-ratio: 194 / 131;
    margin: 0 auto;
    background-size: 989.69% auto;
  }
  .card {
    flex: 0 1 380px;
    min-width: 0;
    padding: 30px 26px;
    border-radius: 26px;
    background: #fff9f5;
    text-align: center;
  }
  h2 {
    margin: 0;
    font-size: 30px;
    font-weight: 700;
    line-height: 1.45;
    overflow-wrap: anywhere;
  }
  p {
    margin: 8px 0 0;
    font-size: 17px;
  }
  .price {
    min-height: 1.6em;
    font-size: 21px;
    font-weight: 700;
  }
  .price s {
    margin-inline-start: 8px;
    font-size: 16px;
    font-weight: 400;
  }
  .add {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    min-height: 54px;
    margin-top: 16px;
    padding: 0 18px;
    border-radius: 40px;
    background: #523327;
    color: #fff9f5;
    font-size: 18px;
    font-weight: 700;
  }
  .add:disabled {
    cursor: default;
    opacity: 0.6;
  }
  .more {
    display: inline-flex;
    align-items: center;
    min-height: 44px;
    margin-top: 6px;
    font-size: 16px;
    text-decoration: underline;
    text-underline-offset: 4px;
  }
  @media (max-width: 760px) {
    .stage {
      padding: 28px 8px 26px;
    }
    .title {
      margin-bottom: 26px;
    }
    .row {
      flex-direction: column;
      gap: 12px;
    }
    .machine,
    .card {
      flex: none;
      width: 100%;
      max-width: 420px;
    }
    .card {
      padding: 16px 16px 10px;
      border-radius: 20px;
    }
    h2 {
      font-size: 21px;
    }
    p {
      margin-top: 2px;
      font-size: 15px;
    }
    .price {
      font-size: 19px;
    }
    .add {
      min-height: 50px;
      margin-top: 10px;
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .slot,
    .key {
      transition: none;
    }
  }
`;var WORDS={ar:{machine:"مكينة المنتجات",heading:"اضغطي اللي يعجبك، وينزل لك",text:"اختاري أي منتج من المكينة",add:"أضيفيه للسلة",adding:"ينضاف…",added:"انضاف لسلتك",choose:"اختاري خياراته",out:"خلص من المخزون",more:"تفاصيل المنتج",cancel:"إلغاء",open:"أضيفي المنتج المختار"},en:{machine:"Vending machine",heading:"Tap the one you like and down it comes",text:"Pick any product in the machine",add:"Add to cart",adding:"Adding…",added:"It is in your cart",choose:"Choose its options",out:"Out of stock",more:"Product details",cancel:"Cancel",open:"Add the picked product"}},HEX=/^#[0-9a-f]{3,8}$/i,place=([left,top,width,height])=>`left:${left}%;top:${top}%;width:${width}%;height:${height}%`,amount=value=>Number(value&&typeof value=="object"?value.amount:value),VendingMachine=class extends LitElement{constructor(){super(),this.picked=-1,this.live={},this.state="idle"}get english(){return document.documentElement.lang.toLowerCase().startsWith("en")}get words(){return this.english?WORDS.en:WORDS.ar}say(id,fallback){let value=this.config?.[id];return typeof value=="string"&&value.trim()?value.trim():fallback}async pick(index){this.picked=index,this.state="idle";let slot=SLOTS[index];if(!(!slot||this.live[slot.id]))try{let salla=window.Salla;await salla.onReady();let answer=await salla.product.api.getDetails(slot.id);this.live={...this.live,[slot.id]:answer?.data??null}}catch{this.live={...this.live,[slot.id]:null}}}isOut(product){return!!product&&(product.is_out_of_stock===!0||product.is_available===!1||!!product.status?.startsWith("out")||product.status==="hidden")}hasOptions(product){return!!product?.has_options||!!product?.options?.length}async add(){let slot=SLOTS[this.picked];if(!slot||this.state==="adding")return;let product=this.live[slot.id];if(!(!product||this.isOut(product)||this.hasOptions(product))){this.state="adding";try{await window.Salla.cart.addItem({id:slot.id,quantity:1}),SLOTS[this.picked]===slot&&(this.state="added")}catch{this.state="idle"}}}money(value){let number=amount(value);if(!Number.isFinite(number))return"";let salla=window.Salla;return salla?.money?String(salla.money(number)):String(number)}price(product){let now=this.money(product.is_on_sale?product.sale_price??product.price:product.price),before=product.is_on_sale?this.money(product.regular_price):"",plain=text=>text.replace(/<[^>]*>/g,"").trim();return html`${plain(now)}${before?html` <s>${plain(before)}</s>`:nothing}`}card(){let{words}=this,slot=SLOTS[this.picked];if(!slot)return html`<h2>${this.say("heading",words.heading)}</h2>
        <p>${this.say("text",words.text)}</p>`;let product=this.live[slot.id],url=product?.url,out=this.isOut(product);return html`<h2>${this.english?slot.en:slot.ar}</h2>
      <p class="price">${product?out?words.out:this.price(product):nothing}</p>
      ${product===null?nothing:product&&!out&&this.hasOptions(product)?html`<a class="add" href=${url??"#"}>${words.choose}</a>`:html`<button
                type="button"
                class="add"
                ?disabled=${!product||out||this.state==="adding"}
                @click=${this.add}
              >
                ${this.state==="adding"?words.adding:this.state==="added"?words.added:this.say("add_text",words.add)}
              </button>`}
      <a
        class=${product===null?"add":"more"}
        href=${url??`/${this.english?"en":"ar"}/-/p${slot.id}`}
        >${words.more}</a
      >`}updated(changed){!changed.has("picked")||this.picked<0||window.matchMedia("(prefers-reduced-motion: reduce)").matches||this.renderRoot.querySelector(".drop i")?.animate([{transform:"translateY(-130%) rotate(-12deg)"},{transform:"translateY(3%)",offset:.7},{transform:"none"}],{duration:600,easing:"cubic-bezier(0.4, 0, 0.6, 1)"})}render(){let{words}=this,image=this.config?.image;if(typeof image!="string"||!/^https?:\/\//.test(image))return nothing;let color=(value,fallback)=>typeof value=="string"&&HEX.test(value)?value:fallback,vars=[`--picture:url("${image.replace(/["\\\s;]/g,"")}")`,`--one:${color(this.config?.stripe_one,"#A8CBE5")}`,`--two:${color(this.config?.stripe_two,"#D1E7F7")}`].join(";"),slot=SLOTS[this.picked];return html`<section
      class="stage"
      dir=${this.english?"ltr":"rtl"}
      aria-label=${words.machine}
      style=${vars}
    >
      ${this.config?.show_title===!1?nothing:html`<div class="title" role="img" aria-label="Too Sweet to Resist"></div>`}
      <div class="row">
        <div class="machine">
          <div class="lower"></div>
          <div class="upper"></div>
          ${SLOTS.map((item,index)=>html`<button
                type="button"
                class="slot"
                style=${place(item.box)}
                aria-label=${this.english?item.en:item.ar}
                aria-pressed=${index===this.picked?"true":"false"}
                @click=${()=>this.pick(index)}
              ></button>`)}
          ${KEYS.map((box,index)=>{if(index===10)return nothing;let press=index<9?()=>this.pick(index):index===9?()=>this.pick(-1):this.add;return html`<button
              type="button"
              class="key"
              tabindex=${index<9?"-1":"0"}
              style=${place(box)}
              aria-label=${index<9?String(index+1):index===9?words.cancel:words.open}
              @click=${press}
            ></button>`})}
          ${slot?html`<div class="drop" aria-hidden="true">
                  <i style="background-position:${slot.art[0]}% ${slot.art[1]}%"></i>
                </div>`:nothing}
        </div>
        <div class="card" aria-live="polite">${this.card()}</div>
      </div>
    </section>`}};VendingMachine.properties={config:{type:Object},picked:{state:!0},live:{state:!0},state:{state:!0}},VendingMachine.styles=styles;typeof VendingMachine<"u"&&VendingMachine.registerSallaComponent("salla-vending-machine");export{VendingMachine as default};
