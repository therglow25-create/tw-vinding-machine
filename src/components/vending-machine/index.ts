import { html, LitElement, nothing } from 'lit';
import { KEYS, SLOTS, type Box, type Slot } from './slots';
import { styles } from './styles';

interface Config {
  image?: string;
  show_title?: boolean;
  heading?: string;
  text?: string;
  add_text?: string;
  stripe_one?: string;
  stripe_two?: string;
}

/** What Salla says about a product right now; only what the machine reads. */
interface Live {
  name?: string;
  url?: string;
  price?: Amount;
  sale_price?: Amount;
  regular_price?: Amount;
  is_on_sale?: boolean;
  is_available?: boolean;
  is_out_of_stock?: boolean;
  status?: string;
  options?: unknown[];
  has_options?: boolean;
}
type Amount = number | string | { amount?: number } | null | undefined;

const WORDS = {
  ar: {
    machine: 'مكينة المنتجات',
    heading: 'اضغطي اللي يعجبك، وينزل لك',
    text: 'اختاري أي منتج من المكينة',
    add: 'أضيفيه للسلة',
    adding: 'ينضاف…',
    added: 'انضاف لسلتك',
    choose: 'اختاري خياراته',
    out: 'خلص من المخزون',
    more: 'تفاصيل المنتج',
    cancel: 'إلغاء',
    open: 'أضيفي المنتج المختار',
  },
  en: {
    machine: 'Vending machine',
    heading: 'Tap the one you like and down it comes',
    text: 'Pick any product in the machine',
    add: 'Add to cart',
    adding: 'Adding…',
    added: 'It is in your cart',
    choose: 'Choose its options',
    out: 'Out of stock',
    more: 'Product details',
    cancel: 'Cancel',
    open: 'Add the picked product',
  },
};

const HEX = /^#[0-9a-f]{3,8}$/i;
const place = ([left, top, width, height]: Box) =>
  `left:${left}%;top:${top}%;width:${width}%;height:${height}%`;
const amount = (value: Amount): number =>
  Number(value && typeof value === 'object' ? value.amount : value);

export default class VendingMachine extends LitElement {
  static properties = {
    config: { type: Object },
    picked: { state: true },
    live: { state: true },
    state: { state: true },
  };
  static styles = styles;

  declare config?: Config;
  /** The slot that was tapped, or -1. */
  declare picked: number;
  /** Salla's answers by product id; null when it could not be read. */
  declare live: Record<number, Live | null>;
  declare state: 'idle' | 'adding' | 'added';

  constructor() {
    super();
    this.picked = -1;
    this.live = {};
    this.state = 'idle';
  }

  private get english(): boolean {
    return document.documentElement.lang.toLowerCase().startsWith('en');
  }

  private get words() {
    return this.english ? WORDS.en : WORDS.ar;
  }

  private say(id: 'heading' | 'text' | 'add_text', fallback: string): string {
    const value = this.config?.[id];
    return typeof value === 'string' && value.trim() ? value.trim() : fallback;
  }

  private async pick(index: number) {
    this.picked = index;
    this.state = 'idle';
    const slot = SLOTS[index];
    if (!slot || this.live[slot.id]) return;
    try {
      const salla = (window as any).Salla;
      await salla.onReady();
      const answer = await salla.product.api.getDetails(slot.id);
      this.live = { ...this.live, [slot.id]: answer?.data ?? null };
    } catch {
      this.live = { ...this.live, [slot.id]: null };
    }
  }

  private isOut(product: Live | null | undefined): boolean {
    return (
      !!product &&
      (product.is_out_of_stock === true ||
        product.is_available === false ||
        !!product.status?.startsWith('out') ||
        product.status === 'hidden')
    );
  }

  private hasOptions(product: Live | null | undefined): boolean {
    return !!product?.has_options || !!product?.options?.length;
  }

  private async add() {
    const slot = SLOTS[this.picked];
    if (!slot || this.state === 'adding') return;
    const product = this.live[slot.id];
    if (!product || this.isOut(product) || this.hasOptions(product)) return;
    this.state = 'adding';
    try {
      await (window as any).Salla.cart.addItem({ id: slot.id, quantity: 1 });
      if (SLOTS[this.picked] === slot) this.state = 'added';
    } catch {
      // Salla shows its own message.
      this.state = 'idle';
    }
  }

