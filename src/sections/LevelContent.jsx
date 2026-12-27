import { useEffect, useState } from "react";
import { CertificatesShelf } from "../components/CertificatesShelf";
import { JemuranGallery } from "../components/JemuranGallery";
import { QuestModal } from "../components/QuestModal";
import { scrollToSection } from "../lib/scrollToSection";
import { isSupabaseConfigured, supabase } from "../lib/supabase";
import styles from "./LevelContent.module.css";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function LaunchpadContent({ hero, isLoading, loadError }) {
  return (
    <div className={styles.stack}>
      {isLoading && (
        <p className={styles.statusInfo} role="status">
          Memuat data dari luar angkasa...
        </p>
      )}
      {loadError && (
        <p className={styles.statusError} role="alert">
          {loadError}
        </p>
      )}
      <p className={styles.heroName}>{hero.name}</p>
      <p className={styles.heroRole}>{hero.role}</p>
      <p className={styles.heroTagline}>{hero.tagline}</p>
      <div className={styles.ctaRow}>
        <a
          href={hero.primaryCta.href}
          className={styles.btnPrimary}
          onClick={(event) => scrollToSection(hero.primaryCta.href, event)}
        >
          {hero.primaryCta.label}
        </a>
        <a
          href={hero.secondaryCta.href}
          className={styles.btnSecondary}
          onClick={(event) => scrollToSection(hero.secondaryCta.href, event)}
        >
          {hero.secondaryCta.label}
        </a>
      </div>
    </div>
  );
}

function HomePlanetContent({ about }) {
  return (
    <div className={styles.stack}>
      <div className={styles.infoBlock}>
        <span className={styles.blockLabel}>LATAR BELAKANG</span>
        <p className={styles.blockText}>{about.background}</p>
      </div>
      <div className={styles.infoBlock}>
        <span className={styles.blockLabel}>PENGALAMAN</span>
        <p className={styles.blockText}>{about.experience}</p>
      </div>
      <div className={styles.infoBlock}>
        <span className={styles.blockLabel}>SPESIALISASI</span>
        <p className={styles.blockText}>{about.specialization}</p>
      </div>

      <div>
        <span className={styles.blockLabel}>PERLENGKAPAN SKILL</span>
        <div className={styles.inventoryGrid}>
          {about.inventory.map((skill) => (
            <div key={skill.name} className={styles.inventorySlot}>
              <span className={styles.slotName}>{skill.name}</span>
              <span className={styles.slotCategory}>{skill.category}</span>
            </div>
          ))}
        </div>
      </div>

      <div className={styles.ctaRow}>
        <a
          href="/cv-andika.pdf"
          download="cv-andika.pdf"
          className={styles.btnPrimary}
        >
          {about.cvLabel}
        </a>
      </div>
    </div>
  );
}

function AsteroidBeltContent({ quests, onModalOpenChange }) {
  const [selectedQuest, setSelectedQuest] = useState(null);

  const handleOpenQuest = (quest) => {
    setSelectedQuest(quest);
    onModalOpenChange?.(true);
  };

  const handleCloseQuest = () => {
    setSelectedQuest(null);
    onModalOpenChange?.(false);
  };

  useEffect(() => {
    if (!selectedQuest) return undefined;

    const sectionEl = document.getElementById("sabuk-asteroid");
    if (!sectionEl) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry && !entry.isIntersecting) {
          setSelectedQuest(null);
          onModalOpenChange?.(false);
        }
      },
      { threshold: 0.05 },
    );

    observer.observe(sectionEl);
    return () => observer.disconnect();
  }, [selectedQuest, onModalOpenChange]);

  return (
    <div className={styles.stack}>
      <div className={styles.questGrid}>
        {quests.map((quest) => (
          <article key={quest.id} className={styles.questCard}>
            <div className={styles.questThumb} aria-label={quest.imageAlt}>
              {quest.imageUrl ? (
                <img
                  src={quest.imageUrl}
                  alt={quest.imageAlt}
                  className={styles.questImg}
                />
              ) : (
                <svg
                  viewBox="0 0 120 36"
                  className={`${styles.questSvg} pixelated`}
                  shapeRendering="crispEdges"
                >
                  <rect x="0" y="0" width="120" height="36" fill="#0B1030" />
                  <rect
                    x="8"
                    y="6"
                    width="24"
                    height="24"
                    fill={quest.accent}
                  />
                  <rect x="38" y="8" width="68" height="6" fill="#F4FAFF" />
                  <rect x="38" y="18" width="48" height="4" fill="#83D7EA" />
                  <rect x="38" y="25" width="32" height="4" fill="#FFD166" />
                </svg>
              )}
            </div>
            <h3 className={styles.questTitle}>{quest.title}</h3>
            <p className={styles.questSummary}>{quest.summary}</p>
            {quest.externalUrl ? (
              <a
                href={quest.externalUrl}
                target="_blank"
                rel="noreferrer"
                className={styles.btnPrimary}
              >
                {quest.externalLabel || "Buka Link"}
              </a>
            ) : (
              <button
                type="button"
                className={styles.btnPrimary}
                onClick={() => handleOpenQuest(quest)}
              >
                Lihat Detail
              </button>
            )}
          </article>
        ))}
      </div>

      <QuestModal quest={selectedQuest} onClose={handleCloseQuest} />
    </div>
  );
}

function SpaceStationContent({ services }) {
  return (
    <div className={styles.missionBoard}>
      {services.map((service) => (
        <article key={service.id} className={styles.missionNote}>
          <div className={styles.missionHeader}>
            <h3 className={styles.missionTitle}>{service.title}</h3>
            <span className={styles.missionTag}>{service.tag}</span>
          </div>
          <p className={styles.blockText}>{service.description}</p>
        </article>
      ))}
    </div>
  );
}

