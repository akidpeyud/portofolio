import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import styles from './CertificatesShelf.module.css';

// Variasi warna, ukuran, dan kemiringan punggung dokumen arsip
const SPINE_STYLES = [
  { color: '#4688BD', stripe: '#FFD166', w: 46, h: 132, wD: 64, hD: 172, tilt: 0 },
  { color: '#304B8E', stripe: '#83D7EA', w: 40, h: 118, wD: 54, hD: 152, tilt: -3 },
  { color: '#83D7EA', stripe: '#0B1030', w: 44, h: 126, wD: 60, hD: 164, tilt: 2 },
  { color: '#4688BD', stripe: '#F4FAFF', w: 48, h: 136, wD: 66, hD: 178, tilt: -1 },
  { color: '#304B8E', stripe: '#FFD166', w: 42, h: 122, wD: 58, hD: 158, tilt: 3 },
  { color: '#4688BD', stripe: '#83D7EA', w: 44, h: 130, wD: 62, hD: 168, tilt: -2 },
  { color: '#83D7EA', stripe: '#304B8E', w: 40, h: 120, wD: 56, hD: 156, tilt: 1 },
  { color: '#304B8E', stripe: '#F4FAFF', w: 46, h: 134, wD: 64, hD: 174, tilt: -2 },
];

function chunkItems(items, perShelf) {
  const rows = [];
  for (let i = 0; i < items.length; i += perShelf) {
    rows.push(items.slice(i, i + perShelf));
  }
  return rows;
}

function getPreviewPosition(rect) {
  const cardW = Math.min(320, window.innerWidth - 24);
  const cardH = 310;
  const gap = 14;

  let left = rect.left + rect.width / 2 - cardW / 2;
  left = Math.max(12, Math.min(window.innerWidth - cardW - 12, left));

  let top = rect.top - cardH - gap;
  if (top < 76) {
    top = rect.bottom + gap;
  }
  if (top + cardH > window.innerHeight - 12) {
    top = Math.max(12, window.innerHeight - cardH - 12);
  }

  return { left, top };
}

function ExternalOpenIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      width="20"
      height="20"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      <rect x="2" y="4" width="2" height="10" fill="currentColor" />
      <rect x="2" y="12" width="10" height="2" fill="currentColor" />
      <rect x="2" y="4" width="5" height="2" fill="currentColor" />
      <rect x="10" y="9" width="2" height="5" fill="currentColor" />
      <rect x="9" y="2" width="5" height="2" fill="currentColor" />
      <rect x="12" y="2" width="2" height="5" fill="currentColor" />
      <rect x="10" y="4" width="2" height="2" fill="currentColor" />
      <rect x="8" y="6" width="2" height="2" fill="currentColor" />
      <rect x="6" y="8" width="2" height="2" fill="currentColor" />
    </svg>
  );
}