  private money(value: Amount): string {
    const number = amount(value);
    if (!Number.isFinite(number)) return '';
    const salla = (window as any).Salla;
    return salla?.money ? String(salla.money(number)) : String(number);
  }

  private price(product: Live) {
    const now = this.money(
      product.is_on_sale ? (product.sale_price ?? product.price) : product.price,
    );
    const before = product.is_on_sale ? this.money(product.regular_price) : '';
    // `Salla.money` can answer with the riyal sign's markup: only its text is shown.
    const plain = (text: string) => text.replace(/<[^>]*>/g, '').trim();
    return html`${plain(now)}${before ? html` <s>${plain(before)}</s>` : nothing}`;
  }

  private card() {
    const { words } = this;
    const slot = SLOTS[this.picked];
    if (!slot)
      return html`<h2>${this.say('heading', words.heading)}</h2>
        <p>${this.say('text', words.text)}</p>`;

    const product = this.live[slot.id];
    const url = product?.url;
    const out = this.isOut(product);
    return html`<h2>${this.english ? slot.en : slot.ar}</h2>
      <p class="price">${product ? (out ? words.out : this.price(product)) : nothing}</p>
      ${
        product === null
          ? nothing
          : product && !out && this.hasOptions(product)
            ? html`<a class="add" href=${url ?? '#'}>${words.choose}</a>`
            : html`<button
                type="button"
                class="add"
                ?disabled=${!product || out || this.state === 'adding'}
                @click=${this.add}
              >
                ${
                  this.state === 'adding'
                    ? words.adding
                    : this.state === 'added'
                      ? words.added
                      : this.say('add_text', words.add)
                }
              </button>`
      }
      <a
        class=${product === null ? 'add' : 'more'}
        href=${url ?? `/${this.english ? 'en' : 'ar'}/-/p${slot.id}`}
        >${words.more}</a
      >`;
  }

  /** The product falls again on every pick. */
  updated(changed: Map<string, unknown>) {
    if (!changed.has('picked') || this.picked < 0) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    this.renderRoot
      .querySelector('.drop i')
      ?.animate(
        [
          { transform: 'translateY(-130%) rotate(-12deg)' },
          { transform: 'translateY(3%)', offset: 0.7 },
          { transform: 'none' },
        ],
        { duration: 600, easing: 'cubic-bezier(0.4, 0, 0.6, 1)' },
      );
  }

  render() {
    const { words } = this;
    const image = this.config?.image;
    if (typeof image !== 'string' || !/^https?:\/\//.test(image)) return nothing;
    const color = (value: unknown, fallback: string) =>
      typeof value === 'string' && HEX.test(value) ? value : fallback;
    const vars = [
      `--picture:url("${image.replace(/["\\\s;]/g, '')}")`,
      `--one:${color(this.config?.stripe_one, '#A8CBE5')}`,
      `--two:${color(this.config?.stripe_two, '#D1E7F7')}`,
    ].join(';');
    const slot = SLOTS[this.picked];

    return html`<section
      class="stage"
      dir=${this.english ? 'ltr' : 'rtl'}
      aria-label=${words.machine}
      style=${vars}
    >
      ${
        this.config?.show_title === false
          ? nothing
          : html`<div class="title" role="img" aria-label="Too Sweet to Resist"></div>`
      }
      <div class="row">
        <div class="machine">
          <div class="lower"></div>
          <div class="upper"></div>
          ${SLOTS.map(
            (item, index) =>
              html`<button
                type="button"
                class="slot"
                style=${place(item.box)}
                aria-label=${this.english ? item.en : item.ar}
                aria-pressed=${index === this.picked ? 'true' : 'false'}
                @click=${() => this.pick(index)}
              ></button>`,
          )}
          ${KEYS.map((box, index) => {
            if (index === 10) return nothing;
            const press =
              index < 9 ? () => this.pick(index) : index === 9 ? () => this.pick(-1) : this.add;
            return html`<button
              type="button"
              class="key"
              tabindex=${index < 9 ? '-1' : '0'}
              style=${place(box)}
              aria-label=${index < 9 ? String(index + 1) : index === 9 ? words.cancel : words.open}
              @click=${press}
            ></button>`;
          })}
          ${
            slot
              ? html`<div class="drop" aria-hidden="true">
                  <i style="background-position:${slot.art[0]}% ${slot.art[1]}%"></i>
                </div>`
              : nothing
          }
        </div>
        <div class="card" aria-live="polite">${this.card()}</div>
      </div>
    </section>`;
  }
}
