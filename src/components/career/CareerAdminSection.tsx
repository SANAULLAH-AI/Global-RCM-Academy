import { Plus } from 'lucide-react';
import { useState } from 'react';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { DataTable } from '../ui/DataTable';
import {
  DETAILED_CAREER_PATHWAYS,
  PROFESSIONAL_SKILL_MODULES,
  RESUME_GUIDE_TEMPLATES,
} from '../../data/career';
import { useCareerStore } from '../../hooks/useCareerStore';
import type { CareerReviewStatus, InterviewCategory } from '../../types/career';

const REVIEW_STATES: CareerReviewStatus[] = ['draft', 'review', 'verified', 'published'];

export function CareerAdminSection() {
  const { roles, questions, updateRoleStatus, updateQuestionStatus, addCustomQuestion } =
    useCareerStore();
  const [tab, setTab] = useState<'roles' | 'pathways' | 'interviews' | 'skills' | 'resumes'>('roles');
  const [newQPrompt, setNewQPrompt] = useState('');
  const [newQCat, setNewQCat] = useState<InterviewCategory>('Medical Billing Fundamentals');
  const [newQKey, setNewQKey] = useState('');
  const [notice, setNotice] = useState<string | null>(null);

  const handleCreateQuestion = () => {
    if (!newQPrompt.trim()) return;
    addCustomQuestion({
      id: `iq-custom-${Date.now()}`,
      category: newQCat,
      difficulty: 'Beginner',
      roleIds: [roles[0].id],
      question: newQPrompt.trim(),
      whatItTests: 'Staff-added draft interview question pending editorial review.',
      keyConcepts: newQKey
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      exampleAnswer: 'Pending reviewer completion prior to publishing.',
      commonMistakes: ['Review draft prior to learner exposure.'],
      relatedLessonIds: ['ule-001'],
      relatedGlossaryIds: ['term-rcm'],
      status: 'draft',
    });
    setNewQPrompt('');
    setNewQKey('');
    setNotice('Draft interview question saved locally (Staff Console preview).');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2">
        {([
          ['roles', `Roles (${roles.length})`],
          ['pathways', `Pathways (${DETAILED_CAREER_PATHWAYS.length})`],
          ['interviews', `Interview Qs (${questions.length})`],
          ['skills', `Skill Modules (${PROFESSIONAL_SKILL_MODULES.length})`],
          ['resumes', `Resume Guides (${RESUME_GUIDE_TEMPLATES.length})`],
        ] as const).map(([key, label]) => (
          <button
            key={key}
            type="button"
            onClick={() => {
              setTab(key);
              setNotice(null);
            }}
            className={`px-3 py-1.5 text-xs font-medium rounded-md border cursor-pointer ${
              tab === key
                ? 'border-[#0B1F3A] bg-[#0B1F3A] text-white'
                : 'border-[#CBD5E1] bg-white text-[#334155]'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {notice && (
        <p className="rounded-md border border-[#99F6E4] bg-[#F0FDFA] px-3 py-2 text-xs text-[#134E4A]">
          {notice}
        </p>
      )}

      {tab === 'roles' && (
        <DataTable
          rows={roles}
          rowKey={(r) => r.id}
          columns={[
            {
              key: 'title',
              header: 'Role',
              render: (r) => <span className="font-medium text-[#0B1F3A]">{r.title}</span>,
            },
            { key: 'level', header: 'Level Band', render: (r) => r.levelBand },
            { key: 'track', header: 'Track', render: (r) => r.track },
            {
              key: 'status',
              header: 'Review Status',
              render: (r) => (
                <select
                  aria-label={`Review status for ${r.title}`}
                  value={r.status}
                  onChange={(e) => {
                    updateRoleStatus(r.id, e.target.value as CareerReviewStatus);
                    setNotice(`Updated review status for "${r.title}" to ${e.target.value}.`);
                  }}
                  className="rounded border border-[#CBD5E1] bg-white px-2 py-1 text-xs"
                >
                  {REVIEW_STATES.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              ),
            },
          ]}
        />
      )}

      {tab === 'pathways' && (
        <DataTable
          rows={DETAILED_CAREER_PATHWAYS}
          rowKey={(p) => p.id}
          columns={[
            {
              key: 'title',
              header: 'Pathway',
              render: (p) => <span className="font-medium text-[#0B1F3A]">{p.title}</span>,
            },
            { key: 'stages', header: 'Stages', render: (p) => `${p.stages.length} stages` },
            { key: 'aud', header: 'Audience', render: (p) => p.targetAudience },
            { key: 'status', header: 'Status', render: (p) => p.status },
          ]}
        />
      )}

      {tab === 'interviews' && (
        <div className="space-y-4">
          <Card className="space-y-3">
            <h3 className="text-sm font-semibold text-[#0B1F3A]">
              Add Draft Interview Question (Local Preview)
            </h3>
            <div className="grid gap-3 md:grid-cols-3">
              <input
                type="text"
                value={newQPrompt}
                onChange={(e) => setNewQPrompt(e.target.value)}
                placeholder="Enter interview question prompt..."
                className="md:col-span-2 rounded-md border border-[#CBD5E1] px-3 py-2 text-sm"
              />
              <select
                value={newQCat}
                onChange={(e) => setNewQCat(e.target.value as InterviewCategory)}
                className="rounded-md border border-[#CBD5E1] bg-white px-3 py-2 text-sm"
              >
                <option value="Medical Billing Fundamentals">Medical Billing Fundamentals</option>
                <option value="Medical Coding Fundamentals">Medical Coding Fundamentals</option>
                <option value="AR Calling">AR Calling</option>
                <option value="Denial Management">Denial Management</option>
                <option value="Payment Posting">Payment Posting</option>
                <option value="Eligibility Verification">Eligibility Verification</option>
                <option value="Claims Processing">Claims Processing</option>
                <option value="Insurance Knowledge">Insurance Knowledge</option>
                <option value="RCM Workflows">RCM Workflows</option>
                <option value="Professional Communication">Professional Communication</option>
                <option value="Behavioral">Behavioral</option>
                <option value="Situational">Situational</option>
              </select>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <input
                type="text"
                value={newQKey}
                onChange={(e) => setNewQKey(e.target.value)}
                placeholder="Key concepts (comma separated)"
                className="flex-1 min-w-[200px] rounded-md border border-[#CBD5E1] px-3 py-2 text-sm"
              />
              <Button variant="primary" size="sm" onClick={handleCreateQuestion}>
                <Plus className="h-4 w-4" aria-hidden="true" />
                <span>Save Draft</span>
              </Button>
            </div>
          </Card>

          <DataTable
            rows={questions}
            rowKey={(q) => q.id}
            columns={[
              {
                key: 'id',
                header: 'ID',
                render: (q) => <span className="font-mono text-xs">{q.id}</span>,
              },
              { key: 'cat', header: 'Category', render: (q) => q.category },
              { key: 'question', header: 'Question', render: (q) => q.question },
              {
                key: 'status',
                header: 'Status',
                render: (q) => (
                  <select
                    aria-label={`Review status for ${q.id}`}
                    value={q.status}
                    onChange={(e) => {
                      updateQuestionStatus(q.id, e.target.value as CareerReviewStatus);
                      setNotice(`Updated status for ${q.id} to ${e.target.value}.`);
                    }}
                    className="rounded border border-[#CBD5E1] bg-white px-2 py-1 text-xs"
                  >
                    {REVIEW_STATES.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                ),
              },
            ]}
          />
        </div>
      )}

      {tab === 'skills' && (
        <DataTable
          rows={PROFESSIONAL_SKILL_MODULES}
          rowKey={(m) => m.id}
          columns={[
            {
              key: 'title',
              header: 'Module',
              render: (m) => <span className="font-medium text-[#0B1F3A]">{m.title}</span>,
            },
            { key: 'cat', header: 'Category', render: (m) => m.category },
            { key: 'diff', header: 'Level', render: (m) => m.difficulty },
            { key: 'dur', header: 'Duration', render: (m) => `${m.estimatedMinutes} min` },
            { key: 'status', header: 'Status', render: (m) => m.status },
          ]}
        />
      )}

      {tab === 'resumes' && (
        <DataTable
          rows={RESUME_GUIDE_TEMPLATES}
          rowKey={(t) => t.id}
          columns={[
            {
              key: 'title',
              header: 'Template',
              render: (t) => <span className="font-medium text-[#0B1F3A]">{t.title}</span>,
            },
            { key: 'tier', header: 'Tier', render: (t) => t.experienceTier },
            { key: 'items', header: 'Checklist', render: (t) => t.reviewChecklist.length },
            { key: 'status', header: 'Status', render: (t) => t.status },
          ]}
        />
      )}
    </div>
  );
}
