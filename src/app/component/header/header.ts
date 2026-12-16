import { Component, ElementRef, HostListener, signal } from '@angular/core';

import { RouterLink, RouterLinkActive } from '@angular/router';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

import type { IconDefinition } from '@fortawesome/fontawesome-svg-core';

import {
  faArrowRight,
  faChevronDown,
  faEnvelope,
  faPhone,
  faGaugeHigh,
  faTemperatureHalf,
  faDroplet,
  faLayerGroup,
  faBars,
  faXmark,
} from '@fortawesome/free-solid-svg-icons';

import {
  faFacebookF,
  faInstagram,
  faYoutube,
  faWhatsapp,
  faXTwitter,
} from '@fortawesome/free-brands-svg-icons';

interface ProductItem {
  name: string;
  fragment: string;
}

interface ProductCategory {
  title: string;
  shortName: string;
  description: string;
  fragment: string;
  icon: IconDefinition;
  products: ProductItem[];
}

interface SocialLink {
  name: string;
  url: string;
  icon: IconDefinition;
}

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, FontAwesomeModule],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {
  constructor(private readonly elementRef: ElementRef<HTMLElement>) {}

  // ==========================================
  // FONT AWESOME ICONS
  // ==========================================

  faArrowRight = faArrowRight;
  faChevronDown = faChevronDown;
  faEnvelope = faEnvelope;
  faPhone = faPhone;

  faBars = faBars;
  faXmark = faXmark;

  // ==========================================
  // MENU STATES
  // ==========================================

  menuOpen = signal(false);
  productsOpen = signal(false);

  // ==========================================
  // COMPANY CONTACT INFORMATION
  // REPLACE WITH ACTUAL GNK INFRA DETAILS
  // ==========================================

  readonly contactEmail = 'sales@yourdomain.com';

  readonly contactPhone = '+91 XXXXX XXXXX';

  readonly contactPhoneLink = '+91XXXXXXXXXX';

  // ==========================================
  // SOCIAL MEDIA LINKS
  // REPLACE PLACEHOLDERS WITH REAL PROFILES
  // ==========================================

  readonly socialLinks: SocialLink[] = [
    {
      name: 'Facebook',
      url: 'https://www.facebook.com/YOUR_PAGE',
      icon: faFacebookF,
    },

    {
      name: 'Instagram',
      url: 'https://www.instagram.com/YOUR_USERNAME/',
      icon: faInstagram,
    },

    {
      name: 'YouTube',
      url: 'https://www.youtube.com/@YOUR_CHANNEL',
      icon: faYoutube,
    },

    {
      name: 'WhatsApp',
      url: 'https://wa.me/91XXXXXXXXXX',
      icon: faWhatsapp,
    },

    {
      name: 'X',
      url: 'https://x.com/YOUR_USERNAME',
      icon: faXTwitter,
    },
  ];

  // ==========================================
  // PRODUCT MEGA MENU DATA
  // ==========================================

  readonly productCategories: ProductCategory[] = [
    // 01. FLOWMETERS

    {
      title: 'Flowmeters',
      shortName: 'Flowmeters',
      description: 'Industrial flow measurement solutions.',
      fragment: 'flowmeters',
      icon: faGaugeHigh,

      products: [
        {
          name: 'Electromagnetic Flow Meter (EMF)',
          fragment: 'electromagnetic-flow-meter',
        },

        {
          name: 'Woltman Water Meter',
          fragment: 'woltman-water-meter',
        },

        {
          name: 'Ultrasonic Flow Meter',
          fragment: 'ultrasonic-flow-meter',
        },
      ],
    },

    // 02. PRESSURE AND TEMPERATURE

    {
      title: 'Pressure & Temperature',
      shortName: 'Instrumentation',
      description: 'Industrial sensing and measurement instruments.',
      fragment: 'pressure-temperature',
      icon: faTemperatureHalf,

      products: [
        {
          name: 'Smart Pressure Transmitter',
          fragment: 'smart-pressure-transmitter',
        },

        {
          name: 'Head-Mount Temperature Transmitter',
          fragment: 'head-mount-transmitter',
        },

        {
          name: 'Differential Pressure Transmitter (DPT)',
          fragment: 'differential-pressure-transmitter',
        },

        {
          name: 'Industrial Temperature Sensor',
          fragment: 'temperature-sensor',
        },
      ],
    },

    // 03. INDUSTRIAL RO

    {
      title: 'Industrial RO Systems',
      shortName: 'RO Solutions',
      description: 'Water purification systems for industrial applications.',
      fragment: 'industrial-ro',
      icon: faDroplet,

      products: [
        {
          name: 'Brackish Water RO Plant',
          fragment: 'brackish-water-ro',
        },

        {
          name: 'Seawater RO Plant',
          fragment: 'seawater-ro',
        },

        {
          name: 'Double-Pass RO System',
          fragment: 'double-pass-ro',
        },

        {
          name: 'Industrial RO Plant',
          fragment: 'industrial-ro-plant',
        },
      ],
    },

    // 04. INDUSTRIAL FLANGES

    {
      title: 'Industrial Flanges',
      shortName: 'Flanges',
      description: 'Industrial piping connection components.',
      fragment: 'industrial-flanges',
      icon: faLayerGroup,

      products: [
        {
          name: 'Weld Neck Flange',
          fragment: 'weld-neck-flange',
        },

        {
          name: 'Slip-On Flange',
          fragment: 'slip-on-flange',
        },

        {
          name: 'Blind Flange',
          fragment: 'blind-flange',
        },

        {
          name: 'Socket Weld Flange',
          fragment: 'socket-weld-flange',
        },

        {
          name: 'Threaded Flange',
          fragment: 'threaded-flange',
        },

        {
          name: 'Lap Joint Flange',
          fragment: 'lap-joint-flange',
        },
      ],
    },
  ];

  // ==========================================
  // MOBILE NAVIGATION
  // ==========================================

  toggleMenu(): void {
    this.menuOpen.update((value) => !value);

    if (!this.menuOpen()) {
      this.productsOpen.set(false);
    }
  }

  // ==========================================
  // PRODUCT MEGA MENU
  // ==========================================

  toggleProducts(): void {
    this.productsOpen.update((value) => !value);
  }

  // ==========================================
  // CLOSE ALL MENUS
  // ==========================================

  closeAllMenus(): void {
    this.menuOpen.set(false);
    this.productsOpen.set(false);
  }

  // ==========================================
  // CLOSE MENU WHEN CLICKING OUTSIDE
  // ==========================================

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    const target = event.target;

    if (target instanceof Node && !this.elementRef.nativeElement.contains(target)) {
      this.closeAllMenus();
    }
  }

  // ==========================================
  // ESCAPE KEY SUPPORT
  // ==========================================

  @HostListener('document:keydown.escape')
  onEscape(): void {
    this.closeAllMenus();
  }
}
