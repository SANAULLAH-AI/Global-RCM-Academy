import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Award, CheckCircle2, Search, ShieldCheck, XCircle } from 'lucide-react';
import { useAssessmentStore } from '../hooks/useAssessmentStore';
import { CertificateCard } from '../components/assessment/CertificateCard';
import { fetchPublicCertificate, type PublicCertificateRecord } from '../lib/learnerSync';
import type { Certificate } from '../types/assessment';
import { ROUTES } from '../routes/routes';

export function CertificatesHubPage() {
  const { state, assessments, setLearnerDisplayName } = useAssessmentStore();
  const [nameInput, setNameInput] = useState(state.learnerDisplayName);
  const [savedToast, setSavedToast] = useState(false);

  const eligibleAssessments = assessments.filter(
    (a) => a.status === 'published' && a.certificateEligible
  );

  const handleSaveName = (e: React.FormEvent) => {
    e.preventDefault();
    setLearnerDisplayName(nameInput);
    setSavedToast(true);
    window.setTimeout(() => setSavedToast(false), 2500);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 space-y-8">
      <div className="flex flex-col gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-teal-700">
            Educational Completion Records
          </p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight text-navy-900">Certificates</h1>
          <p className="mt-1.5 max-w-2xl text-sm text-slate-600">
            Certificates issue strictly after passing the required assessment at or above its
            configured threshold. These are educational completion certificates only—not external
            AAPC, AHIMA, university, or government certifications.
          </p>
        </div>

        <Link
          to={ROUTES.certificateVerify}
          className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-navy-900 hover:bg-slate-50"
        >
          <ShieldCheck className="h-4 w-4 text-teal-700" aria-hidden="true" />
          Verify Certificate ID
        </Link>
      </div>

      {/* Display name control */}
      <form
        onSubmit={handleSaveName}
        className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-5 sm:flex-row sm:items-end"
      >
        <div className="flex-1">
          <label htmlFor="cert-display-name" className="mb-1 block text-xs font-semibold text-navy-900">
            Display Name for Newly Issued Certificates
          </label>
          <input
            id="cert-display-name"
            type="text"
            value={nameInput}
            onChange={(e) => setNameInput(e.target.value)}
            className="w-full max-w-md rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
        </div>
        <button
          type="submit"
          className="rounded-lg bg-[#0B1F3A] px-4 py-2 text-sm font-medium text-white hover:bg-[#132D52] cursor-pointer"
        >
          Save Name
        </button>
        {savedToast && <span className="text-xs font-medium text-emerald-700">Saved!</span>}
      </form>

      {/* Earned Certificates */}
      <section aria-labelledby="earned-certs">
        <h2 id="earned-certs" className="text-lg font-semibold text-navy-900">
          Issued Certificates ({state.certificates.length})
        </h2>
        {state.certificates.length === 0 ? (
          <div className="mt-3 rounded-xl border border-slate-200 bg-white p-8 text-center">
            <Award className="mx-auto h-7 w-7 text-slate-400" aria-hidden="true" />
            <p className="mt-2 text-sm font-medium text-navy-900">No certificates issued yet</p>
            <p className="mt-1 text-sm text-slate-600">
              Pass any certificate-eligible assessment in standard mode to earn a printable
              educational completion certificate.
            </p>
            <Link
              to={ROUTES.learnerAssessments}
              className="mt-4 inline-flex items-center rounded-lg bg-[#0B1F3A] px-4 py-2 text-sm font-medium text-white hover:bg-[#132D52]"
            >
              Browse Assessments
            </Link>
          </div>
        ) : (
          <div className="mt-4 space-y-6">
            {state.certificates.map((cert) => (
              <CertificateCard key={cert.certificateId} certificate={cert} />
            ))}
          </div>
        )}
      </section>

      {/* Eligibility Checklist */}
      <section aria-labelledby="elig-certs">
        <h2 id="elig-certs" className="text-lg font-semibold text-navy-900">
          Certificate Eligibility Checklist
        </h2>
        <div className="mt-3 divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white">
          {eligibleAssessments.map((asmt) => {
            const cert = state.certificates.find((c) => c.assessmentId === asmt.id);
            return (
              <div key={asmt.id} className="flex flex-wrap items-center justify-between gap-3 p-4">
                <div>
                  <p className="text-sm font-semibold text-navy-900">
                    {asmt.certificateTitle ?? asmt.title}
                  </p>
                  <p className="text-xs text-slate-500">
                    Requirement: Pass Assessment {asmt.number} ({asmt.passingPercentage}%+ in standard mode)
                  </p>
                </div>
                {cert ? (
                  <span className={`inline-flex items-center gap-1.5 text-xs font-semibold ${cert.status === 'revoked' ? 'text-rose-700' : 'text-emerald-700'}`}>
                    {cert.status === 'revoked' ? (
                      <XCircle className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    )}
                    {cert.status === 'revoked' ? 'Revoked' : `Earned (${cert.scorePercentage}%)`}
                  </span>
                ) : (
                  <Link
                    to={`${ROUTES.learnerAssessments}/${asmt.slug}`}
                    className="text-xs font-semibold text-teal-800 hover:underline"
                  >
                    Take Assessment →
                  </Link>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

function publicRecordToCertificate(pub: PublicCertificateRecord): Certificate {
  return {
    certificateId: pub.certificateId,
    learnerDisplayName: pub.holderDisplayName,
    assessmentId: pub.assessmentId,
    title: pub.title,
    issuedAt: pub.issuedAt,
    scorePercentage: pub.scorePercentage,
    gradeLabel: pub.gradeLabel,
    academyName: 'Global RCM Academy',
    verificationNote: 'Verified against public educational completion registry (minimal record).',
    disclaimer: pub.disclaimer,
    status: pub.status,
    revokedReason: pub.revokedReason,
    cloudPublished: true,
  };
}

export function CertificateVerifyPage() {
  const { certificateId } = useParams<{ certificateId?: string }>();
  const { verifyCertificateById } = useAssessmentStore();
  const [inputId, setInputId] = useState(certificateId ?? '');
  const [searchedId, setSearchedId] = useState(certificateId ?? '');
  const [lookupState, setLookupState] = useState<'idle' | 'loading' | 'done'>('idle');
  const [sourceKind, setSourceKind] = useState<'public-registry' | 'local-browser' | null>(null);
  const [found, setFound] = useState<Certificate | undefined>(undefined);

  useEffect(() => {
    const queryId = searchedId.trim();
    if (!queryId) {
      setFound(undefined);
      setSourceKind(null);
      setLookupState('idle');
      return;
    }

    let cancelled = false;
    setLookupState('loading');

    void (async () => {
      try {
        const pub = await fetchPublicCertificate(queryId);
        if (!cancelled && pub) {
          setFound(publicRecordToCertificate(pub));
          setSourceKind('public-registry');
          setLookupState('done');
          return;
        }
      } catch {
        // Gracefully fall back to local workspace verification
      }
      if (!cancelled) {
        const local = verifyCertificateById(queryId);
        setFound(local);
        setSourceKind(local ? 'local-browser' : null);
        setLookupState('done');
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [searchedId, verifyCertificateById]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchedId(inputId.trim());
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <div className="text-center">
        <p className="text-xs font-semibold uppercase tracking-wide text-teal-700">
          Public Educational Registry &amp; Local Lookup
        </p>
        <h1 className="mt-1 text-3xl font-bold tracking-tight text-navy-900">
          Verify Educational Certificate
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          Enter a Global RCM Academy certificate ID to verify minimal completion status (public
          ID-only lookup; no directory listing or personal account data exposed).
        </p>
      </div>

      <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-2 sm:flex-row">
        <div className="relative flex-1">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            type="text"
            value={inputId}
            onChange={(e) => setInputId(e.target.value)}
            placeholder="GRCM-EDU-2026-05-001-XXXX"
            aria-label="Certificate ID"
            className="w-full rounded-lg border border-slate-300 bg-white py-2.5 pl-9 pr-3 font-mono text-sm"
          />
        </div>
        <button
          type="submit"
          className="rounded-lg bg-[#0B1F3A] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#132D52] cursor-pointer"
        >
          Verify ID
        </button>
      </form>

      {lookupState === 'loading' && (
        <p className="mt-6 text-center text-sm text-slate-500">Checking certificate ID…</p>
      )}

      {lookupState === 'done' && searchedId && (
        <div className="mt-8">
          {found ? (
            <div className="space-y-4">
              {found.status === 'revoked' ? (
                <div className="flex items-center gap-2 rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-semibold text-rose-900">
                  <XCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Certificate Found — Status: REVOKED</span>
                </div>
              ) : (
                <div className="flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-900">
                  <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>
                    Valid Educational Completion Certificate Found (
                    {sourceKind === 'public-registry' ? 'Public Verification Registry' : 'Local Browser Record'})
                  </span>
                </div>
              )}
              <CertificateCard certificate={found} showActions={false} />
            </div>
          ) : (
            <div className="flex items-start gap-2.5 rounded-lg border border-rose-200 bg-rose-50 px-4 py-4 text-sm text-rose-900">
              <XCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
              <div>
                <p className="font-semibold">No Matching Certificate Found</p>
                <p className="mt-1 text-xs">
                  Check the exact ID string (<span className="font-mono">{searchedId}</span>). Anonymous
                  local-only certificates are verifiable inside the browser workspace where issued;
                  signed-in certificates publish minimal verification records to the public lookup.
                </p>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
