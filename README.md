# مكينة المنتجات (Vending machine)

A Salla component bundle with one element, `vending-machine`: tap a product on the shelf (or a key
from 1 to 9), it drops into the tray, and it is added to the cart from there.

- `src/components/vending-machine/index.ts`: the element.
- `src/components/vending-machine/slots.ts`: which product stands where on the picture.
- `twilight-bundle.json`: what the merchant can change (picture, texts, stripe colours).
- `dist/vending-machine.js`: the built file. Build it again after every change to `src`.

Prices, stock, options and links are read from Salla when a product is picked. A product that ran
out can't be added, and one with options opens its own page.

The picture is one 1440×810 file: the machine's upper half, its lower half, the line of text and the
strip of cut-outs. A new picture or a new product means new places in `slots.ts`.

```bash
pnpm install
pnpm dev     # try it
pnpm build   # writes dist/
```
