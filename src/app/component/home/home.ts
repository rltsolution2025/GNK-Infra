import {
  Component,
  CUSTOM_ELEMENTS_SCHEMA,
  DestroyRef,
  ElementRef,
  afterNextRender,
  inject,
} from '@angular/core';

import { RouterLink } from '@angular/router';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

import { faArrowRight, faGaugeHigh, faHeadset } from '@fortawesome/free-solid-svg-icons';

import type { WebGLRenderer } from 'three';



// ============================================================
// PRODUCT CATEGORY TYPES
// ============================================================

type ProductCategoryId =
  | 'flow-measurement'
  | 'seamless-data-transfer'
  | 'pressure-temperature'
  | 'level-measurement'
  | 'liquid-analysis';

interface ProductCategory {
  id: ProductCategoryId;
  code: string;
  title: string;
  description: string;
  supportingText: string;
}

interface CategoryProduct {
  id: string;
  categoryId: ProductCategoryId;
  number: string;
  name: string;
  description: string;
  image: string;
  slug: string;
  imageFailed?: boolean;
}

interface BrandPartner {
  id: string;
  name: string;
  logo: string;
  initials: string;
  logoFailed?: boolean;
}

// AOS singleton flag.
let aosInitialized = false;

@Component({
  selector: 'app-home',
  standalone: true,

  imports: [RouterLink, FontAwesomeModule],

  schemas: [CUSTOM_ELEMENTS_SCHEMA],

  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  // ========================================================
  // ANGULAR INJECTIONS
  // ========================================================

  private readonly host = inject(ElementRef<HTMLElement>);
  private readonly destroyRef = inject(DestroyRef);

  private destroyed = false;

  // ========================================================
  // ANIMATION CLEANUP
  // ========================================================

  private gsapContext: { revert: () => void } | null = null;

  private lenisCleanup: (() => void) | null = null;

  private threeCleanup: (() => void) | null = null;

  private animeCleanup: (() => void) | null = null;

  // Brand section scroll, parallax and pointer-listener cleanup.
  private brandMotionCleanup: (() => void) | null = null;

  private industryRevealObserver: IntersectionObserver | null = null;

  private initializeIndustryReveal(root: HTMLElement): void {
    const section = root.querySelector('#industry-applications') as HTMLElement | null;

    if (!section) return;

    const revealElements = Array.from(
      section.querySelectorAll('[data-industry-reveal]'),
    ) as HTMLElement[];

    if (!revealElements.length) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reducedMotion || !('IntersectionObserver' in window)) {
      revealElements.forEach((element) => {
        element.classList.add('is-visible');
      });

      return;
    }

    section.classList.add('is-motion-ready');

    this.industryRevealObserver?.disconnect();

    this.industryRevealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            (entry.target as HTMLElement).classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -35px 0px',
      },
    );

    revealElements.forEach((element) => {
      this.industryRevealObserver?.observe(element);
    });
  }

  // ========================================================
  // ICONS
  // ========================================================
  
  readonly faArrowRight = faArrowRight;
  readonly faGaugeHigh = faGaugeHigh;
  readonly faHeadset = faHeadset;
  

  readonly brandPartners: BrandPartner[] = [
    {
      id: 'jaypee',
      name: 'Jaypee Group',
      logo: '/brand-logos/logo-01.webp',
      initials: 'JG',
    },
    {
      id: 'kajaria',
      name: 'Kajaria',
      logo: '/brand-logos/logo-02.webp',
      initials: 'K',
    },
    {
      id: 'kei',
      name: 'KEI Wires and Cables',
      logo: '/brand-logos/logo-03.webp',
      initials: 'KEI',
    },
    {
      id: 'logo-04',
      name: 'L&T',
      logo: '/brand-logos/logo-04.webp',
      initials: '04',
    },
    {
      id: 'mahindra-powerol',
      name: 'Mahindra Powerol',
      logo: '/brand-logos/logo-05.webp',
      initials: 'MP',
    },
    {
      id: 'topcem',
      name: 'Topcem',
      logo: '/brand-logos/logo-06.webp',
      initials: 'TC',
    },
    {
      id: 'nsic',
      name: 'NSIC',
      logo: '/brand-logos/logo-07.webp',
      initials: 'NSIC',
    },
    {
      id: 'ooms',
      name: 'Ooms',
      logo: '/brand-logos/logo-08.webp',
      initials: 'O',
    },
    {
      id: 'logo-09',
      name: 'Brand logo 09',
      logo: '/brand-logos/logo-09.webp',
      initials: '09',
    },
    {
      id: 'sintex',
      name: 'Sintex',
      logo: '/brand-logos/logo-10.webp',
      initials: 'S',
    },
    {
      id: 'uflex',
      name: 'UFlex',
      logo: '/brand-logos/logo-11.webp',
      initials: 'UF',
    },
    {
      id: 'logo-12',
      name: 'Brand logo 12',
      logo: '/brand-logos/logo-12.webp',
      initials: '12',
    },
    {
      id: 'shree-cement-limited',
      name: 'Shree Cement Limited',
      logo: '/brand-logos/logo-13.webp',
      initials: 'SC',
    },
    {
      id: 'phed-rajasthan',
      name: 'PHED Rajasthan',
      logo: '/brand-logos/logo-14.webp',
      initials: 'PHED',
    },
    {
      id: 'noida-development-authority',
      name: 'Noida Development Authority',
      logo: '/brand-logos/logo-15.webp',
      initials: 'NDA',
    },
    {
      id: 'shree-cement',
      name: 'Shree Cement',
      logo: '/brand-logos/logo-16.webp',
      initials: 'SC',
    },
    {
      id: 'logo-17',
      name: 'Organisation logo 17',
      logo: '/brand-logos/logo-17.webp',
      initials: '17',
    },
    {
      id: 'blue-star',
      name: 'Blue Star',
      logo: '/brand-logos/logo-18.webp',
      initials: 'BS',
    },
  ];

  // Duplicate the logo sequence for seamless marquee animation.
  readonly brandMarqueeLogos: BrandPartner[] = [
    ...this.brandPartners,
    ...this.brandPartners.map((partner) => ({
      ...partner,
      id: `${partner.id}-repeat`,
    })),
  ];

  onBrandLogoError(partner: BrandPartner): void {
    partner.logoFailed = true;
  }

  // ========================================================
  // PRODUCT CATEGORY DATA
  // ========================================================

  readonly productCategories: ProductCategory[] = [
    {
      id: 'flow-measurement',
      code: 'FM',
      title: 'Flow Meter',
      description: 'Industrial flow and water meters',
      supportingText:
        'Explore industrial flow meters and water metering solutions supplied by GNK Infra for liquid flow measurement and monitoring applications.',
    },
    {
      id: 'seamless-data-transfer',
      code: 'SDT',
      title: 'Seamless Data Transfer (SDT)',
      description: 'Industrial data transfer solutions',
      supportingText:
        'Discover Seamless Data Transfer (SDT) solutions supplied by GNK Infra for industrial data communication and transfer requirements.',
    },
    {
      id: 'pressure-temperature',
      code: 'PT',
      title: 'Pressure & Temperature Sensor',
      description: 'Pressure and temperature instruments',
      supportingText:
        'Browse pressure transmitters, temperature transmitters and sensors supplied by GNK Infra for industrial process measurement and monitoring.',
    },
    {
      id: 'level-measurement',
      code: 'LT',
      title: 'Level Transmitter',
      description: 'Industrial level measurement instruments',
      supportingText:
        'Explore level transmitters supplied by GNK Infra for monitoring liquid levels in tanks, vessels and industrial process applications.',
    },
    {
      id: 'liquid-analysis',
      code: 'LA',
      title: 'Liquid Analyser',
      description: 'Industrial liquid analysis instruments',
      supportingText:
        'Discover liquid analysers supplied by GNK Infra for monitoring water quality and important liquid parameters in industrial applications.',
    },
  ];

  readonly categoryProducts: CategoryProduct[] = [
    // FLOW METER
    {
      id: 'electromagnetic-flow-meter',
      categoryId: 'flow-measurement',
      number: '01',
      name: 'Electromagnetic Flow Meter (EMF)',
      description:
        'Electromagnetic flow measurement instrument for suitable conductive-liquid applications.',
      image: '/product-image/Blue%20Electromagnetic%20Flow%20Meter.png',
      slug: 'electromagnetic-flow-meter',
    },
    {
      id: 'woltman-flow-meter',
      categoryId: 'flow-measurement',
      number: '02',
      name: 'Woltman Flow Meter',
      description:
        'Water flow measurement instrument for suitable high-volume water metering applications.',
      image: '/product-image/Woltman%20Water%20Meter.png',
      slug: 'woltman-flow-meter',
    },
    {
      id: 'ultrasonic-amr-water-meter',
      categoryId: 'flow-measurement',
      number: '03',
      name: 'Ultrasonic AMR Water Meter with Valve / Without Valve',
      description:
        'Ultrasonic water metering solutions available with valve and without valve configurations.',
      image: '/product-image/Ultrasonic%20AMR%20Water%20Meter.png',
      slug: 'ultrasonic-amr-water-meter',
    },
    {
      id: 'multi-jet-meter',
      categoryId: 'flow-measurement',
      number: '04',
      name: 'Multi-Jet Meter',
      description:
        'Multi-jet water meter for suitable water measurement and metering requirements.',
      image: '/product-image/Multi-Jet%20Meter.png',
      slug: 'multi-jet-meter',
    },
    {
      id: 'strainer',
      categoryId: 'flow-measurement',
      number: '05',
      name: 'Strainer',
      description:
        'Industrial strainer for suitable pipeline applications and fluid system requirements.',
      image: '/product-image/Strainer.png',
      slug: 'strainer',
    },
    {
      id: 'amr-compatible-multi-jet-meter',
      categoryId: 'flow-measurement',
      number: '06',
      name: 'AMR Compatible Multi-Jet Meter',
      description:
        'Multi-jet water metering solution compatible with automatic meter reading applications.',
      image: '/product-image/AMR%20Compatible%20Multi-Jet%20Meter.png',
      slug: 'amr-compatible-multi-jet-meter',
    },

    // SEAMLESS DATA TRANSFER
    {
      id: 'seamless-data-transfer',
      categoryId: 'seamless-data-transfer',
      number: '01',
      name: 'Seamless Data Transfer (SDT)',
      description:
        'Industrial data transfer solution for seamless data communication requirements.',
      image: '/product-image/Seamless%20Data%20Transfer.png',
      slug: 'seamless-data-transfer',
    },

    // PRESSURE & TEMPERATURE SENSOR
    {
      id: 'smart-pressure-transmitter',
      categoryId: 'pressure-temperature',
      number: '01',
      name: 'Smart Pressure Transmitter',
      description: 'Smart pressure measurement instrument for industrial process monitoring.',
      image: '/product-image/Smart%20Pressure%20Transmitter.png',
      slug: 'smart-pressure-transmitter',
    },
    {
      id: 'head-mount-temperature-transmitter',
      categoryId: 'pressure-temperature',
      number: '02',
      name: 'Head Mount Temperature Transmitter',
      description:
        'Temperature transmitter designed for compatible head-mounted installation applications.',
      image: '/product-image/Head%20Mount%20Temperature%20Transmitter.png',
      slug: 'head-mount-temperature-transmitter',
    },
    {
      id: 'fixed-pressure-transmitter',
      categoryId: 'pressure-temperature',
      number: '03',
      name: 'Fixed Pressure Transmitter',
      description:
        'Pressure transmitter for industrial pressure measurement and monitoring applications.',
      image: '/product-image/Fixed%20Pressure%20Transmitter.png',
      slug: 'fixed-pressure-transmitter',
    },
    {
      id: 'din-rail-temperature-transmitter',
      categoryId: 'pressure-temperature',
      number: '04',
      name: 'DIN Rail Temperature Transmitter',
      description:
        'DIN rail mounted temperature transmitter for compatible industrial control panels.',
      image: '/product-image/DIN%20Rail%20Temperature%20Transmitter.png',
      slug: 'din-rail-temperature-transmitter',
    },
    {
      id: 'differential-pressure-transmitter',
      categoryId: 'pressure-temperature',
      number: '05',
      name: 'Differential Pressure Transmitter',
      description:
        'Instrument for measuring differential pressure across suitable industrial processes.',
      image: '/product-image/Differential%20Pressure%20Transmitter.png',
      slug: 'differential-pressure-transmitter',
    },
    {
      id: 'temperature-sensor',
      categoryId: 'pressure-temperature',
      number: '06',
      name: 'Temperature Sensors',
      description:
        'Temperature sensing instruments for industrial process measurement applications.',
      image: '/product-image/Temperature%20Sensor.png',
      slug: 'temperature-sensors',
    },
    {
      id: 'proximity-inductive-sensor',
      categoryId: 'pressure-temperature',
      number: '07',
      name: 'Proximity Inductive Sensor',
      description:
        'Inductive proximity sensing instrument for compatible industrial detection applications.',
      image: '/product-image/Proximity%20Inductive%20Sensor.png',
      slug: 'proximity-inductive-sensor',
    },

    // LEVEL TRANSMITTER
    {
      id: 'ultrasonic-level-transmitter',
      categoryId: 'level-measurement',
      number: '01',
      name: 'Ultrasonic Level Transmitter',
      description:
        'Ultrasonic level measurement instrument for suitable tank and vessel applications.',
      image: '/product-image/Ultrasonic%20Level%20Transmitter.png',
      slug: 'ultrasonic-level-transmitter',
    },
    {
      id: 'magnetostrictive-level-transmitter',
      categoryId: 'level-measurement',
      number: '02',
      name: 'Magnetostrictive Level Transmitter',
      description:
        'Magnetostrictive technology for compatible industrial level measurement applications.',
      image: '/product-image/Magnetostrictive%20Level%20Transmitter.png',
      slug: 'magnetostrictive-level-transmitter',
    },
    {
      id: 'radar-level-transmitter',
      categoryId: 'level-measurement',
      number: '03',
      name: 'Radar Level Transmitter',
      description:
        'Radar-based instrument for measuring levels in suitable industrial vessels and tanks.',
      image: '/product-image/Radar%20Level%20Transmitter.png',
      slug: 'radar-level-transmitter',
    },
    {
      id: 'hydrostatic-level-transmitter',
      categoryId: 'level-measurement',
      number: '04',
      name: 'Hydrostatic Level Transmitter',
      description:
        'Hydrostatic level measurement instrument for suitable liquid level monitoring applications.',
      image: '/product-image/Hydrostatic%20Level%20Transmitter.png',
      slug: 'hydrostatic-level-transmitter',
    },
    {
      id: 'guided-radar-level-transmitter',
      categoryId: 'level-measurement',
      number: '05',
      name: 'Guided Radar Level Transmitter',
      description:
        'Guided radar instrument for compatible industrial level measurement applications.',
      image: '/product-image/Guided%20Radar%20Level%20Transmitter.png',
      slug: 'guided-radar-level-transmitter',
    },
    {
      id: 'capacitance-level-transmitter',
      categoryId: 'level-measurement',
      number: '06',
      name: 'Capacitance Level Transmitter',
      description:
        'Capacitance-based instrument for suitable industrial level measurement requirements.',
      image: '/product-image/Capacitance%20Level%20Transmitter.png',
      slug: 'capacitance-level-transmitter',
    },

    // LIQUID ANALYSER
    {
      id: 'ph-orp-analyser',
      categoryId: 'liquid-analysis',
      number: '01',
      name: 'pH / ORP Analyser',
      description:
        'Analytical instrument for monitoring pH and oxidation-reduction potential in liquid applications.',
      image: '/product-image/pH%20ORP%20Analyser.png',
      slug: 'ph-orp-analyser',
    },
    {
      id: 'turbidity-analyser',
      categoryId: 'liquid-analysis',
      number: '02',
      name: 'Turbidity Analyser',
      description:
        'Liquid analysis instrument for monitoring turbidity in suitable water applications.',
      image: '/product-image/Turbidity%20Analyser.png',
      slug: 'turbidity-analyser',
    },
    {
      id: 'conductivity-analyser',
      categoryId: 'liquid-analysis',
      number: '03',
      name: 'Conductivity Analyser',
      description:
        'Analytical instrument for measuring electrical conductivity in liquid applications.',
      image: '/product-image/Conductivity%20Analyser.png',
      slug: 'conductivity-analyser',
    },
    {
      id: 'chlorine-analyser',
      categoryId: 'liquid-analysis',
      number: '04',
      name: 'Chlorine Analyser',
      description:
        'Liquid analysis instrument for monitoring chlorine levels in suitable water applications.',
      image: '/product-image/Chlorine%20Analyser.png',
      slug: 'chlorine-analyser',
    },
    {
      id: 'dissolved-oxygen-analyser',
      categoryId: 'liquid-analysis',
      number: '05',
      name: 'Dissolved Oxygen Analyser',
      description:
        'Analytical instrument for monitoring dissolved oxygen in liquid and water applications.',
      image: '/product-image/Dissolved%20Oxygen%20Analyser.png',
      slug: 'dissolved-oxygen-analyser',
    },
  ];

  // Flow Measurement is the initial active category.
  selectedCategoryId: ProductCategoryId = 'flow-measurement';

  get selectedCategory(): ProductCategory {
    return (
      this.productCategories.find((category) => category.id === this.selectedCategoryId) ??
      this.productCategories[0]!
    );
  }

  get selectedProducts(): CategoryProduct[] {
    return this.categoryProducts.filter(
      (product) => product.categoryId === this.selectedCategoryId,
    );
  }

  selectCategory(categoryId: ProductCategoryId): void {
    this.selectedCategoryId = categoryId;
  }

  onCategoryProductImageError(product: CategoryProduct): void {
    product.imageFailed = true;
  }

  // ========================================================
  // PRODUCT IMAGE FALLBACK
  // ========================================================

  productImageFailed = false;

  onProductImageError(): void {
    this.productImageFailed = true;
  }

  // ========================================================
  // CONSTRUCTOR AND CLEANUP
  // ========================================================

  constructor() {
    afterNextRender(() => {
      void this.initializeAnimations();
    });

    this.destroyRef.onDestroy(() => {
      this.destroyed = true;

      this.gsapContext?.revert();
      this.gsapContext = null;

      this.brandMotionCleanup?.();
      this.brandMotionCleanup = null;

      this.lenisCleanup?.();
      this.lenisCleanup = null;

      this.threeCleanup?.();
      this.threeCleanup = null;

      this.animeCleanup?.();
      this.animeCleanup = null;
    });
  }

  // ========================================================
  // MASTER INITIALIZATION
  // ========================================================

  private initializeBrandMotion(root: HTMLElement, reducedMotion: boolean): void {
    // Clear an earlier instance before attaching listeners again.
    this.brandMotionCleanup?.();
    this.brandMotionCleanup = null;

    const section = root.querySelector('#brand-partners') as HTMLElement | null;

    if (!section) {
      console.info('GNK Infra: Brand section not found; brand motion skipped.');
      return;
    }

    const revealElements = Array.from(
      section.querySelectorAll('[data-brand-reveal]'),
    ) as HTMLElement[];

    const logoTiles = Array.from(section.querySelectorAll('.brand-logo-tile')) as HTMLElement[];

    // Respect the operating system's reduced-motion preference.
    // Keep all content visible, but do not attach continuous movement or 3D effects.
    if (reducedMotion) {
      revealElements.forEach((element) => element.classList.add('is-visible'));
      section.classList.remove('is-motion-ready');
      section.style.removeProperty('--brand-parallax-y');

      logoTiles.forEach((tile) => {
        tile.style.setProperty('--scroll-y', '0px');
        tile.style.setProperty('--tilt-x', '0deg');
        tile.style.setProperty('--tilt-y', '0deg');
      });

      console.info('GNK Infra: Brand motion skipped (reduced motion preference).');
      return;
    }

    // Enable reveal styles only after the browser-side setup is ready.
    section.classList.add('is-motion-ready');

    // --------------------------------------------------------
    // SCROLL REVEAL
    // --------------------------------------------------------

    let revealObserver: IntersectionObserver | null = null;

    if (typeof IntersectionObserver !== 'undefined') {
      revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              (entry.target as HTMLElement).classList.add('is-visible');
              revealObserver?.unobserve(entry.target);
            }
          });
        },
        {
          threshold: 0.05,
          rootMargin: '0px 0px -35px 0px',
        },
      );

      revealElements.forEach((element) => revealObserver?.observe(element));
    } else {
      // Fallback for browsers without IntersectionObserver.
      revealElements.forEach((element) => element.classList.add('is-visible'));
    }

    // --------------------------------------------------------
    // 3D POINTER TILT
    // --------------------------------------------------------

    const pointerBindings: Array<{
      element: HTMLElement;
      move: (event: PointerEvent) => void;
      leave: () => void;
    }> = [];

    logoTiles.forEach((tile) => {
      const onPointerMove = (event: PointerEvent): void => {
        // The 3D tilt is intended for mouse/trackpad, not touch input.
        if (event.pointerType === 'touch') return;

        const rect = tile.getBoundingClientRect();
        if (!rect.width || !rect.height) return;

        const pointerX = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
        const pointerY = Math.max(0, Math.min(1, (event.clientY - rect.top) / rect.height));

        const rotateX = (0.5 - pointerY) * 12;
        const rotateY = (pointerX - 0.5) * 16;

        tile.style.setProperty('--tilt-x', `${rotateX.toFixed(2)}deg`);
        tile.style.setProperty('--tilt-y', `${rotateY.toFixed(2)}deg`);
        tile.style.setProperty('--shine-x', `${(pointerX * 100).toFixed(1)}%`);
        tile.style.setProperty('--shine-y', `${(pointerY * 100).toFixed(1)}%`);
      };

      const onPointerLeave = (): void => {
        tile.style.setProperty('--tilt-x', '0deg');
        tile.style.setProperty('--tilt-y', '0deg');
        tile.style.setProperty('--shine-x', '50%');
        tile.style.setProperty('--shine-y', '50%');
      };

      tile.addEventListener('pointermove', onPointerMove, { passive: true });
      tile.addEventListener('pointerleave', onPointerLeave);

      pointerBindings.push({
        element: tile,
        move: onPointerMove,
        leave: onPointerLeave,
      });
    });

    // --------------------------------------------------------
    // SCROLL PARALLAX
    // --------------------------------------------------------

    let scrollFrame = 0;

    const updateParallax = (): void => {
      scrollFrame = 0;

      const rect = section.getBoundingClientRect();
      const viewportHeight = Math.max(window.innerHeight, 1);

      // Progress runs from 0 as the section enters to 1 as it leaves.
      const rawProgress = (viewportHeight - rect.top) / (viewportHeight + Math.max(rect.height, 1));

      const progress = Math.max(0, Math.min(1, rawProgress));
      const phase = (progress - 0.5) * 2;

      // Background circles move at a slower depth.
      const ambientY = phase * -38;
      section.style.setProperty('--brand-parallax-y', `${ambientY.toFixed(2)}px`);

      // Individual logo tiles move by slightly different amounts to create depth.
      logoTiles.forEach((tile, index) => {
        const direction = index % 2 === 0 ? 1 : -1;
        const depth = 7 + (index % 5) * 2.5;
        const tileY = phase * depth * direction;

        tile.style.setProperty('--scroll-y', `${tileY.toFixed(2)}px`);
      });
    };

    const onScrollOrResize = (): void => {
      if (scrollFrame) return;
      scrollFrame = window.requestAnimationFrame(updateParallax);
    };

    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });

    // Set initial positions immediately after the section is rendered.
    updateParallax();

    // --------------------------------------------------------
    // CLEANUP
    // --------------------------------------------------------

    this.brandMotionCleanup = (): void => {
      revealObserver?.disconnect();

      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);

      if (scrollFrame) {
        window.cancelAnimationFrame(scrollFrame);
        scrollFrame = 0;
      }

      pointerBindings.forEach((binding) => {
        binding.element.removeEventListener('pointermove', binding.move);
        binding.element.removeEventListener('pointerleave', binding.leave);

        binding.element.style.setProperty('--tilt-x', '0deg');
        binding.element.style.setProperty('--tilt-y', '0deg');
        binding.element.style.setProperty('--scroll-y', '0px');
        binding.element.style.setProperty('--shine-x', '50%');
        binding.element.style.setProperty('--shine-y', '50%');
      });

      section.classList.remove('is-motion-ready');
      section.style.removeProperty('--brand-parallax-y');

      this.brandMotionCleanup = null;
    };

    console.info(
      `GNK Infra: Brand motion initialized (${revealElements.length} reveal elements, ${logoTiles.length} logo tiles).`,
    );
  }

  private async initializeAnimations(): Promise<void> {
    if (this.destroyed) return;

    const root = this.host.nativeElement;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Initialize the brand logo reveal, 3D hover tilt and scroll parallax.
    // This method runs from afterNextRender, so browser APIs are SSR-safe here.
    this.initializeBrandMotion(root, reducedMotion);

    const animations: Array<[string, () => Promise<void>]> = [
      ['GSAP', () => this.initializeGSAP(root, reducedMotion)],

      ['AOS', () => this.initializeAOS(root, reducedMotion)],

      ['Lenis', () => this.initializeLenis(reducedMotion)],

      ['Three.js', () => this.initializeThree(root, reducedMotion)],

      ['Anime.js', () => this.initializeAnime(root, reducedMotion)],
    ];

    await Promise.all(
      animations.map(async ([name, initialize]) => {
        try {
          await initialize();
        } catch (error) {
          console.error(`GNK Infra: ${name} initialization failed`, error);
        }
      }),
    );
  }

  // ========================================================
  // GSAP
  // ========================================================

  private async initializeGSAP(root: HTMLElement, reducedMotion: boolean): Promise<void> {
    const { gsap } = await import('gsap');

    if (this.destroyed) return;

    if (reducedMotion) {
      console.info('GNK Infra: GSAP skipped (reduced motion)');
      return;
    }

    this.gsapContext = gsap.context(() => {
      // MAIN CONTENT INTRO

      const intro = gsap.timeline({
        defaults: {
          ease: 'power3.out',
        },
      });

      intro

        .from('.hero-kicker', {
          autoAlpha: 0,
          y: 18,
          duration: 0.65,
        })

        .from(
          '.hero-title__line',
          {
            autoAlpha: 0,
            y: 42,
            duration: 0.8,
            stagger: 0.13,
          },
          '-=0.3',
        )

        .from(
          '.hero-description',
          {
            autoAlpha: 0,
            y: 18,
            duration: 0.6,
          },
          '-=0.3',
        )

        .from(
          '.hero-button',
          {
            autoAlpha: 0,
            y: 15,
            duration: 0.5,
            stagger: 0.12,
          },
          '-=0.2',
        );

      // PRODUCT SHOWCASE INTRO

      gsap.from('.product-display', {
        autoAlpha: 0,
        scale: 0.94,
        duration: 1,
        delay: 0.2,
        ease: 'power3.out',
      });

      // FLOATING PRODUCT IMAGE

      gsap.to('.hero-product-image', {
        y: -9,
        duration: 3.4,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
        delay: 1,
      });

      // FLOATING INFORMATION CARD

      gsap.from('.floating-spec-card', {
        autoAlpha: 0,
        x: -20,
        duration: 0.8,
        delay: 0.5,
        ease: 'power3.out',
      });

      gsap.to('.floating-spec-card', {
        y: -7,
        duration: 2.8,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
        delay: 1,
      });

      // ROTATING RING

      gsap.to('.showcase-orbit--inner', {
        rotation: 360,
        duration: 45,
        ease: 'none',
        repeat: -1,
      });

      // ANIMATED BACKGROUND LIGHT

      gsap.to('.hero-glow--one', {
        scale: 1.2,
        opacity: 0.75,
        duration: 5,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
      });
    }, root);

    console.info('GNK Infra: GSAP initialized');
  }

  // ========================================================
  // AOS
  // Only reveals the small product label.
  // It does not control the showcase visibility.
  // ========================================================

  private async initializeAOS(root: HTMLElement, reducedMotion: boolean): Promise<void> {
    const label = root.querySelector('.showcase-label') as HTMLElement | null;

    if (!label) return;

    if (reducedMotion) {
      console.info('GNK Infra: AOS skipped (reduced motion)');
      return;
    }

    const { default: AOS } = await import('aos');

    if (this.destroyed) return;

    label.setAttribute('data-aos', 'fade-up');
    label.setAttribute('data-aos-duration', '700');
    label.setAttribute('data-aos-once', 'true');

    if (!aosInitialized) {
      AOS.init({
        duration: 750,
        easing: 'ease-out-cubic',
        offset: 50,
        once: true,
        mirror: false,
      });

      aosInitialized = true;
    } else {
      AOS.refreshHard();
    }

    requestAnimationFrame(() => {
      if (!this.destroyed) {
        AOS.refreshHard();
      }
    });

    console.info('GNK Infra: AOS initialized');
  }

  // ========================================================
  // LENIS
  // ========================================================

  private async initializeLenis(reducedMotion: boolean): Promise<void> {
    if (reducedMotion) {
      console.info('GNK Infra: Lenis skipped (reduced motion)');
      return;
    }

    const LenisModule = await import('lenis');

    if (this.destroyed) return;

    const lenis = new LenisModule.default({
      autoRaf: true,
      anchors: true,
      smoothWheel: true,
      lerp: 0.1,
    });

    this.lenisCleanup = () => {
      lenis.destroy();
    };

    console.info('GNK Infra: Lenis initialized');
  }

  // ========================================================
  // THREE.JS
  // ========================================================

  private async initializeThree(root: HTMLElement, reducedMotion: boolean): Promise<void> {
    const canvas = root.querySelector('.hero-particle-canvas') as HTMLCanvasElement | null;

    const showcase = root.querySelector('.hero-showcase') as HTMLElement | null;

    if (!canvas || !showcase) return;

    const THREE = await import('three');

    if (this.destroyed) return;

    let renderer: WebGLRenderer;

    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: false,
        powerPreference: 'low-power',
      });
    } catch (error) {
      console.warn('GNK Infra: WebGL unavailable. Three.js skipped.', error);

      return;
    }

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 100);

    camera.position.z = 28;

    // PARTICLE CREATION

    const particleCount = 100;

    const positions = new Float32Array(particleCount * 3);

    for (let index = 0; index < particleCount; index++) {
      positions[index * 3] = (Math.random() - 0.5) * 34;

      positions[index * 3 + 1] = (Math.random() - 0.5) * 22;

      positions[index * 3 + 2] = (Math.random() - 0.5) * 8;
    }

    const geometry = new THREE.BufferGeometry();

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    const material = new THREE.PointsMaterial({
      color: 0x3195b1,
      size: 0.055,
      transparent: true,
      opacity: 0.45,
      depthWrite: false,
      sizeAttenuation: true,
    });

    const particles = new THREE.Points(geometry, material);

    scene.add(particles);

    let frameId = 0;

    let pointerX = 0;
    let pointerY = 0;

    // POINTER INTERACTION

    const onPointerMove = (event: PointerEvent): void => {
      const rect = showcase.getBoundingClientRect();

      if (!rect.width || !rect.height) return;

      pointerX = ((event.clientX - rect.left) / rect.width - 0.5) * 2;

      pointerY = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
    };

    // RESIZE

    const resize = (): void => {
      const width = Math.max(showcase.clientWidth, 1);
      const height = Math.max(showcase.clientHeight, 1);

      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));

      renderer.setSize(width, height, false);

      camera.aspect = width / height;

      camera.updateProjectionMatrix();

      renderer.render(scene, camera);
    };

    const resizeObserver = new ResizeObserver(resize);

    resizeObserver.observe(showcase);

    showcase.addEventListener('pointermove', onPointerMove, { passive: true });

    // ANIMATION LOOP

    const render = (): void => {
      if (this.destroyed) return;

      if (!reducedMotion) {
        particles.rotation.y += 0.00045 + pointerX * 0.0001;

        particles.rotation.x += 0.00015 + pointerY * 0.00008;
      }

      renderer.render(scene, camera);

      if (!reducedMotion) {
        frameId = requestAnimationFrame(render);
      }
    };

    resize();
    render();

    // CLEANUP

    this.threeCleanup = () => {
      cancelAnimationFrame(frameId);

      resizeObserver.disconnect();

      showcase.removeEventListener('pointermove', onPointerMove);

      scene.remove(particles);

      geometry.dispose();
      material.dispose();
      renderer.dispose();
    };

    console.info('GNK Infra: Three.js initialized');
  }

  // ========================================================
  // ANIME.JS
  // ========================================================

  private async initializeAnime(root: HTMLElement, reducedMotion: boolean): Promise<void> {
    const orbitDot = root.querySelector('.showcase-orbit-dot') as HTMLElement | null;

    if (!orbitDot) return;

    if (reducedMotion) {
      console.info('GNK Infra: Anime.js skipped (reduced motion)');
      return;
    }

    const { animate } = await import('animejs');

    if (this.destroyed) return;

    const animation = animate(orbitDot, {
      scale: [1, 1.45, 1],

      opacity: [0.5, 1, 0.5],

      duration: 2200,

      ease: 'inOut(2)',

      loop: true,
    });

    this.animeCleanup = () => {
      animation.pause();
    };

    console.info('GNK Infra: Anime.js initialized');
  }
}
