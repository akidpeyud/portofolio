import styles from './PixelArtLayers.module.css';

export function SkyLayerArt({ levelId }) {
  const starTint =
    levelId === 'stasiun-peluncuran' || levelId === 'planet-asal'
      ? '#F4FAFF'
      : '#83D7EA';

  return (
    <svg
      viewBox="0 0 160 60"
      preserveAspectRatio="xMidYMin slice"
      className={`${styles.layerSvg} pixelated`}
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      {/* Layer 1: Bintang jauh */}
      <rect x="12" y="10" width="2" height="2" fill={starTint} />
      <rect x="28" y="22" width="3" height="3" fill="#FFD166" />
      <rect x="46" y="8" width="2" height="2" fill="#F4FAFF" />
      <rect x="68" y="18" width="2" height="2" fill={starTint} />
      <rect x="86" y="12" width="3" height="3" fill="#F4FAFF" />
      <rect x="112" y="26" width="2" height="2" fill="#FFD166" />
      <rect x="134" y="10" width="2" height="2" fill={starTint} />
      <rect x="148" y="22" width="2" height="2" fill="#F4FAFF" />
    </svg>
  );
}

export function MidgroundLayerArt({ levelId }) {
  return (
    <svg
      viewBox="0 0 160 80"
      preserveAspectRatio="xMidYMax slice"
      className={`${styles.layerSvg} pixelated`}
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      {/* Nebula jauh */}
      <rect x="10" y="24" width="34" height="10" fill="#304B8E" opacity="0.45" />
      <rect x="18" y="20" width="20" height="4" fill="#4688BD" opacity="0.4" />
      <rect x="104" y="18" width="38" height="12" fill="#304B8E" opacity="0.45" />
      <rect x="112" y="14" width="22" height="4" fill="#83D7EA" opacity="0.35" />

      {levelId === 'stasiun-peluncuran' && (
        <g>
          {/* Menara peluncuran & roket pixel */}
          <rect x="106" y="28" width="6" height="42" fill="#304B8E" />
          <rect x="112" y="34" width="8" height="3" fill="#4688BD" />
          <rect x="120" y="22" width="12" height="38" fill="#F4FAFF" />
          <rect x="122" y="16" width="8" height="6" fill="#FFD166" />
          <rect x="124" y="28" width="4" height="6" fill="#83D7EA" />
          <rect x="116" y="54" width="4" height="8" fill="#4688BD" />
          <rect x="132" y="54" width="4" height="8" fill="#4688BD" />
          <rect x="122" y="60" width="8" height="8" fill="#FFD166" />
        </g>
      )}

      {levelId === 'planet-asal' && (
        <g>
          {/* Planet Asal biru besar */}
          <rect x="96" y="26" width="40" height="40" fill="#4688BD" />
          <rect x="102" y="22" width="28" height="48" fill="#4688BD" />
          <rect x="100" y="28" width="16" height="12" fill="#83D7EA" />
          <rect x="118" y="42" width="12" height="10" fill="#304B8E" />
          <rect x="104" y="48" width="8" height="6" fill="#304B8E" />
          {/* Bulan kecil */}
          <rect x="26" y="24" width="12" height="12" fill="#F4FAFF" />
          <rect x="29" y="27" width="4" height="4" fill="#83D7EA" />
        </g>
      )}

      {levelId === 'sabuk-asteroid' && (
        <g>
          {/* Gugusan asteroid tengah */}
          <rect x="18" y="28" width="18" height="14" fill="#304B8E" />
          <rect x="22" y="24" width="10" height="4" fill="#4688BD" />
          <rect x="24" y="32" width="4" height="4" fill="#0B1030" />

          <rect x="74" y="22" width="14" height="12" fill="#4688BD" />
          <rect x="78" y="26" width="4" height="4" fill="#0B1030" />

          <rect x="116" y="30" width="24" height="18" fill="#304B8E" />
          <rect x="120" y="26" width="14" height="4" fill="#83D7EA" />
          <rect x="124" y="36" width="6" height="5" fill="#0B1030" />
        </g>
      )}

      {levelId === 'stasiun-luar-angkasa' && (
        <g>
          {/* Stasiun Luar Angkasa berpanel surya */}
          <rect x="20" y="36" width="24" height="10" fill="#4688BD" />
          <rect x="22" y="38" width="20" height="6" fill="#83D7EA" />
          <rect x="44" y="39" width="14" height="4" fill="#F4FAFF" />
          <rect x="58" y="32" width="28" height="18" fill="#304B8E" />
          <rect x="64" y="36" width="16" height="8" fill="#FFD166" />
          <rect x="86" y="39" width="14" height="4" fill="#F4FAFF" />
          <rect x="100" y="36" width="24" height="10" fill="#4688BD" />
          <rect x="102" y="38" width="20" height="6" fill="#83D7EA" />
        </g>
      )}

      {levelId === 'kantin-galaksi' && (
        <g>
          {/* Kubah Kantin Galaksi & neon sign */}
          <rect x="94" y="42" width="44" height="24" fill="#304B8E" />
          <rect x="100" y="30" width="32" height="12" fill="#4688BD" />
          <rect x="106" y="26" width="20" height="4" fill="#83D7EA" />
          <rect x="102" y="48" width="10" height="8" fill="#FFD166" />
          <rect x="120" y="48" width="10" height="8" fill="#FFD166" />
          <rect x="24" y="38" width="22" height="10" fill="#0B1030" />
          <rect x="26" y="40" width="18" height="6" fill="#FFD166" />
        </g>
      )}

      {levelId === 'satelit-komunikasi' && (
        <g>
          {/* Satelit Komunikasi & sinyal */}
          <rect x="106" y="32" width="16" height="16" fill="#304B8E" />
          <rect x="90" y="36" width="16" height="8" fill="#4688BD" />
          <rect x="122" y="36" width="16" height="8" fill="#4688BD" />
          <rect x="112" y="24" width="4" height="8" fill="#F4FAFF" />
          <rect x="108" y="20" width="12" height="4" fill="#FFD166" />
          {/* Gelombang sinyal */}
          <rect x="102" y="14" width="6" height="2" fill="#83D7EA" />
          <rect x="120" y="14" width="6" height="2" fill="#83D7EA" />
          <rect x="108" y="10" width="12" height="2" fill="#FFD166" />
        </g>
      )}
    </svg>
  );
}

