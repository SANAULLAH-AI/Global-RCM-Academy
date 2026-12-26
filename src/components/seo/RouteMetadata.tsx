import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { INITIAL_ASSESSMENTS } from '../../data/assessments';
import { GLOSSARY_RECORDS } from '../../data/glossary';
import { LEARNING_ENGINE_LESSONS } from '../../data/lessons';
import { MASTER_DOMAINS } from '../../data/taxonomy';
import { TRAINING_SIMULATIONS } from '../../data/trainingLab';

const SITE_NAME = 'Global RCM Academy';
const DEFAULT_DESC =
  'Free, open-access education in Medical Billing, Medical Coding, Healthcare Administration, and Revenue Cycle Management from beginner to professional.';

const STATIC_PAGE_META: Record<string, { title: string; description: string }> = {
  '/': {
    title: 'Global RCM Academy — Healthcare Revenue Cycle Education',
    description: DEFAULT_DESC,
  },
  '/curriculum': {
    title: `Curriculum Overview — ${SITE_NAME}`,
    description: 'Explore 37 structured healthcare Revenue Cycle Management taxonomy domains and guided lesson tracks.',
  },
  '/learning-paths': {
    title: `Learning Paths — ${SITE_NAME}`,
    description: 'Step-by-step open-access RCM learning pathways from beginner foundations to operational leadership.',
  },
  '/lessons': {
    title: `Universal Learning Engine Lessons — ${SITE_NAME}`,
    description: 'Browse published medical billing, coding, claims, AR, compliance, and global healthcare lessons.',
  },
  '/glossary': {
    title: `Medical Billing & RCM Glossary — ${SITE_NAME}`,
    description: 'Search clear A–Z definitions for medical billing, coding, payer, compliance, and revenue cycle terminology.',
  },
  '/training-lab': {
    title: `Practical Training Lab — ${SITE_NAME}`,
    description: 'Practice fictional, zero-PHI simulations across intake, CMS-1500, UB-04, clearinghouse, and AR workflows.',
  },
  '/assessments': {
    title: `Practice Assessments — ${SITE_NAME}`,
    description: 'Test healthcare billing and RCM knowledge with open-access practice exams and instant feedback.',
  },
  '/careers': {
    title: `RCM Career Center — ${SITE_NAME}`,
    description: 'Explore medical billing and revenue cycle roles, pathways, interview prep, and remote readiness skills.',
  },
  '/taxonomy': {
    title: `Master Knowledge Taxonomy — ${SITE_NAME}`,
    description: 'Inspect the 37-domain healthcare revenue cycle taxonomy across US and international systems.',
  },
  '/search': {
    title: `Search Curriculum & Glossary — ${SITE_NAME}`,
    description: 'Search published lessons, glossary terms, courses, simulations, assessments, and career resources.',
  },
  '/certificates/verify': {
    title: `Verify Educational Certificate — ${SITE_NAME}`,
    description: 'Look up an individual Global RCM Academy completion certificate by its unique ID.',
  },
  '/about': {
    title: `About — ${SITE_NAME}`,
    description: 'Learn about the mission, editorial standards, and public open-access design of Global RCM Academy.',
  },
};

function setMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function setCanonical(url: string) {
  let link = document.head.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', url);
}

function isNoIndexPath(pathname: string): boolean {
  return (
    pathname.startsWith('/admin') ||
    pathname.startsWith('/learner') ||
    pathname === '/login' ||
    pathname === '/get-started' ||
    pathname === '/access-denied'
  );
}

export function RouteMetadata() {
  const { pathname } = useLocation();

  useEffect(() => {
    const cleanPath = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
    let title = STATIC_PAGE_META[cleanPath]?.title ?? `${SITE_NAME} — Open-Access RCM Learning`;
    let description = STATIC_PAGE_META[cleanPath]?.description ?? DEFAULT_DESC;
    let noIndex = isNoIndexPath(cleanPath);

    if (cleanPath.startsWith('/lessons/')) {
      const slug = decodeURIComponent(cleanPath.slice('/lessons/'.length));
      const lesson = LEARNING_ENGINE_LESSONS.find((l) => l.slug === slug);
      if (lesson) {
        title = `${lesson.title} — ${SITE_NAME}`;
        description = lesson.summary.slice(0, 158);
        if (lesson.governance.contentStatus !== 'published') noIndex = true;
      }
    } else if (cleanPath.startsWith('/glossary/')) {
      const slug = decodeURIComponent(cleanPath.slice('/glossary/'.length));
      const term = GLOSSARY_RECORDS.find((g) => g.slug === slug);
      if (term) {
        title = `${term.term} Definition — ${SITE_NAME}`;
        description = term.oneLineDefinition.slice(0, 158);
      }
    } else if (cleanPath.startsWith('/taxonomy/')) {
      const slug = decodeURIComponent(cleanPath.slice('/taxonomy/'.length));
      const domain = MASTER_DOMAINS.find((d) => d.slug === slug);
      if (domain) {
        title = `${domain.title} — ${SITE_NAME}`;
        description = (domain.summary || DEFAULT_DESC).slice(0, 158);
      }
    } else if (cleanPath.startsWith('/training-lab/')) {
      const slug = decodeURIComponent(cleanPath.slice('/training-lab/'.length));
      const sim = TRAINING_SIMULATIONS.find((s) => s.slug === slug);
      if (sim) {
        title = `${sim.title} — Training Lab | ${SITE_NAME}`;
        description = sim.summary.slice(0, 158);
      }
    } else if (cleanPath.startsWith('/assessments/')) {
      const slug = decodeURIComponent(cleanPath.slice('/assessments/'.length));
      const asmt = INITIAL_ASSESSMENTS.find((a) => a.slug === slug);
      if (asmt) {
        title = `${asmt.title} — ${SITE_NAME}`;
        description = (asmt.description || DEFAULT_DESC).slice(0, 158);
      }
    }

    document.title = title;
    setMeta('name', 'description', description);
    setMeta('property', 'og:title', title);
    setMeta('property', 'og:description', description);
    setMeta('name', 'twitter:title', title);
    setMeta('name', 'twitter:description', description);
    setMeta('name', 'robots', noIndex ? 'noindex, nofollow' : 'index, follow');

    const canonicalUrl = `${window.location.origin}${cleanPath}`;
    setMeta('property', 'og:url', canonicalUrl);
    setCanonical(canonicalUrl);
  }, [pathname]);

  return null;
}
