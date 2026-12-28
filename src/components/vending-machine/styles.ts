import { css } from 'lit';

export const styles = css`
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
`;