export function ForegroundLayerArt({ levelId }) {
  const trimColor =
    levelId === 'stasiun-peluncuran' || levelId === 'planet-asal'
      ? '#83D7EA'
      : levelId === 'stasiun-luar-angkasa' || levelId === 'kantin-galaksi'
        ? '#FFD166'
        : '#4688BD';

  return (
    <svg
      viewBox="0 0 160 28"
      preserveAspectRatio="xMidYMax slice"
      className={`${styles.layerSvg} pixelated`}
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      {/* Layer 3: Objek depan (asteroid melayang & satelit mini) */}
      <rect x="0" y="18" width="160" height="10" fill="#0B1030" />
      <rect x="0" y="16" width="160" height="2" fill={trimColor} />

      {/* Asteroid kiri */}
      <rect x="14" y="6" width="10" height="8" fill="#304B8E" />
      <rect x="16" y="4" width="6" height="2" fill="#4688BD" />
      <rect x="18" y="8" width="2" height="2" fill="#0B1030" />

      {/* Satelit mini tengah */}
      <rect x="74" y="6" width="6" height="6" fill="#F4FAFF" />
      <rect x="68" y="8" width="6" height="2" fill={trimColor} />
      <rect x="80" y="8" width="6" height="2" fill={trimColor} />

      {/* Asteroid kanan */}
      <rect x="132" y="4" width="12" height="9" fill="#304B8E" />
      <rect x="135" y="2" width="6" height="2" fill={trimColor} />
      <rect x="136" y="7" width="3" height="2" fill="#0B1030" />
    </svg>
  );
}
