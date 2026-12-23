import { useEffect, useState } from 'react';
import {
  ABOUT_DATA,
  CERTIFICATES_DATA,
  CONTACT_DATA,
  GALLERY_DATA,
  HERO_DATA,
  INTERNSHIP_GALLERY_DATA,
  QUESTS_DATA,
  SERVICES_DATA,
  TESTIMONIALS_DATA,
} from '../data/portfolioData';
import { isSupabaseConfigured, supabase } from '../lib/supabase';

const FALLBACK_DATA = {
  hero: HERO_DATA,
  about: ABOUT_DATA,
  quests: QUESTS_DATA,
  internshipGallery: GALLERY_DATA.length > 0 ? GALLERY_DATA : INTERNSHIP_GALLERY_DATA,
  certificates: CERTIFICATES_DATA,
  services: SERVICES_DATA,
  testimonials: TESTIMONIALS_DATA,
  contact: CONTACT_DATA,
};

export function usePortfolioData() {
  const [data, setData] = useState(FALLBACK_DATA);
  const [isLoading, setIsLoading] = useState(isSupabaseConfigured);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) {
      return undefined;
    }

    let isMounted = true;

    async function loadFromSupabase() {
      setIsLoading(true);
      setError(null);

      try {
        const [
          profileRes,
          skillsRes,
          experiencesRes,
          projectsRes,
          servicesRes,
          testimonialsRes,
        ] = await Promise.all([
          supabase.from('profile').select('*').limit(1).maybeSingle(),
          supabase
            .from('skills')
            .select('*')
            .order('sort_order', { ascending: true }),
          supabase
            .from('experiences')
            .select('*')
            .order('sort_order', { ascending: true }),
          supabase
            .from('projects')
            .select('*')
            .order('sort_order', { ascending: true }),
          supabase
            .from('services')
            .select('*')
            .order('sort_order', { ascending: true }),
          supabase
            .from('testimonials')
            .select('*')
            .order('sort_order', { ascending: true }),
        ]);

        const firstError =
          profileRes.error ||
          skillsRes.error ||
          experiencesRes.error ||
          projectsRes.error ||
          servicesRes.error ||
          testimonialsRes.error;

        if (firstError) {
          throw firstError;
        }

        if (!isMounted) return;

        const profileRow = profileRes.data;
        const experiencesList = experiencesRes.data ?? [];

        const mappedHero = profileRow
          ? {
              ...HERO_DATA,
              name: profileRow.name || HERO_DATA.name,
              role: profileRow.role || HERO_DATA.role,
              tagline: profileRow.tagline || HERO_DATA.tagline,
            }
          : HERO_DATA;

        const experienceText =
          profileRow?.experience_summary ||
          (experiencesList.length > 0
            ? experiencesList
                .map((exp) =>
                  [exp.title, exp.organization, exp.period]
                    .filter(Boolean)
                    .join(' • ')
                )
                .join(' | ')
            : ABOUT_DATA.experience);

        const mappedAbout = {
          background: profileRow?.background || ABOUT_DATA.background,
          experience: experienceText,
          specialization:
            profileRow?.specialization || ABOUT_DATA.specialization,
          cvUrl: profileRow?.cv_url || ABOUT_DATA.cvUrl,
          cvLabel: ABOUT_DATA.cvLabel,
          inventory:
            (skillsRes.data ?? []).length > 0
              ? skillsRes.data.map((skill) => ({
                  name: skill.name,
                  category: skill.category,
                }))
              : ABOUT_DATA.inventory,
        };

        const mappedQuests =
          (projectsRes.data ?? []).length > 0
            ? projectsRes.data.map((item) => ({
                id: item.id,
                title: item.title,
                summary: item.summary,
                imageUrl: item.image_url,
                imageAlt: item.image_alt || item.title,
                accent: item.accent || '#83D7EA',
                problem: item.problem,
                role: item.role,
                process: item.process,
                result: item.result,
                demoUrl: item.demo_url || '#',
                githubUrl: item.github_url || '#',
              }))
            : QUESTS_DATA;

        const mappedServices = (servicesRes.data ?? []).map((item) => ({
          id: item.id,
          title: item.title,
          description: item.description,
          tag: item.tag || 'Misi',
        }));

        const mappedTestimonials = (testimonialsRes.data ?? []).map((item) => ({
          id: item.id,
          npcName: item.npc_name,
          npcRole: item.npc_role,
          quote: item.quote,
        }));

        const mappedContact = {
          email: profileRow?.email || CONTACT_DATA.email,
          socials:
            Array.isArray(profileRow?.socials) && profileRow.socials.length > 0
              ? profileRow.socials
              : CONTACT_DATA.socials,
        };

        setData({
          hero: mappedHero,
          about: mappedAbout,
          quests: mappedQuests,
          internshipGallery: GALLERY_DATA.length > 0 ? GALLERY_DATA : INTERNSHIP_GALLERY_DATA,
          certificates: CERTIFICATES_DATA,
          services: mappedServices,
          testimonials: mappedTestimonials,
          contact: mappedContact,
        });
      } catch (err) {
        if (!isMounted) return;
        setError(
          err?.message || 'Gagal memuat data dari Supabase. Menampilkan data cadangan.'
        );
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    loadFromSupabase();

    return () => {
      isMounted = false;
    };
  }, []);

  return { data, isLoading, error };
}
