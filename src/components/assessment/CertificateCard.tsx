import { Award, Download, Printer, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Certificate } from '../../types/assessment';
import { ROUTES } from '../../routes/routes';

interface CertificateCardProps {
  certificate: Certificate;
  showActions?: boolean;
}

export function CertificateCard({ certificate, showActions = true }: CertificateCardProps) {
  const issuedDate = certificate.issuedAt.slice(0, 10);
  const isRevoked = certificate.status === 'revoked';

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadSummary = () => {
    const text = [
      'GLOBAL RCM ACADEMY — EDUCATIONAL COMPLETION CERTIFICATE',
      '======================================================',
      `Certificate ID: ${certificate.certificateId}`,
      `Awarded To: ${certificate.learnerDisplayName}`,
      `Title: ${certificate.title}`,
      `Completion Date: ${issuedDate}`,
      `Achievement: ${certificate.gradeLabel} (${certificate.scorePercentage}%)`,
      '',
      'NOTICE:',
      certificate.disclaimer,
      certificate.verificationNote,
    ].join('\n');
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${certificate.certificateId}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className={`rounded-xl border-2 bg-white p-6 sm:p-10 print:border print:shadow-none ${isRevoked ? 'border-rose-600' : 'border-[#0B1F3A]'}`}>
      <div className="border border-slate-200 p-6 sm:p-8 text-center">
        {isRevoked && (
          <div className="mb-5 rounded-lg border border-rose-300 bg-rose-50 px-4 py-2 text-xs font-semibold text-rose-900">
            Status: REVOKED{certificate.revokedReason ? ` — ${certificate.revokedReason}` : ''}
          </div>
        )}
        <div className={`mx-auto flex h-12 w-12 items-center justify-center rounded-full ${isRevoked ? 'bg-rose-50 text-rose-700' : 'bg-teal-50 text-teal-800'}`}>
          <Award className="h-6 w-6" aria-hidden="true" />
        </div>

        <p className="mt-4 text-xs font-semibold uppercase tracking-[0.2em] text-teal-800">
          {certificate.academyName}
        </p>
        <p className="mt-1 text-xs font-medium text-slate-500">
          Educational Completion Certificate
        </p>

        <p className="mt-6 text-sm text-slate-600">This certifies that</p>
        <h3 className="mt-1 font-display text-3xl font-bold tracking-tight text-[#0B1F3A]">
          {certificate.learnerDisplayName}
        </h3>

        <p className="mt-4 text-sm text-slate-600">has satisfied the completion criteria for</p>
        <p className="mt-1 text-lg font-semibold text-[#0B1F3A]">{certificate.title}</p>

        <div className="mx-auto mt-6 grid max-w-md grid-cols-3 gap-4 border-y border-slate-200 py-4 text-xs">
          <div>
            <p className="text-slate-500">Issued</p>
            <p className="mt-0.5 font-mono font-semibold text-navy-900">{issuedDate}</p>
          </div>
          <div>
            <p className="text-slate-500">Score</p>
            <p className="mt-0.5 font-mono font-semibold tabular-nums text-navy-900">
              {certificate.scorePercentage}%
            </p>
          </div>
          <div>
            <p className="text-slate-500">Result</p>
            <p className="mt-0.5 font-semibold text-teal-800">{certificate.gradeLabel}</p>
          </div>
        </div>

        <div className="mt-5 flex flex-col items-center gap-1 text-xs text-slate-600">
          <div className="inline-flex items-center gap-1.5 font-mono font-semibold text-navy-900">
            <ShieldCheck className="h-4 w-4 text-teal-700" aria-hidden="true" />
            <span>ID: {certificate.certificateId}</span>
          </div>
          <p className="max-w-lg text-[11px] leading-relaxed text-slate-500">
            {certificate.disclaimer}
          </p>
        </div>

        {showActions && (
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5 print:hidden">
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#0B1F3A] px-4 py-2 text-xs font-medium text-white hover:bg-[#132D52] cursor-pointer"
            >
              <Printer className="h-3.5 w-3.5" aria-hidden="true" />
              Print / Save PDF
            </button>
            <button
              type="button"
              onClick={handleDownloadSummary}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-medium text-navy-900 hover:bg-slate-50 cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              Download Record
            </button>
            <Link
              to={`${ROUTES.certificateVerify}/${encodeURIComponent(certificate.certificateId)}`}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-medium text-teal-800 hover:bg-teal-50"
            >
              Verify ID
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
