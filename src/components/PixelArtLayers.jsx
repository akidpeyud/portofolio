import asteroid1Png from '../assets/space/asteroid-1.png';
import asteroid2Png from '../assets/space/asteroid-2.png';
import asteroid3Png from '../assets/space/asteroid-3.png';
import planet1Webp from '../assets/space/planet-1.webp';
import planet2Webp from '../assets/space/planet-2.webp';
import satelitPng from '../assets/space/satelit.png';
import styles from './PixelArtLayers.module.css';

// Variasi planet-1.webp dan planet-2.webp bergantian di 6 level:
// ukuran, posisi, flip, dan hue-rotate berbeda agar tiap level unik.
const PLANET_VARIANTS = {
  'stasiun-peluncuran': {
    src: planet1Webp,
    widthMobile: '190px',
    widthDesktop: '300px',
    position: { left: '-6%', bottom: '2%' },
    flip: false,
    hue: '0deg',
  },
  'planet-asal': {
    src: planet2Webp,
    widthMobile: '180px',
    widthDesktop: '270px',
    position: { right: '-4%', top: '6%' },
    flip: true,
    hue: '20deg',
  },
  'sabuk-asteroid': {
    src: planet1Webp,
    widthMobile: '150px',
    widthDesktop: '230px',
    position: { left: '4%', top: '4%' },
    flip: true,
    hue: '165deg',
  },
  'galeri-magang': {
    src: planet2Webp,
    widthMobile: '175px',
    widthDesktop: '260px',
    position: { right: '-3%', top: '8%' },
    flip: false,
    hue: '215deg',
  },
  'stasiun-luar-angkasa': {
    src: planet2Webp,
    widthMobile: '200px',
    widthDesktop: '310px',
    position: { right: '-5%', bottom: '4%' },
    flip: false,
    hue: '-40deg',
  },
  'kantin-galaksi': {
    src: planet1Webp,
    widthMobile: '165px',
    widthDesktop: '250px',
    position: { right: '6%', top: '6%' },
    flip: false,
    hue: '265deg',
  },
  'satelit-komunikasi': {
    src: planet2Webp,
    widthMobile: '155px',
    widthDesktop: '240px',
    position: { left: '-3%', bottom: '6%' },
    flip: true,
    hue: '95deg',
  },
};

const FOREGROUND_OBJECTS = {
  'stasiun-peluncuran': [
    { src: asteroid1Png, wMobile: '40px', wDesktop: '56px', pos: { left: '3%', bottom: '18%' } },
    { src: satelitPng, wMobile: '44px', wDesktop: '64px', pos: { right: '3%', bottom: '22%' }, desktopOnly: true },
  ],
  'planet-asal': [
    { src: asteroid2Png, wMobile: '38px', wDesktop: '52px', pos: { right: '4%', bottom: '16%' } },
    { src: asteroid3Png, wMobile: '34px', wDesktop: '48px', pos: { left: '4%', bottom: '26%' }, desktopOnly: true },
  ],
  'sabuk-asteroid': [
    { src: asteroid1Png, wMobile: '42px', wDesktop: '58px', pos: { left: '2%', bottom: '20%' } },
    { src: asteroid2Png, wMobile: '36px', wDesktop: '54px', pos: { right: '3%', bottom: '14%' } },
    { src: asteroid3Png, wMobile: '32px', wDesktop: '46px', pos: { right: '10%', bottom: '34%' }, desktopOnly: true },
  ],
  'galeri-magang': [
    { src: asteroid3Png, wMobile: '36px', wDesktop: '52px', pos: { left: '3%', bottom: '18%' } },
    { src: satelitPng, wMobile: '42px', wDesktop: '60px', pos: { right: '3%', bottom: '20%' }, desktopOnly: true },
  ],
  'stasiun-luar-angkasa': [
    { src: satelitPng, wMobile: '46px', wDesktop: '68px', pos: { left: '3%', bottom: '18%' } },
    { src: asteroid3Png, wMobile: '34px', wDesktop: '48px', pos: { right: '4%', bottom: '24%' }, desktopOnly: true },
  ],
  'kantin-galaksi': [
    { src: asteroid2Png, wMobile: '38px', wDesktop: '52px', pos: { right: '3%', bottom: '18%' } },
    { src: asteroid1Png, wMobile: '36px', wDesktop: '50px', pos: { left: '4%', bottom: '22%' }, desktopOnly: true },
  ],
  'satelit-komunikasi': [
    { src: satelitPng, wMobile: '48px', wDesktop: '72px', pos: { right: '3%', bottom: '18%' } },
    { src: asteroid2Png, wMobile: '36px', wDesktop: '50px', pos: { left: '3%', bottom: '20%' }, desktopOnly: true },
  ],
};

export function MidgroundLayerArt({ levelId, isDesktop = true }) {
  const variant =
    PLANET_VARIANTS[levelId] ?? PLANET_VARIANTS['stasiun-peluncuran'];

  return (
    <div className={styles.planetStage} aria-hidden="true">
      <img
        src={variant.src}
        alt=""
        className={`${styles.planetImg} pixelated`}
        style={{
          width: isDesktop ? variant.widthDesktop : variant.widthMobile,
          ...variant.position,
          transform: variant.flip ? 'scaleX(-1)' : 'none',
          filter: `hue-rotate(${variant.hue})`,
        }}
      />
    </div>
  );
}

export function ForegroundLayerArt({ levelId, isDesktop = true }) {
  const items =
    FOREGROUND_OBJECTS[levelId] ?? FOREGROUND_OBJECTS['stasiun-peluncuran'];

  return (
    <div className={styles.foregroundStage} aria-hidden="true">
      {items
        .filter((item) => isDesktop || !item.desktopOnly)
        .map((item, idx) => (
          <img
            key={idx}
            src={item.src}
            alt=""
            className={`${styles.foregroundImg} pixelated`}
            style={{
              width: isDesktop ? item.wDesktop : item.wMobile,
              ...item.pos,
            }}
          />
        ))}
    </div>
  );
}
