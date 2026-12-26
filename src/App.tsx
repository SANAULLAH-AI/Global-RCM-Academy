/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AdminShell, LearnerShell, PublicLayout } from './components/layout/AppShell';
import { RouteMetadata } from './components/seo/RouteMetadata';
import { AccessibilityProvider } from './hooks/useAccessibility';
import { AssessmentProvider } from './hooks/useAssessmentStore';
import { AuthRoleProvider } from './hooks/useAuthRole';
import { CareerProvider } from './hooks/useCareerStore';
import { TutorProvider } from './hooks/useTutorStore';
import { CmsProvider } from './hooks/useCmsStore';
import { CurriculumProvider } from './hooks/useCurriculumStore';
import { AboutPage } from './pages/AboutPage';
import { AdminCurriculumPage } from './pages/AdminCurriculumPage';
import { CurriculumPage } from './pages/CurriculumPage';
import { AdminSectionPage } from './pages/AdminConsolePages';
import { AssistantPage } from './pages/AssistantPage';
import { GetStartedPage, LoginPage } from './pages/AuthPages';
import { CareerRoleDetailPage } from './pages/CareerRoleDetailPage';
import { CareersPage } from './pages/CareersPage';
import { ContactPage } from './pages/ContactPage';
import { CourseDetailPage } from './pages/CourseDetailPage';
import { DashboardPage } from './pages/DashboardPage';
import { ExplorePage } from './pages/ExplorePage';
import { FaqPage } from './pages/FaqPage';
import { GlossaryPage } from './pages/GlossaryPage';
import { GlossaryTermDetailPage } from './pages/GlossaryTermDetailPage';
import { HelpPage } from './pages/HelpPage';
import { KnowledgeHierarchyPage } from './pages/KnowledgeHierarchyPage';
import { LandingPage } from './pages/LandingPage';
import {
  BookmarksPage,
  LearnerSettingsPage,
  MyLearningPage,
  NotesPage,
} from './pages/LearnerPages';
import { AssessmentsHubPage } from './pages/AssessmentsHubPage';
import { AssessmentRunnerPage } from './pages/AssessmentRunnerPage';
import { CertificatesHubPage, CertificateVerifyPage } from './pages/CertificatesHubPage';
import { LearningPathsPage } from './pages/LearningPathsPage';
import { AccessDeniedPage, LegalPage } from './pages/LegalPages';
import { LearningEngineIndexPage } from './pages/LearningEngineIndexPage';
import { LessonPlayerPage } from './pages/LessonPlayerPage';
import { UniversalLessonPage } from './pages/UniversalLessonPage';
import { LibraryPage } from './pages/LibraryPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { PracticePage } from './pages/PracticePage';
import { ResourceDetailPage } from './pages/ResourceDetailPage';
import { DomainDetailPage } from './pages/DomainDetailPage';
import { SearchResultsPage } from './pages/SearchResultsPage';
import { SimulationRunnerPage } from './pages/SimulationRunnerPage';
import { SitemapPage } from './pages/SitemapPage';
import { TaxonomyExplorerPage } from './pages/TaxonomyExplorerPage';
import { TrainingLabPage } from './pages/TrainingLabPage';
import { ROUTES } from './routes/routes';

