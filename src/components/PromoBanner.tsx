import { Link } from '@cladd-ui/react';
import { Fragment } from 'react';

const PRODUCTS = [
  { name: 'UI Initiative', href: 'https://uiinitiative.com' },
  { name: 'Swiper Studio', href: 'https://studio.swiperjs.com' },
  { name: 'PaneFlow', href: 'https://paneflow.com' },
  { name: 't0ggles', href: 'https://t0ggles.com' },
  { name: 'Start Page HQ', href: 'https://startpagehq.com' },
];

export function PromoBanner() {
  return (
    <div className="border-b border-cladd-outline bg-cladd-bg px-4 py-2 text-center text-sm text-cladd-fg sm:px-8">
      🔥 Black Friday: 50% OFF until November 30 on{' '}
      {PRODUCTS.map((product, index) => (
        <Fragment key={product.name}>
          {index > 0 && (index === PRODUCTS.length - 1 ? ' and ' : ', ')}
          <Link
            as="a"
            href={product.href}
            target="_blank"
            rel="noopener"
            className="underline hover:no-underline"
          >
            {product.name}
          </Link>
        </Fragment>
      ))}{' '}
      🔥
    </div>
  );
}
