import { ArrowRight, BookOpen, CheckCircle2 } from 'lucide-react';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { Button, ButtonLink } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { PageContainer } from '../components/ui/PageContainer';
import { useAuthRole } from '../hooks/useAuthRole';
import { ROUTES } from '../routes/routes';

const OPTIONAL_FUTURE_BENEFITS = [
  'Cross-device sync for lessons, assessments, and simulations',
  'Cloud backup of personal bookmarks and study notes',
  'Personalized cross-device learning history',
  'Optional learner profile preferences',
];

export function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();
  const { setRole } = useAuthRole();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setRole('learner');
    navigate(ROUTES.learnerDashboard);
  };

  return (
    <div className="py-12 lg:py-16">
      <PageContainer width="narrow">
        <div className="mx-auto max-w-lg">
          <Breadcrumbs items={[{ label: 'Home', to: ROUTES.home }, { label: 'Optional Account Preview' }]} />
          <Card padding="lg">
            <p className="text-xs font-semibold text-[#0F766E]">
              Optional Future Account Preview · Not Required to Learn
            </p>
            <h1 className="mt-1.5 text-2xl font-bold text-[#0B1F3A]">
              No login required — learn free right now
            </h1>
            <p className="mt-2 text-sm text-[#475569] leading-relaxed">
              Every published lesson, glossary term, simulation, assessment, career resource, and
              AI Tutor session on Global RCM Academy is completely open without an account. Your
              progress is saved automatically in this browser (it does not sync across devices yet).
            </p>

            <div className="mt-5">
              <ButtonLink to={ROUTES.learningEngine} variant="teal" size="lg" className="w-full">
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                <span>Start Learning — Free (No Account Needed)</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
            </div>

            <div className="mt-6 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-4">
              <p className="text-xs font-semibold text-[#0B1F3A]">
                Planned benefits of optional future accounts:
              </p>
              <ul className="mt-2 space-y-1.5 text-xs text-[#475569]">
                {OPTIONAL_FUTURE_BENEFITS.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0 mt-0.5 text-[#0F766E]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <form onSubmit={handleSubmit} className="mt-6 border-t border-[#E2E8F0] pt-5 space-y-4">
              <p className="text-xs text-[#64748B]">
                Preview only — submitting this form opens your local workspace without creating an
                account or transmitting credentials:
              </p>
              <div>
                <label htmlFor="login-email" className="block text-xs font-semibold text-[#0B1F3A] mb-1.5">
                  Email address (optional preview)
                </label>
                <input
                  id="login-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="learner@example.org"
                  className="h-10 w-full rounded-md border border-[#CBD5E1] bg-white px-3 text-sm focus:border-[#0F766E] focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="login-pw" className="block text-xs font-semibold text-[#0B1F3A] mb-1.5">
                  Password (optional preview)
                </label>
                <input
                  id="login-pw"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="h-10 w-full rounded-md border border-[#CBD5E1] bg-white px-3 text-sm focus:border-[#0F766E] focus:outline-none"
                />
              </div>
              <Button type="submit" variant="outline" size="md" className="w-full">
                <span>Open Learner Workspace (Local Preview)</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </form>

            <div className="mt-5 border-t border-[#E2E8F0] pt-4 text-center text-xs text-[#64748B]">
              Want a guided track recommendation without signing up?{' '}
              <Link to={ROUTES.getStarted} className="font-semibold text-[#0F766E] hover:underline">
                Browse Optional Starting Guide
              </Link>
            </div>
          </Card>
        </div>
      </PageContainer>
    </div>
  );
}

export function GetStartedPage() {
  const [goal, setGoal] = useState('Complete beginner learning RCM fundamentals');
  const [region, setRegion] = useState('Global / International');
  const navigate = useNavigate();
  const { setRole } = useAuthRole();

  const handleContinue = (e: React.FormEvent) => {
    e.preventDefault();
    setRole('learner');
    navigate(ROUTES.learnerLearningPaths);
  };

  return (
    <div className="py-12 lg:py-16">
      <PageContainer width="narrow">
        <div className="mx-auto max-w-xl">
          <Breadcrumbs items={[{ label: 'Home', to: ROUTES.home }, { label: 'Optional Starting Guide' }]} />
          <Card padding="lg">
            <p className="text-xs font-semibold text-[#0F766E]">
              Optional Future Account Preview · No Registration Required
            </p>
            <h1 className="mt-1.5 text-2xl sm:text-3xl font-bold text-[#0B1F3A]">
              Start your learning journey — free &amp; open
            </h1>
            <p className="mt-2 text-sm text-[#475569] leading-relaxed">
              You do not need an account, email verification, or registration to access Global RCM
              Academy. Jump straight into the lessons below, or optionally preview recommended
              learning paths tailored to your goal.
            </p>

            <div className="mt-5">
              <ButtonLink to={ROUTES.learningEngine} variant="teal" size="lg" className="w-full">
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                <span>Start Learning — Free (No Account Needed)</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
            </div>

            <form onSubmit={handleContinue} className="mt-6 border-t border-[#E2E8F0] pt-5 space-y-5">
              <div>
                <label htmlFor="gs-goal" className="block text-xs font-semibold text-[#0B1F3A] mb-1.5">
                  Primary goal (optional)
                </label>
                <select
                  id="gs-goal"
                  value={goal}
                  onChange={(e) => setGoal(e.target.value)}
                  className="h-10 w-full rounded-md border border-[#CBD5E1] bg-white px-3 text-sm focus:border-[#0F766E] focus:outline-none"
                >
                  <option>Complete beginner learning RCM fundamentals</option>
                  <option>Preparing for a medical billing or coding career</option>
                  <option>Strengthening denial management &amp; AR operations</option>
                  <option>Healthcare compliance &amp; leadership development</option>
                </select>
              </div>

              <div>
                <label htmlFor="gs-region" className="block text-xs font-semibold text-[#0B1F3A] mb-1.5">
                  Primary healthcare jurisdiction (optional)
                </label>
                <select
                  id="gs-region"
                  value={region}
                  onChange={(e) => setRegion(e.target.value)}
                  className="h-10 w-full rounded-md border border-[#CBD5E1] bg-white px-3 text-sm focus:border-[#0F766E] focus:outline-none"
                >
                  <option>Global / International</option>
                  <option>United States (CMS, HIPAA, multi-payer)</option>
                  <option>Comparative (comparing US &amp; international systems)</option>
                </select>
              </div>

              <Button type="submit" variant="outline" size="lg" className="w-full">
                <span>Browse Recommended Learning Paths</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </form>

            <p className="mt-5 text-center text-xs text-[#64748B]">
              Progress saves locally in this browser.{' '}
              <Link to={ROUTES.login} className="font-semibold text-[#0F766E] hover:underline">
                View optional future account details
              </Link>
            </p>
          </Card>
        </div>
      </PageContainer>
    </div>
  );
}
