import { Link } from 'ui';

const END_OF_SERVICE_DATE = 'January 31, 2027';
const ETHOS_URL = 'https://www.hatsprotocol.xyz/ethos';
const SELF_HOSTING_URL = 'https://github.com/Hats-Protocol/hats-anchor-app#running-hats-yourself';

const LINK_CLASSES = 'whitespace-nowrap font-medium text-amber-950 underline underline-offset-2 hover:text-amber-800';

/**
 * Viewport-anchored elements offset themselves by `--banner-height`. The banner is its only writer,
 * so an app that doesn't render the banner falls back to an offset of 0px.
 */
const BANNER_HEIGHT_CSS = ':root{--banner-height:44px}';

/** Render as the first child of `body`, outside the app's positioned root element. */
const SunsetBanner = () => (
  <>
    <style dangerouslySetInnerHTML={{ __html: BANNER_HEIGHT_CSS }} />

    <div
      role='region'
      aria-label='End of service notice'
      className='sticky top-0 z-20 flex h-[var(--banner-height)] w-full items-center justify-center border-b border-amber-300 bg-amber-100 px-4 text-center text-xs text-amber-950 md:text-sm'
    >
      <p>
        <span className='font-semibold'>This app shuts down on {END_OF_SERVICE_DATE}.</span>{' '}
        <span className='xs:inline hidden'>
          Hats Protocol remains{' '}
          <Link href={ETHOS_URL} isExternal className={LINK_CLASSES}>
            unchanged onchain
          </Link>
          .{' '}
        </span>
        <Link href={SELF_HOSTING_URL} isExternal className={LINK_CLASSES}>
          Run the app yourself
        </Link>
      </p>
    </div>
  </>
);

export { SunsetBanner };
