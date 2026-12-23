import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Download,
  ExternalLink,
  Upload,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ProgressBar } from '../components/learning/ProgressBar';
import { SearchInput } from '../components/search/SearchInput';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { MetaRow } from '../components/ui/MetaText';
import { PageContainer } from '../components/ui/PageContainer';
import { PageHeader } from '../components/ui/PageHeader';
import { EmptyState, ErrorNotice } from '../components/ui/States';
import { ALPHABET } from '../data/glossary';
import {
  DEPARTMENT_GROUPS,
  exportTaxonomyJson,
  INTERNATIONAL_FRAMEWORKS,
  MASTER_DOMAINS,
  SPECIALTY_CATEGORIES,
  TAXONOMY_CONCEPTS,
  validateTaxonomy,
  validateTaxonomyImportJson,
} from '../data/taxonomy';
import { useProgress } from '../hooks/useProgress';
import { ROUTES } from '../routes/routes';
import type { DifficultyLevel } from '../types/models';
import type {
  KnowledgeClassification,
  MasterDomain,
  TaxonomyJurisdiction,
  VerificationFlag,
} from '../types/taxonomy';
import { filterMasterDomains, filterTaxonomyConcepts } from '../utils/taxonomySearch';

type ExplorerTab = 'domains' | 'concepts' | 'specialties' | 'global' | 'validation';

const DIFFICULTIES: (DifficultyLevel | 'All')[] = [
  'All',
  'Absolute Beginner',
  'Beginner',
  'Intermediate',
  'Advanced',
  'Professional',
];

const CLASSIFICATIONS: (KnowledgeClassification | 'All')[] = [
  'All',
  'definition',
  'terminology',
  'procedure',
  'coding-system',
  'regulation',
  'payer-policy',
  'workflow',
  'calculation',
  'financial-concept',
  'software-operation',
  'professional-skill',
  'scenario',
];

const JURISDICTIONS: (TaxonomyJurisdiction | 'All')[] = [
  'All',
  'United States',
  'Global',
  'International Comparison',
];

function VerificationText({ flag }: { flag: VerificationFlag }) {
  const map: Record<VerificationFlag, { label: string; color: string }> = {
    standard: { label: 'Standard', color: 'text-[#64748B]' },
    regulated: { label: 'Regulated · Verify', color: 'text-[#B45309]' },
    'annually-updated': { label: 'Annually Updated', color: 'text-[#0E7490]' },
    'payer-specific': { label: 'Payer-Specific', color: 'text-[#7C3AED]' },
  };
  const info = map[flag];
  return <span className={`text-[11px] font-medium ${info.color}`}>{info.label}</span>;
}

