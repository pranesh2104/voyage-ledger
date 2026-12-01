/**
 * <product-card>: a plain browser custom element (no Angular) used by /web-element-test to find
 * out whether Google indexes web element content.
 *
 * The text below must not appear anywhere else (template, title, meta tags): it is only created in
 * the browser, inside the shadow root. So if Google finds "zelmotrix", it ran this code and indexed
 * the shadow DOM.
 *
 * The class is created inside the function because HTMLElement doesn't exist on the server.
 */
export function defineProductCard(): void {
  if (customElements.get('product-card')) return;

  class ProductCard extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({ mode: 'open' });
    }

    connectedCallback(): void {
      this.shadowRoot!.innerHTML = `
        <style>
          :host { display: block; }
          /* Not on :host: the page's Tailwind reset (padding, border) would win over it. */
          article { border: 1px solid var(--color-border); border-radius: 1rem; padding: 1.5rem; background: var(--color-card); color: var(--color-card-foreground); }
          h2 { margin: 0 0 .75rem; font-size: 1.25rem; }
          p { margin: .75rem 0 0; line-height: 1.6; }
        </style>
        <article>
          <h2>Product details from the shadow DOM</h2>
          <slot></slot>
          <p>This zelmotrix travel shirt is made of breathable organic cotton, dries overnight and packs flat into a cabin bag.</p>
        </article>
      `;
    }
  }

  customElements.define('product-card', ProductCard);
}
