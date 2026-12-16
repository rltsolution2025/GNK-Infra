import { Component } from '@angular/core';

import { RouterLink } from '@angular/router';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

import type { IconDefinition } from '@fortawesome/fontawesome-svg-core';

import {
  faArrowRight,
  faEnvelope,
  faPhone,
  faLocationDot,
  faArrowUp,
  faClock,
  faHeadset,
} from '@fortawesome/free-solid-svg-icons';

import {
  faFacebookF,
  faInstagram,
  faYoutube,
  faWhatsapp,
  faXTwitter,
} from '@fortawesome/free-brands-svg-icons';

interface FooterProduct {
  name: string;
  fragment: string;
}

interface FooterCategory {
  title: string;
  fragment: string;
  products: FooterProduct[];
}

interface FooterSocial {
  name: string;
  url: string;
  icon: IconDefinition;
}

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink, FontAwesomeModule],
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
})
export class Footer {
  // ==========================================
  // FONT AWESOME ICONS
  // ==========================================

  faArrowRight = faArrowRight;
  faEnvelope = faEnvelope;
  faPhone = faPhone;
  faLocationDot = faLocationDot;
  faArrowUp = faArrowUp;
  faClock = faClock;
  faHeadset = faHeadset;

  // ==========================================
  // COMPANY INFORMATION
  // REPLACE WITH ACTUAL GNK INFRA DETAILS
  // ==========================================

  readonly companyName = 'GNK Infra';

  readonly companyDescription =
    'Delivering industrial solutions through quality products, reliable engineering and dependable customer support.';

  readonly contactEmail = 'sales@yourdomain.com';

  readonly contactPhone = '+91 XXXXX XXXXX';

  readonly contactPhoneLink = '+91XXXXXXXXXX';

  readonly whatsappNumber = '91XXXXXXXXXX';

  // Automatically updates the copyright year
  readonly currentYear = new Date().getFullYear();

  // ==========================================
  // SOCIAL MEDIA
  // REPLACE WITH OFFICIAL COMPANY PROFILES
  // ==========================================

  readonly socialLinks: FooterSocial[] = [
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
      url: `https://wa.me/91XXXXXXXXXX`,
      icon: faWhatsapp,
    },

    {
      name: 'X',
      url: 'https://x.com/YOUR_USERNAME',
      icon: faXTwitter,
    },
  ];

  // ==========================================
  // PRODUCT CATEGORIES
  // ==========================================

  readonly productCategories: FooterCategory[] = [
    {
      title: 'Flowmeters',
      fragment: 'flowmeters',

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

    {
      title: 'Pressure & Temperature',
      fragment: 'pressure-temperature',

      products: [
        {
          name: 'Smart Pressure Transmitter',
          fragment: 'smart-pressure-transmitter',
        },

        {
          name: 'Head-Mount Transmitter',
          fragment: 'head-mount-transmitter',
        },

        {
          name: 'Differential Pressure Transmitter',
          fragment: 'differential-pressure-transmitter',
        },

        {
          name: 'Temperature Sensor',
          fragment: 'temperature-sensor',
        },
      ],
    },

    {
      title: 'Industrial RO',
      fragment: 'industrial-ro',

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

    {
      title: 'Industrial Flanges',
      fragment: 'industrial-flanges',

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
  // QUICK NAVIGATION
  // ==========================================

  readonly quickLinks = [
    {
      name: 'Home',
      route: '/',
    },

    {
      name: 'About Us',
      route: '/about',
    },

    {
      name: 'Industries',
      route: '/industries',
    },

    {
      name: 'Projects',
      route: '/projects',
    },

    {
      name: 'Services',
      route: '/services',
    },

    {
      name: 'Resources',
      route: '/resources',
    },

    {
      name: 'Contact Us',
      route: '/contact',
    },
  ];

  // ==========================================
  // LEGAL LINKS
  // ==========================================

  readonly legalLinks = [
    {
      name: 'Privacy Policy',
      route: '/privacy-policy',
    },

    {
      name: 'Cookie Policy',
      route: '/cookie-policy',
    },

    {
      name: 'Terms & Conditions',
      route: '/terms',
    },
  ];

  // ==========================================
  // BACK TO TOP
  // ==========================================

  scrollToTop(): void {
    if (typeof window !== 'undefined') {
      window.scrollTo({
        top: 0,
        behavior: 'smooth',
      });
    }
  }
}