export default function App() {
  return (
    <AccessibilityProvider>
      <AuthRoleProvider>
        <AssessmentProvider>
          <CareerProvider>
            <CurriculumProvider>
            <CmsProvider>
            <TutorProvider>
            <BrowserRouter>
            <RouteMetadata />
          <Routes>
            {/* 1. Public Website Layout */}
            <Route element={<PublicLayout />}>
              <Route path={ROUTES.home} element={<LandingPage />} />
              <Route path={ROUTES.explore} element={<ExplorePage />} />
              <Route path={ROUTES.learningPaths} element={<LearningPathsPage />} />
              <Route path={ROUTES.curriculum} element={<CurriculumPage />} />
              <Route path={ROUTES.knowledge} element={<KnowledgeHierarchyPage />} />
              <Route path={ROUTES.knowledgeNode} element={<KnowledgeHierarchyPage />} />
              <Route path={ROUTES.taxonomy} element={<TaxonomyExplorerPage />} />
              <Route path={ROUTES.taxonomyDomain} element={<DomainDetailPage />} />
              <Route path={ROUTES.learningEngine} element={<LearningEngineIndexPage />} />
              <Route path={ROUTES.learningEngineLesson} element={<UniversalLessonPage />} />
              <Route path={ROUTES.courseDetail} element={<CourseDetailPage />} />
              <Route path={ROUTES.lessonPlayer} element={<LessonPlayerPage />} />
              <Route path={ROUTES.glossary} element={<GlossaryPage />} />
              <Route path={ROUTES.glossaryTerm} element={<GlossaryTermDetailPage />} />
              <Route path={ROUTES.library} element={<LibraryPage />} />
              <Route path={ROUTES.resourceDetail} element={<ResourceDetailPage />} />
              <Route path={ROUTES.practice} element={<PracticePage />} />
              <Route path={ROUTES.trainingLab} element={<TrainingLabPage />} />
              <Route path={ROUTES.trainingLabSim} element={<SimulationRunnerPage />} />
              <Route path={ROUTES.assessments} element={<AssessmentsHubPage />} />
              <Route path={ROUTES.assessmentRunner} element={<AssessmentRunnerPage />} />
              <Route path={ROUTES.certificateVerify} element={<CertificateVerifyPage />} />
              <Route path={ROUTES.certificateVerifyId} element={<CertificateVerifyPage />} />
              <Route path={ROUTES.careers} element={<CareersPage />} />
              <Route path={ROUTES.careerRole} element={<CareerRoleDetailPage />} />
              <Route path={ROUTES.about} element={<AboutPage />} />
              <Route path={ROUTES.contact} element={<ContactPage />} />
              <Route path={ROUTES.help} element={<HelpPage />} />
              <Route path={ROUTES.faq} element={<FaqPage />} />
              <Route path={ROUTES.search} element={<SearchResultsPage />} />
              <Route path={ROUTES.sitemap} element={<SitemapPage />} />
              <Route path={ROUTES.login} element={<LoginPage />} />
              <Route path={ROUTES.getStarted} element={<GetStartedPage />} />
              <Route path={ROUTES.legal} element={<LegalPage />} />
              <Route path={ROUTES.accessDenied} element={<AccessDeniedPage />} />
              {/* Backwards-compatible aliases from Milestone 1 */}
              <Route path={ROUTES.dashboard} element={<Navigate to={ROUTES.learnerDashboard} replace />} />
              <Route path={ROUTES.assistant} element={<Navigate to={ROUTES.learnerAiTutor} replace />} />
              <Route path="*" element={<NotFoundPage />} />
            </Route>

            {/* 2. Learner Application Workspace (Collapsible Sidebar Layout) */}
            <Route path={ROUTES.learnerRoot} element={<LearnerShell />}>
              <Route index element={<Navigate to={ROUTES.learnerDashboard} replace />} />
              <Route path="dashboard" element={<DashboardPage />} />
              <Route path="my-learning" element={<MyLearningPage />} />
              <Route path="courses" element={<ExplorePage />} />
              <Route path="learning-paths" element={<LearningPathsPage />} />
              <Route path="curriculum" element={<CurriculumPage />} />
              <Route path="glossary" element={<GlossaryPage />} />
              <Route path="glossary/:termSlug" element={<GlossaryTermDetailPage />} />
              <Route path="library" element={<LibraryPage />} />
              <Route path="practice" element={<PracticePage />} />
              <Route path="training-lab" element={<TrainingLabPage />} />
              <Route path="training-lab/:simSlug" element={<SimulationRunnerPage />} />
              <Route path="assessments" element={<AssessmentsHubPage />} />
              <Route path="assessments/:assessmentSlug" element={<AssessmentRunnerPage />} />
              <Route path="bookmarks" element={<BookmarksPage />} />
              <Route path="notes" element={<NotesPage />} />
              <Route path="certificates" element={<CertificatesHubPage />} />
              <Route path="ai-tutor" element={<AssistantPage />} />
              <Route path="careers" element={<CareersPage />} />
              <Route path="careers/roles/:roleSlug" element={<CareerRoleDetailPage />} />
              <Route path="settings" element={<LearnerSettingsPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Route>

            {/* 3. Separate Isolated Admin Console (Role-Gated) */}
            <Route path={ROUTES.admin} element={<AdminShell />}>
              <Route index element={<AdminSectionPage section="overview" />} />
              <Route path="content" element={<AdminSectionPage section="content" />} />
              <Route path="courses" element={<AdminSectionPage section="courses" />} />
              <Route path="learning-paths" element={<AdminSectionPage section="learning-paths" />} />
              <Route path="curriculum" element={<AdminCurriculumPage />} />
              <Route path="departments" element={<AdminSectionPage section="departments" />} />
              <Route path="modules" element={<AdminSectionPage section="modules" />} />
              <Route path="lessons" element={<AdminSectionPage section="lessons" />} />
              <Route path="glossary" element={<AdminSectionPage section="glossary" />} />
              <Route path="resources" element={<AdminSectionPage section="resources" />} />
              <Route path="assessments" element={<AdminSectionPage section="assessments" />} />
              <Route path="question-bank" element={<AdminSectionPage section="question-bank" />} />
              <Route path="careers" element={<AdminSectionPage section="careers" />} />
              <Route path="ai-tutor" element={<AdminSectionPage section="ai-tutor" />} />
              <Route path="users" element={<AdminSectionPage section="users" />} />
              <Route path="reports" element={<AdminSectionPage section="reports" />} />
              <Route path="reviews" element={<AdminSectionPage section="reviews" />} />
              <Route path="validation" element={<AdminSectionPage section="validation" />} />
              <Route path="sources" element={<AdminSectionPage section="sources" />} />
              <Route path="settings" element={<AdminSectionPage section="settings" />} />
              <Route path="*" element={<NotFoundPage />} />
            </Route>
          </Routes>
            </BrowserRouter>
            </TutorProvider>
            </CmsProvider>
            </CurriculumProvider>
          </CareerProvider>
        </AssessmentProvider>
      </AuthRoleProvider>
    </AccessibilityProvider>
  );
}
