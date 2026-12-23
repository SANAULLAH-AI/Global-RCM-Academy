import { ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { PageContainer } from '../components/ui/PageContainer';
import { useAuthRole } from '../hooks/useAuthRole';
import { ROUTES } from '../routes/routes';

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
        <div className="mx-auto max-w-md">
          <Breadcrumbs items={[{ label: 'Home', to: ROUTES.home }, { label: 'Login' }]} />
          <Card padding="lg">
            <p className="text-xs font-semibold text-[#0F766E]">UI Prototype · Authentication Planned</p>
            <h1 className="mt-1.5 text-2xl font-bold text-[#0B1F3A]">Sign in to your account</h1>
            <p className="mt-1.5 text-sm text-[#475569]">
              Access your Learner Workspace. Production builds will connect directly to Firebase
              Authentication.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label htmlFor="login-email" className="block text-xs font-semibold text-[#0B1F3A] mb-1.5">
                  Email address
                </label>
                <input
                  id="login-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="learner@example.org"
                  className="h-10 w-full rounded-md border border-[#CBD5E1] bg-white px-3 text-sm focus:border-[#0F766E] focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="login-pw" className="block text-xs font-semibold text-[#0B1F3A] mb-1.5">
                  Password
                </label>
                <input
                  id="login-pw"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="h-10 w-full rounded-md border border-[#CBD5E1] bg-white px-3 text-sm focus:border-[#0F766E] focus:outline-none"
                />
              </div>
              <Button type="submit" variant="primary" size="lg" className="w-full">
                <span>Enter Learner Workspace (Demo)</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </form>

            <div className="mt-6 border-t border-[#E2E8F0] pt-4 text-center text-xs text-[#64748B]">
              New to Global RCM Academy?{' '}
              <Link to={ROUTES.getStarted} className="font-semibold text-[#0F766E] hover:underline">
                Get Started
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
          <Breadcrumbs items={[{ label: 'Home', to: ROUTES.home }, { label: 'Get Started' }]} />
          <Card padding="lg">
            <p className="text-xs font-semibold text-[#0F766E]">Onboarding Preview</p>
            <h1 className="mt-1.5 text-2xl sm:text-3xl font-bold text-[#0B1F3A]">
              Start your learning journey
            </h1>
            <p className="mt-2 text-sm text-[#475569] leading-relaxed">
              Choose your starting focus and healthcare system context to preview recommended
              learning paths inside the workspace. Account creation is simulated locally in this
              milestone.
            </p>

            <form onSubmit={handleContinue} className="mt-6 space-y-5">
              <div>
                <label htmlFor="gs-goal" className="block text-xs font-semibold text-[#0B1F3A] mb-1.5">
                  Primary goal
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
                  Primary healthcare jurisdiction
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

              <Button type="submit" variant="teal" size="lg" className="w-full">
                <span>Preview Recommended Paths</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </form>

            <p className="mt-5 text-center text-xs text-[#64748B]">
              Already have a workspace preview?{' '}
              <Link to={ROUTES.login} className="font-semibold text-[#0F766E] hover:underline">
                Login
              </Link>
            </p>
          </Card>
        </div>
      </PageContainer>
    </div>
  );
}