export function TaxonomyExplorerPage() {
  const [tab, setTab] = useState<ExplorerTab>('domains');
  const [query, setQuery] = useState('');
  const [deptGroup, setDeptGroup] = useState<MasterDomain['departmentGroup'] | 'All'>('All');
  const [difficulty, setDifficulty] = useState<DifficultyLevel | 'All'>('All');
  const [classification, setClassification] = useState<KnowledgeClassification | 'All'>('All');
  const [jurisdiction, setJurisdiction] = useState<TaxonomyJurisdiction | 'All'>('All');
  const [letter, setLetter] = useState<string>('ALL');
  const [expandedGroups, setExpandedGroups] = useState<Record<string, boolean>>({
    'Foundations & Clinical Context': true,
    'Patient Access & Coverage': true,
  });

  // Import/export validation preview state
  const [importDraft, setImportDraft] = useState('');
  const [importResult, setImportResult] = useState<{ ok: boolean; message: string } | null>(null);

  const { progress } = useProgress();
  const report = useMemo(() => validateTaxonomy(), []);

  const filteredDomains = useMemo(
    () => filterMasterDomains({ query, departmentGroup: deptGroup, difficulty, classification, jurisdiction, letter }),
    [query, deptGroup, difficulty, classification, jurisdiction, letter]
  );

  const filteredConcepts = useMemo(
    () => filterTaxonomyConcepts({ query, departmentGroup: deptGroup, difficulty, classification, jurisdiction, letter }),
    [query, deptGroup, difficulty, classification, jurisdiction, letter]
  );

  const filteredSpecialties = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SPECIALTY_CATEGORIES.filter((s) => {
      if (letter !== 'ALL' && !s.name.toUpperCase().startsWith(letter)) return false;
      if (!q) return true;
      return (
        s.name.toLowerCase().includes(q) ||
        s.billingDifferences.join(' ').toLowerCase().includes(q) ||
        s.keyFocusAreas.join(' ').toLowerCase().includes(q)
      );
    });
  }, [query, letter]);

  const resetFilters = () => {
    setQuery('');
    setDeptGroup('All');
    setDifficulty('All');
    setClassification('All');
    setJurisdiction('All');
    setLetter('ALL');
  };

  const handleDownloadJson = () => {
    const payload = exportTaxonomyJson();
    const blob = new Blob([payload], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'global-rcm-academy-taxonomy.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const toggleGroup = (name: string) => {
    setExpandedGroups((prev) => ({ ...prev, [name]: !prev[name] }));
  };

  const overallSamplePct = Math.round(
    (Math.min(progress.completedLessonIds.length, 6) / 6) * 100
  );

  return (
    <div className="py-10 lg:py-12">
      <PageContainer width="wide">
        <PageHeader
          breadcrumbs={[{ label: 'Home', to: ROUTES.home }, { label: 'Master Knowledge Explorer' }]}
          kicker="Master RCM Taxonomy · Architecture Phase"
          title="Knowledge Taxonomy Explorer"
          description="Structured classification of 37 Master Domains covering US healthcare revenue cycle operations alongside separate international frameworks. Populated sample concepts are explicitly distinguished from structural outlines and placeholders."
          actions={
            <Button variant="outline" size="sm" onClick={handleDownloadJson}>
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Export JSON</span>
            </Button>
          }
        />

        {/* Actual Live Counts Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-8">
          <Card padding="sm">
            <p className="text-[11px] text-[#64748B]">Master Domains</p>
            <p className="mt-1 font-display text-2xl font-bold text-[#0B1F3A] tabular-nums">{report.totalDomains}</p>
          </Card>
          <Card padding="sm">
            <p className="text-[11px] text-[#64748B]">Categories</p>
            <p className="mt-1 font-display text-2xl font-bold text-[#0B1F3A] tabular-nums">{report.totalCategories}</p>
          </Card>
          <Card padding="sm">
            <p className="text-[11px] text-[#64748B]">Topics</p>
            <p className="mt-1 font-display text-2xl font-bold text-[#0B1F3A] tabular-nums">{report.totalTopics}</p>
          </Card>
          <Card padding="sm">
            <p className="text-[11px] text-[#64748B]">Subtopics</p>
            <p className="mt-1 font-display text-2xl font-bold text-[#0B1F3A] tabular-nums">{report.totalSubtopics}</p>
          </Card>
          <Card padding="sm">
            <p className="text-[11px] text-[#64748B]">Sample Concepts</p>
            <p className="mt-1 font-display text-2xl font-bold text-[#0F766E] tabular-nums">{report.populatedConcepts}</p>
          </Card>
          <Card padding="sm">
            <p className="text-[11px] text-[#64748B]">Specialties</p>
            <p className="mt-1 font-display text-2xl font-bold text-[#0B1F3A] tabular-nums">{SPECIALTY_CATEGORIES.length}</p>
          </Card>
        </div>

        {/* View Tabs */}
        <div className="mb-6 flex flex-wrap gap-1.5 rounded-lg bg-[#E2E8F0]/70 p-1 w-fit max-w-full overflow-x-auto">
          {[
            { id: 'domains', label: `Domains (${report.totalDomains})` },
            { id: 'concepts', label: `Concept Records (${report.totalConcepts})` },
            { id: 'specialties', label: `Specialties (${SPECIALTY_CATEGORIES.length})` },
            { id: 'global', label: `Global Frameworks (${INTERNATIONAL_FRAMEWORKS.length})` },
            { id: 'validation', label: 'Validation & Export' },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id as ExplorerTab)}
              className={`rounded-md px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                tab === t.id ? 'bg-white text-[#0B1F3A] shadow-xs' : 'text-[#475569] hover:text-[#0B1F3A]'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Search & Filters (shown on browsing tabs) */}
        {tab !== 'validation' && tab !== 'global' && (
          <Card padding="md" className="mb-6">
            <div className="grid gap-3 md:grid-cols-12 md:items-end">
              <div className="md:col-span-4">
                <label htmlFor="tax-search" className="block text-xs font-medium text-[#334155] mb-1">
                  Search (exact, abbreviations, synonyms)
                </label>
                <SearchInput
                  id="tax-search"
                  value={query}
                  onChange={setQuery}
                  placeholder="e.g. CARC, NCCI, 837, eligibility, DRG..."
                />
              </div>
              <div className="md:col-span-3">
                <label htmlFor="tax-dept" className="block text-xs font-medium text-[#334155] mb-1">
                  Department Group
                </label>
                <select
                  id="tax-dept"
                  value={deptGroup}
                  onChange={(e) => setDeptGroup(e.target.value as MasterDomain['departmentGroup'] | 'All')}
                  className="h-10 w-full rounded-md border border-[#CBD5E1] bg-white px-2.5 text-xs focus:border-[#0F766E] focus:outline-none"
                >
                  <option value="All">All department groups</option>
                  {DEPARTMENT_GROUPS.map((g) => (
                    <option key={g} value={g}>{g}</option>
                  ))}
                </select>
              </div>
              <div className="md:col-span-2">
                <label htmlFor="tax-diff" className="block text-xs font-medium text-[#334155] mb-1">
                  Difficulty
                </label>
                <select
                  id="tax-diff"
                  value={difficulty}
                  onChange={(e) => setDifficulty(e.target.value as DifficultyLevel | 'All')}
                  className="h-10 w-full rounded-md border border-[#CBD5E1] bg-white px-2.5 text-xs focus:border-[#0F766E] focus:outline-none"
                >
                  {DIFFICULTIES.map((d) => <option key={d} value={d}>{d === 'All' ? 'All levels' : d}</option>)}
                </select>
              </div>
              <div className="md:col-span-3 grid grid-cols-2 gap-2">
                <div>
                  <label htmlFor="tax-cls" className="block text-xs font-medium text-[#334155] mb-1">
                    Type
                  </label>
                  <select
                    id="tax-cls"
                    value={classification}
                    onChange={(e) => setClassification(e.target.value as KnowledgeClassification | 'All')}
                    className="h-10 w-full rounded-md border border-[#CBD5E1] bg-white px-2 text-xs focus:border-[#0F766E] focus:outline-none"
                  >
                    {CLASSIFICATIONS.map((c) => <option key={c} value={c}>{c === 'All' ? 'All types' : c}</option>)}
                  </select>
                </div>
                <div>
                  <label htmlFor="tax-jur" className="block text-xs font-medium text-[#334155] mb-1">
                    Region
                  </label>
                  <select
                    id="tax-jur"
                    value={jurisdiction}
                    onChange={(e) => setJurisdiction(e.target.value as TaxonomyJurisdiction | 'All')}
                    className="h-10 w-full rounded-md border border-[#CBD5E1] bg-white px-2 text-xs focus:border-[#0F766E] focus:outline-none"
                  >
                    {JURISDICTIONS.map((j) => <option key={j} value={j}>{j === 'All' ? 'All' : j}</option>)}
                  </select>
                </div>
              </div>
            </div>

            {/* A-Z Navigation */}
            <div className="mt-4 flex flex-wrap items-center gap-1 border-t border-[#F1F5F9] pt-3">
              <button
                type="button"
                onClick={() => setLetter('ALL')}
                className={`h-7 px-2 rounded text-[11px] font-medium cursor-pointer ${
                  letter === 'ALL' ? 'bg-[#0B1F3A] text-white' : 'bg-[#F8FAFC] text-[#334155] hover:bg-[#E2E8F0]'
                }`}
              >
                All
              </button>
              {ALPHABET.map((l) => (
                <button
                  key={l}
                  type="button"
                  onClick={() => setLetter(l)}
                  className={`h-7 w-7 rounded font-mono text-[11px] font-medium cursor-pointer ${
                    letter === l ? 'bg-[#0F766E] text-white' : 'text-[#475569] hover:bg-[#E2E8F0]'
                  }`}
                >
                  {l}
                </button>
              ))}
              <button
                type="button"
                onClick={resetFilters}
                className="ml-auto text-xs font-medium text-[#0F766E] hover:underline cursor-pointer"
              >
                Reset filters
              </button>
            </div>
            <p className="mt-2.5 text-[11px] text-[#64748B]">
              Lexical search only (matches exact words, abbreviations, aliases, and partial phrases). Semantic/vector search is planned for a later backend phase.
            </p>
          </Card>
        )}

        {/* Domains Tab with Expandable Department Tree */}
        {tab === 'domains' && (
          <div className="grid gap-6 lg:grid-cols-12">
            {/* Expandable Department Tree */}
            <aside className="lg:col-span-3 space-y-4">
              <Card padding="sm" className="lg:sticky lg:top-24">
                <p className="px-2 pb-2 mb-2 border-b border-[#E2E8F0] text-xs font-semibold text-[#0B1F3A]">
                  Department Tree
                </p>
                <div className="space-y-1 max-h-[60vh] overflow-y-auto">
                  {DEPARTMENT_GROUPS.map((group) => {
                    const groupDomains = MASTER_DOMAINS.filter((d) => d.departmentGroup === group);
                    const open = Boolean(expandedGroups[group]);
                    return (
                      <div key={group}>
                        <button
                          type="button"
                          onClick={() => toggleGroup(group)}
                          className="flex w-full items-center justify-between gap-2 rounded-md px-2 py-1.5 text-left text-xs font-semibold text-[#0B1F3A] hover:bg-[#F8FAFC] cursor-pointer"
                        >
                          <span className="flex items-center gap-1.5 truncate">
                            {open ? (
                              <ChevronDown className="h-3.5 w-3.5 shrink-0 text-[#64748B]" aria-hidden="true" />
                            ) : (
                              <ChevronRight className="h-3.5 w-3.5 shrink-0 text-[#64748B]" aria-hidden="true" />
                            )}
                            <span className="truncate">{group}</span>
                          </span>
                          <span className="font-mono text-[10px] text-[#94A3B8] tabular-nums">{groupDomains.length}</span>
                        </button>
                        {open && (
                          <div className="pl-5 space-y-0.5 py-1">
                            {groupDomains.map((dom) => (
                              <Link
                                key={dom.id}
                                to={`/taxonomy/${dom.slug}`}
                                className="block rounded px-2 py-1 text-[11px] text-[#475569] hover:bg-[#F0FDFA] hover:text-[#0F766E] truncate"
                              >
                                {dom.number}. {dom.title}
                              </Link>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
                <div className="mt-4 border-t border-[#E2E8F0] pt-3 px-2">
                  <ProgressBar value={overallSamplePct} label="Starter Sample Progress" />
                </div>
              </Card>
            </aside>

            {/* Domain Cards */}
            <div className="lg:col-span-9">
              {filteredDomains.length === 0 ? (
                <EmptyState
                  title="No master domains match your filters"
                  description="Clear active search or classification filters to inspect all 37 domains."
                  action={<Button variant="outline" size="sm" onClick={resetFilters}>Reset filters</Button>}
                />
              ) : (
                <div className="grid gap-4 md:grid-cols-2">
                  {filteredDomains.map((domain) => {
                    const topicCount = domain.categories.reduce((s, c) => s + c.topics.length, 0);
                    const conceptCount = TAXONOMY_CONCEPTS.filter((c) => c.domainId === domain.id).length;
                    return (
                      <Link key={domain.id} to={`/taxonomy/${domain.slug}`} className="group block h-full">
                        <Card interactive className="flex h-full flex-col">
                          <div className="flex items-center justify-between gap-2 mb-2">
                            <span className="font-mono text-xs text-[#0F766E] tabular-nums">
                              Domain {String(domain.number).padStart(2, '0')}
                            </span>
                            <VerificationText flag={domain.verificationFlag} />
                          </div>
                          <h2 className="text-base font-semibold text-[#0B1F3A] group-hover:text-[#0F766E] transition-colors">
                            {domain.title}
                          </h2>
                          <p className="mt-1.5 flex-1 text-xs text-[#475569] leading-relaxed">
                            {domain.summary}
                          </p>
                          <MetaRow
                            items={[
                              domain.jurisdiction,
                              domain.defaultDifficulty,
                              `${domain.categories.length} cat · ${topicCount} topics`,
                              conceptCount > 0 ? `${conceptCount} sample concept${conceptCount > 1 ? 's' : ''}` : 'Outline only',
                            ]}
                            className="mt-4"
                          />
                          <div className="mt-4 pt-3 border-t border-[#F1F5F9] flex items-center justify-between text-xs font-medium text-[#0B1F3A]">
                            <span>Open domain structure</span>
                            <ArrowRight className="h-3.5 w-3.5 text-[#0F766E]" aria-hidden="true" />
                          </div>
                        </Card>
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Concepts Tab */}
        {tab === 'concepts' && (
          <div>
            {filteredConcepts.length === 0 ? (
              <EmptyState
                title="No concept records match"
                description="Reset filters to view all populated sample concepts."
                action={<Button variant="outline" size="sm" onClick={resetFilters}>Reset filters</Button>}
              />
            ) : (
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {filteredConcepts.map((con) => {
                  const dom = MASTER_DOMAINS.find((d) => d.id === con.domainId);
                  return (
                    <Card key={con.id} className="flex flex-col">
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="text-[11px] font-medium text-[#0F766E]">{con.classification}</span>
                        <VerificationText flag={con.verificationFlag} />
                      </div>
                      <h2 className="text-base font-semibold text-[#0B1F3A]">{con.title}</h2>
                      {con.altNames.length > 0 && (
                        <p className="mt-1 font-mono text-[11px] text-[#64748B] truncate">
                          Also: {con.altNames.join(', ')}
                        </p>
                      )}
                      <p className="mt-2 flex-1 text-xs text-[#475569] leading-relaxed">{con.shortDefinition}</p>
                      <MetaRow
                        items={[con.jurisdiction, con.difficulty, `${con.estimatedMinutes} min`]}
                        className="mt-3"
                      />
                      {dom && (
                        <div className="mt-4 pt-3 border-t border-[#F1F5F9]">
                          <Link
                            to={`/taxonomy/${dom.slug}?concept=${con.id}`}
                            className="inline-flex items-center gap-1 text-xs font-medium text-[#0F766E] hover:underline"
                          >
                            <span>Inspect full record</span>
                            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </Link>
                        </div>
                      )}
                    </Card>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* Specialties Tab */}
        {tab === 'specialties' && (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filteredSpecialties.map((spec) => (
              <Card key={spec.id} className="flex flex-col">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-xs text-[#64748B]">{spec.billingScope}</span>
                  <VerificationText flag={spec.verificationFlag} />
                </div>
                <h2 className="text-base font-semibold text-[#0B1F3A]">{spec.name}</h2>
                <ul className="mt-2.5 flex-1 space-y-1.5 text-xs text-[#334155] list-disc pl-4">
                  {spec.billingDifferences.map((diff, i) => <li key={i}>{diff}</li>)}
                </ul>
                <p className="mt-3 text-[11px] text-[#64748B] border-t border-[#F1F5F9] pt-2.5">
                  Focus: {spec.keyFocusAreas.join(' · ')}
                </p>
              </Card>
            ))}
          </div>
        )}

        {/* Global Frameworks Tab */}
        {tab === 'global' && (
          <div className="space-y-4">
            <Card tone="subtle" padding="md">
              <p className="text-sm text-[#334155] leading-relaxed">
                <strong>Jurisdictional separation rule:</strong> The United States serves as the initial core
                curriculum for Domains 4–34. International frameworks below are modeled separately so US
                regulations (HIPAA, CMS-1500, Medicare, Medicaid, ICD-10-CM) are never misapplied to non-US systems.
              </p>
            </Card>
            <div className="grid gap-4 md:grid-cols-2">
              {INTERNATIONAL_FRAMEWORKS.map((fw) => (
                <Card key={fw.id} padding="md">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-xs font-semibold text-[#0F766E]">{fw.status}</span>
                    {fw.referenceUrl && (
                      <a
                        href={fw.referenceUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-xs text-[#0B1F3A] hover:text-[#0F766E]"
                      >
                        <span>Reference</span>
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                  <h2 className="text-lg font-semibold text-[#0B1F3A]">{fw.region}</h2>
                  <p className="mt-1.5 text-xs text-[#475569] leading-relaxed">{fw.systemModel}</p>
                  <p className="mt-3 text-[11px] font-mono text-[#64748B]">
                    Standards: {fw.primaryStandards.join(' · ')}
                  </p>
                  <ul className="mt-3 list-disc pl-4 space-y-1 text-xs text-[#334155]">
                    {fw.distinctiveFeatures.map((f, i) => <li key={i}>{f}</li>)}
                  </ul>
                  <p className="mt-3 pt-2.5 border-t border-[#F1F5F9] text-[11px] text-[#B45309]">
                    {fw.usComparisonNote}
                  </p>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Validation & Import/Export Tab */}
        {tab === 'validation' && (
          <div className="grid gap-6 lg:grid-cols-2">
            <Card padding="lg">
              <div className="flex items-center gap-2 text-[#0F766E]">
                <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                <h2 className="text-lg font-semibold text-[#0B1F3A]">Live Taxonomy Integrity Check</h2>
              </div>
              <p className="mt-2 text-sm text-[#475569]">
                Runs duplicate ID/slug detection, parent-child consistency, and prerequisite link verification.
              </p>
              <dl className="mt-5 grid grid-cols-2 gap-3 text-xs border-t border-[#E2E8F0] pt-4">
                <div><dt className="text-[#64748B]">Validation Status</dt><dd className="mt-0.5 font-semibold text-[#0F766E]">{report.valid ? 'Passed (0 issues)' : 'Issues Detected'}</dd></div>
                <div><dt className="text-[#64748B]">Duplicate IDs / Slugs</dt><dd className="mt-0.5 font-mono tabular-nums">{report.duplicateIds.length} / {report.duplicateSlugs.length}</dd></div>
                <div><dt className="text-[#64748B]">Broken Prerequisites</dt><dd className="mt-0.5 font-mono tabular-nums">{report.brokenPrerequisites.length}</dd></div>
                <div><dt className="text-[#64748B]">Orphaned Concepts</dt><dd className="mt-0.5 font-mono tabular-nums">{report.orphanedConcepts.length}</dd></div>
                <div><dt className="text-[#64748B]">Populated Sample Records</dt><dd className="mt-0.5 font-mono tabular-nums">{report.populatedConcepts}</dd></div>
                <div><dt className="text-[#64748B]">Outline / Placeholder Records</dt><dd className="mt-0.5 font-mono tabular-nums">{report.outlineConcepts} / {report.placeholderConcepts}</dd></div>
              </dl>
              <div className="mt-6">
                <Button variant="primary" size="sm" onClick={handleDownloadJson}>
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download Full Taxonomy JSON</span>
                </Button>
              </div>
            </Card>

            <Card padding="lg">
              <div className="flex items-center gap-2 text-[#0B1F3A]">
                <Upload className="h-5 w-5 text-[#0F766E]" aria-hidden="true" />
                <h2 className="text-lg font-semibold">Import Payload Validator (Dry Run)</h2>
              </div>
              <p className="mt-2 text-sm text-[#475569]">
                Paste a JSON export payload containing <code className="font-mono text-xs">domains</code> and <code className="font-mono text-xs">concepts</code> arrays to validate schema integrity before future database ingestion.
              </p>
              <textarea
                rows={6}
                value={importDraft}
                onChange={(e) => setImportDraft(e.target.value)}
                placeholder='{ "domains": [], "concepts": [] }'
                className="mt-4 w-full rounded-md border border-[#CBD5E1] bg-[#F8FAFC] p-3 font-mono text-xs focus:border-[#0F766E] focus:outline-none"
              />
              <div className="mt-3 flex items-center gap-3">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setImportResult(validateTaxonomyImportJson(importDraft))}
                >
                  Validate JSON
                </Button>
              </div>
              {importResult && (
                <div className="mt-4">
                  {importResult.ok ? (
                    <p className="text-xs font-medium text-[#0F766E]">{importResult.message}</p>
                  ) : (
                    <ErrorNotice title="Validation notice" message={importResult.message} />
                  )}
                </div>
              )}
            </Card>
          </div>
        )}
      </PageContainer>
    </div>
  );
}
