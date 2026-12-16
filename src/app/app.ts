import { Component, signal, inject, PLATFORM_ID } from '@angular/core';

import { RouterOutlet } from '@angular/router';

import { isPlatformBrowser, ViewportScroller } from '@angular/common';

import { Footer } from './component/footer/footer';
import { Header } from './component/header/header';

@Component({
  selector: 'app-root',
  standalone: true,

  imports: [RouterOutlet, Header, Footer],

  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  // Application title
  protected readonly title = signal('gnk-infra');

  // Viewport scroll configuration
  private readonly viewportScroller = inject(ViewportScroller);

  private readonly platformId = inject(PLATFORM_ID);

  constructor() {
    // Dynamic sticky header offset
    this.viewportScroller.setOffset(() => {
      // SSR compatibility
      if (!isPlatformBrowser(this.platformId)) {
        return [0, 145];
      }

      // Get actual GNK Infra header height
      const header = document.querySelector<HTMLElement>('.site-header');

      const headerHeight = header?.getBoundingClientRect().height ?? 133;

      return [0, Math.ceil(headerHeight + 12)];
    });
  }
}