export function CertificatesShelf({ items = [], onModalOpenChange }) {
  const [preview, setPreview] = useState(null);
  const [previewImgError, setPreviewImgError] = useState(false);
  const [modalItem, setModalItem] = useState(null);
  const [modalImgError, setModalImgError] = useState(false);
  const triggerRef = useRef(null);
  const lastTouchSpineId = useRef(null);

  const shelves = useMemo(() => chunkItems(items, 4), [items]);

  const showPreview = useCallback((item, element) => {
    if (!element) return;
    setPreviewImgError(false);
    setPreview({ item, pos: getPreviewPosition(element.getBoundingClientRect()) });
  }, []);

  const hidePreview = useCallback(() => {
    setPreview(null);
    lastTouchSpineId.current = null;
  }, []);

  const openModal = useCallback(
    (item, element) => {
      triggerRef.current = element;
      setModalImgError(false);
      setPreview(null);
      setModalItem(item);
      onModalOpenChange?.(true);
    },
    [onModalOpenChange]
  );

  const closeModal = useCallback(() => {
    setModalItem(null);
    onModalOpenChange?.(false);
    window.requestAnimationFrame(() => {
      triggerRef.current?.focus();
    });
  }, [onModalOpenChange]);

  // Tutup preview saat scroll / resize agar posisinya tidak melayang di tempat salah
  useEffect(() => {
    if (!preview) return undefined;
    const clear = () => hidePreview();
    window.addEventListener('scroll', clear, { passive: true });
    window.addEventListener('resize', clear);
    return () => {
      window.removeEventListener('scroll', clear);
      window.removeEventListener('resize', clear);
    };
  }, [preview, hidePreview]);

  // Modal: Esc + auto-close saat keluar dari section #sertifikasi
  useEffect(() => {
    if (!modalItem) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        closeModal();
      }
    };

    const sectionEl = document.getElementById('sertifikasi');
    let observer;
    if (sectionEl) {
      observer = new IntersectionObserver(
        (entries) => {
          if (entries[0] && !entries[0].isIntersecting) {
            closeModal();
          }
        },
        { threshold: 0.05 }
      );
      observer.observe(sectionEl);
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      observer?.disconnect();
    };
  }, [modalItem, closeModal]);

  const handleSpinePointerDown = (event, item) => {
    // Pada layar sentuh: tap pertama tampilkan preview, tap kedua buka modal
    if (event.pointerType === 'touch') {
      if (lastTouchSpineId.current !== item.id) {
        event.preventDefault();
        lastTouchSpineId.current = item.id;
        showPreview(item, event.currentTarget);
      } else {
        lastTouchSpineId.current = null;
      }
    }
  };

  const handleSpineClick = (event, item) => {
    // Jika baru saja ditap pertama kali pada perangkat sentuh, jangan langsung buka modal
    if (lastTouchSpineId.current === item.id) {
      return;
    }
    openModal(item, event.currentTarget);
  };

  const externalHref = modalItem?.file || modalItem?.url || '';

  return (
    <div
      className={styles.cabinet}
      aria-label="Rak arsip sertifikat"
      onClick={(event) => {
        if (event.target === event.currentTarget) hidePreview();
      }}
    >
      {shelves.map((row, rowIdx) => (
        <div key={rowIdx} className={styles.shelfUnit}>
          <div className={styles.spineRow}>
            {row.map((item, colIdx) => {
              const globalIdx = rowIdx * 4 + colIdx;
              const styleDef = SPINE_STYLES[globalIdx % SPINE_STYLES.length];
              const isActive = preview?.item.id === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`${styles.spine} ${isActive ? styles.spineActive : ''}`}
                  style={{
                    '--spine-color': styleDef.color,
                    '--spine-stripe': styleDef.stripe,
                    '--spine-w': `${styleDef.w}px`,
                    '--spine-h': `${styleDef.h}px`,
                    '--spine-w-desktop': `${styleDef.wD}px`,
                    '--spine-h-desktop': `${styleDef.hD}px`,
                    '--spine-tilt': `${styleDef.tilt}deg`,
                  }}
                  aria-label={item.title}
                  onMouseEnter={(e) => showPreview(item, e.currentTarget)}
                  onMouseLeave={hidePreview}
                  onFocus={(e) => showPreview(item, e.currentTarget)}
                  onBlur={hidePreview}
                  onPointerDown={(e) => handleSpinePointerDown(e, item)}
                  onClick={(e) => handleSpineClick(e, item)}
                />
              );
            })}
          </div>
          <div className={styles.plank} aria-hidden="true" />
        </div>
      ))}

      {/* Preview melayang saat hover / fokus / tap pertama */}
      {preview && (
        <div
          className={styles.previewCard}
          style={{ left: `${preview.pos.left}px`, top: `${preview.pos.top}px` }}
          aria-hidden="true"
        >
          <div className={styles.previewMedia}>
            {preview.item.image && !previewImgError ? (
              <img
                src={preview.item.image}
                alt=""
                loading="lazy"
                className={styles.previewImg}
                onError={() => setPreviewImgError(true)}
              />
            ) : (
              <span className={styles.previewFallback}>
                {preview.item.title}
              </span>
            )}
          </div>
          <div className={styles.previewMeta}>
            <span className={styles.previewTitle}>{preview.item.title}</span>
            <span className={styles.previewSub}>
              {[preview.item.issuer, preview.item.year]
                .filter(Boolean)
                .join(' • ')}
            </span>
          </div>
        </div>
      )}

      {/* Modal bersih: hanya gambar sertifikat + ikon kecil buka file/link jika ada */}
      {modalItem && (
        <div
          className={styles.overlay}
          role="dialog"
          aria-modal="true"
          aria-label={modalItem.title}
          onClick={closeModal}
        >
          {externalHref && (
            <a
              href={externalHref}
              target="_blank"
              rel="noreferrer"
              className={styles.openLinkIcon}
              aria-label={`Buka dokumen asli ${modalItem.title} di tab baru`}
              onClick={(event) => event.stopPropagation()}
            >
              <ExternalOpenIcon />
            </a>
          )}

          {modalItem.image && !modalImgError ? (
            <img
              src={modalItem.image}
              alt={modalItem.title}
              loading="lazy"
              className={styles.modalImg}
              onError={() => setModalImgError(true)}
            />
          ) : (
            <p className={styles.modalFallback}>{modalItem.title}</p>
          )}
        </div>
      )}
    </div>
  );
}