function GalacticCantinaContent({ testimonials }) {
  return (
    <div className={styles.npcList}>
      {testimonials.map((item) => (
        <article key={item.id} className={styles.npcDialog}>
          <div className={styles.npcHeader}>
            <span className={styles.npcName}>{item.npcName}</span>
            <span className={styles.npcRole}>{item.npcRole}</span>
          </div>
          <p className={styles.npcQuote}>{item.quote}</p>
        </article>
      ))}
    </div>
  );
}

function validateContactForm(formData) {
  const errors = {};
  const trimmedName = formData.nama.trim();
  const trimmedEmail = formData.email.trim();
  const trimmedMessage = formData.pesan.trim();

  if (trimmedName.length < 2) {
    errors.nama = "Nama minimal 2 karakter.";
  }
  if (!EMAIL_REGEX.test(trimmedEmail)) {
    errors.email = "Masukkan alamat email yang valid.";
  }
  if (trimmedMessage.length < 10) {
    errors.pesan = "Pesan minimal 10 karakter.";
  }

  return errors;
}

function CommSatelliteContent({ contact }) {
  const [formData, setFormData] = useState({ nama: "", email: "", pesan: "" });
  const [fieldErrors, setFieldErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitted(false);
    setSubmitError(null);

    const errors = validateContactForm(formData);
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    setFieldErrors({});
    setIsSubmitting(true);

    try {
      if (isSupabaseConfigured && supabase) {
        const { error } = await supabase.from("messages").insert([
          {
            name: formData.nama.trim(),
            email: formData.email.trim(),
            message: formData.pesan.trim(),
          },
        ]);

        if (error) {
          throw error;
        }
      }

      setSubmitted(true);
      setFormData({ nama: "", email: "", pesan: "" });
    } catch (err) {
      setSubmitError(
        err?.message || "Gagal mengirim pesan. Coba beberapa saat lagi.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className={styles.stack}>
      <p className={styles.emailLine}>Email: {contact.email}</p>

      <form className={styles.form} onSubmit={handleSubmit} noValidate>
        <label className={styles.field}>
          <span className={styles.label}>NAMA</span>
          <input
            type="text"
            placeholder="Nama kamu"
            className={styles.input}
            value={formData.nama}
            onChange={(e) =>
              setFormData((prev) => ({ ...prev, nama: e.target.value }))
            }
          />
          {fieldErrors.nama && (
            <span className={styles.fieldError}>{fieldErrors.nama}</span>
          )}
        </label>

        <label className={styles.field}>
          <span className={styles.label}>EMAIL</span>
          <input
            type="email"
            placeholder="email@contoh.com"
            className={styles.input}
            value={formData.email}
            onChange={(e) =>
              setFormData((prev) => ({ ...prev, email: e.target.value }))
            }
          />
          {fieldErrors.email && (
            <span className={styles.fieldError}>{fieldErrors.email}</span>
          )}
        </label>

        <label className={styles.field}>
          <span className={styles.label}>PESAN</span>
          <textarea
            rows={3}
            placeholder="Tulis pesanmu di sini..."
            className={styles.textarea}
            value={formData.pesan}
            onChange={(e) =>
              setFormData((prev) => ({ ...prev, pesan: e.target.value }))
            }
          />
          {fieldErrors.pesan && (
            <span className={styles.fieldError}>{fieldErrors.pesan}</span>
          )}
        </label>

        <div className={styles.ctaRow}>
          <button
            type="submit"
            className={styles.btnPrimary}
            disabled={isSubmitting}
          >
            {isSubmitting ? "Mengirim..." : "Kirim Pesan"}
          </button>
        </div>
      </form>

      {submitError && (
        <p className={styles.statusError} role="alert">
          {submitError}
        </p>
      )}

      {submitted && (
        <p className={styles.formNotice} role="status">
          {isSupabaseConfigured
            ? "Pesan berhasil dikirim ke Supabase! Terima kasih sudah menghubungi."
            : "Validasi berhasil! Isi file .env dengan kunci Supabase agar pesan tersimpan ke database."}
        </p>
      )}

      <div className={styles.socialRow} aria-label="Sosial media">
        {contact.socials.map((social) => (
          <a
            key={social.label}
            href={social.url}
            target="_blank"
            rel="noreferrer"
            className={styles.btnSecondary}
          >
            {social.label}
          </a>
        ))}
      </div>
    </div>
  );
}

export function LevelContent({
  levelId,
  portfolioData,
  isLoading,
  loadError,
  onModalOpenChange,
}) {
  switch (levelId) {
    case "stasiun-peluncuran":
      return (
        <LaunchpadContent
          hero={portfolioData.hero}
          isLoading={isLoading}
          loadError={loadError}
        />
      );
    case "planet-asal":
      return <HomePlanetContent about={portfolioData.about} />;
    case "sabuk-asteroid":
      return (
        <AsteroidBeltContent
          quests={portfolioData.quests}
          onModalOpenChange={onModalOpenChange}
        />
      );
    case "galeri-magang":
      return (
        <JemuranGallery
          items={portfolioData.internshipGallery}
          onModalOpenChange={onModalOpenChange}
        />
      );
    case "sertifikasi":
      return (
        <CertificatesShelf
          items={portfolioData.certificates}
          onModalOpenChange={onModalOpenChange}
        />
      );
    case "stasiun-luar-angkasa":
      return <SpaceStationContent services={portfolioData.services} />;
    case "kantin-galaksi":
      return (
        <GalacticCantinaContent testimonials={portfolioData.testimonials} />
      );
    case "mission-control":
      return <CommSatelliteContent contact={portfolioData.contact} />;
    default:
      return null;
  }
}
