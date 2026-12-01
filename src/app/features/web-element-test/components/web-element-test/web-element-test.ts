import { afterNextRender, Component, CUSTOM_ELEMENTS_SCHEMA, inject } from '@angular/core';
import { Meta } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { SITE_ORIGIN } from '@core/services/title-strategy.service';
import { defineProductCard } from '../../elements/product-card.element';

const TITLE = 'Web Element Indexing Test - Voyage Ledger';
const DESCRIPTION =
  'An experiment that checks whether Google indexes a client-rendered page and the content of a custom element.';

/**
 * /web-element-test: temporary public page to check in Search Console whether Google indexes
 * a client-rendered page and web element content. Must stay RenderMode.Client (the `**` rule in
 * app.routes.server.ts): the server sends only the empty shell, so every word on it needs JavaScript.
 */
@Component({
  selector: 'app-web-element-test',
  imports: [RouterLink],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: './web-element-test.html',
})
export class WebElementTestPage {
  constructor() {
    const meta = inject(Meta);
    meta.updateTag({ name: 'description', content: DESCRIPTION });
    meta.updateTag({ property: 'og:title', content: TITLE });
    meta.updateTag({ property: 'og:description', content: DESCRIPTION });
    meta.updateTag({ property: 'og:url', content: `${SITE_ORIGIN}/web-element-test` });

    afterNextRender(() => defineProductCard());
  }
}
