import { lazy, Suspense } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { ThemeProvider } from './hooks/useTheme';
import { CountryProvider } from './hooks/useCountry';
import { SavedToolsProvider } from './hooks/useSavedTools';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { ToolsDirectoryPage } from './pages/ToolsDirectoryPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { CALCULATOR_DEFINITIONS } from './utils/hrCalculations';

// Lazy-loaded core secondary pages
const CategoriesPage = lazy(() => import('./pages/CategoriesPage').then((m) => ({ default: m.CategoriesPage })));
const CategoryDetailPage = lazy(() =>
  import('./pages/CategoryDetailPage').then((m) => ({ default: m.CategoryDetailPage }))
);
const CountriesPage = lazy(() => import('./pages/CountriesPage').then((m) => ({ default: m.CountriesPage })));
const SavedToolsPage = lazy(() => import('./pages/SavedToolsPage').then((m) => ({ default: m.SavedToolsPage })));
const AboutPage = lazy(() => import('./pages/AboutPage').then((m) => ({ default: m.AboutPage })));
const ContactPage = lazy(() => import('./pages/ContactPage').then((m) => ({ default: m.ContactPage })));
const CountryPage = lazy(() => import('./pages/CountryPage').then((m) => ({ default: m.CountryPage })));
const PrivacyPolicyPage = lazy(() => import('./pages/LegalPages').then((m) => ({ default: m.PrivacyPolicyPage })));
const DisclaimerPage = lazy(() => import('./pages/LegalPages').then((m) => ({ default: m.DisclaimerPage })));
const TermsPage = lazy(() => import('./pages/LegalPages').then((m) => ({ default: m.TermsPage })));
const StructuredCalculatorPage = lazy(() =>
  import('./components/StructuredCalculatorPage').then((m) => ({ default: m.StructuredCalculatorPage }))
);

// Lazy-loaded 18 original dedicated HR tool pages
const EmployeeIdCardGenerator = lazy(() =>
  import('./tools/EmployeeIdCardGenerator').then((m) => ({ default: m.EmployeeIdCardGenerator }))
);
const EmployeeDatabaseTemplate = lazy(() =>
  import('./tools/EmployeeDatabaseTemplate').then((m) => ({ default: m.EmployeeDatabaseTemplate }))
);
const EmployeeAttendanceCalculator = lazy(() =>
  import('./tools/EmployeeAttendanceCalculator').then((m) => ({ default: m.EmployeeAttendanceCalculator }))
);
const LeaveApplicationGenerator = lazy(() =>
  import('./tools/LeaveApplicationGenerator').then((m) => ({ default: m.LeaveApplicationGenerator }))
);
const EmployeeJoiningLetterGenerator = lazy(() =>
  import('./tools/EmployeeJoiningLetterGenerator').then((m) => ({ default: m.EmployeeJoiningLetterGenerator }))
);
const OfferLetterGenerator = lazy(() =>
  import('./tools/OfferLetterGenerator').then((m) => ({ default: m.OfferLetterGenerator }))
);
const ResignationLetterGenerator = lazy(() =>
  import('./tools/ResignationLetterGenerator').then((m) => ({ default: m.ResignationLetterGenerator }))
);
const ExperienceLetterGenerator = lazy(() =>
  import('./tools/ExperienceLetterGenerator').then((m) => ({ default: m.ExperienceLetterGenerator }))
);
const RelievingLetterGenerator = lazy(() =>
  import('./tools/RelievingLetterGenerator').then((m) => ({ default: m.RelievingLetterGenerator }))
);
const WarningLetterGenerator = lazy(() =>
  import('./tools/WarningLetterGenerator').then((m) => ({ default: m.WarningLetterGenerator }))
);
const AppointmentLetterGenerator = lazy(() =>
  import('./tools/AppointmentLetterGenerator').then((m) => ({ default: m.AppointmentLetterGenerator }))
);
const WorkingDaysCalculator = lazy(() =>
  import('./tools/WorkingDaysCalculator').then((m) => ({ default: m.WorkingDaysCalculator }))
);
const LeaveBalanceCalculator = lazy(() =>
  import('./tools/LeaveBalanceCalculator').then((m) => ({ default: m.LeaveBalanceCalculator }))
);
const ShiftScheduleGenerator = lazy(() =>
  import('./tools/ShiftScheduleGenerator').then((m) => ({ default: m.ShiftScheduleGenerator }))
);
const NoticePeriodCalculator = lazy(() =>
  import('./tools/NoticePeriodCalculator').then((m) => ({ default: m.NoticePeriodCalculator }))
);
const EmployeeTurnoverCalculator = lazy(() =>
  import('./tools/EmployeeTurnoverCalculator').then((m) => ({ default: m.EmployeeTurnoverCalculator }))
);
const RecruitmentCostCalculator = lazy(() =>
  import('./tools/RecruitmentCostCalculator').then((m) => ({ default: m.RecruitmentCostCalculator }))
);
const InterviewEvaluationFormGenerator = lazy(() =>
  import('./tools/InterviewEvaluationFormGenerator').then((m) => ({ default: m.InterviewEvaluationFormGenerator }))
);

const CATALOGUE_SLUGS = Object.keys(CALCULATOR_DEFINITIONS);

function RouteLoadingFallback() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
      <div className="inline-block w-8 h-8 rounded-full border-2 border-[#14B8A6]/25 border-t-[#14B8A6] animate-spin" aria-hidden="true" />
      <p className="mt-3 text-sm text-[#0F2E2B]/70 dark:text-[#B8D7D1]/80">Loading HR tool…</p>
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <CountryProvider>
        <SavedToolsProvider>
          <BrowserRouter>
            <Layout>
              <Suspense fallback={<RouteLoadingFallback />}>
                <Routes>
                  {/* Core Website Pages */}
                  <Route path="/" element={<HomePage />} />
                  <Route path="/tools" element={<ToolsDirectoryPage />} />
                  <Route path="/categories" element={<CategoriesPage />} />
                  <Route path="/categories/" element={<CategoriesPage />} />
                  <Route path="/category/:slug" element={<CategoryDetailPage />} />
                  <Route path="/category/:slug/" element={<CategoryDetailPage />} />
                  <Route path="/countries" element={<CountriesPage />} />
                  <Route path="/countries/" element={<CountriesPage />} />
                  <Route path="/saved" element={<SavedToolsPage />} />
                  <Route path="/about" element={<AboutPage />} />
                  <Route path="/contact" element={<ContactPage />} />
                  <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
                  <Route path="/disclaimer" element={<DisclaimerPage />} />
                  <Route path="/terms" element={<TermsPage />} />

                  {/* 10 International Country Hubs */}
                  <Route path="/country/:slug" element={<CountryPage />} />
                  <Route path="/country/:slug/" element={<CountryPage />} />

                {/* 18 Existing Dedicated HR Tool Pages */}
                <Route path="/tools/employee-id-card-generator" element={<EmployeeIdCardGenerator />} />
                <Route path="/tools/employee-database-template" element={<EmployeeDatabaseTemplate />} />
                <Route path="/tools/employee-attendance-calculator" element={<EmployeeAttendanceCalculator />} />
                <Route path="/tools/leave-application-generator" element={<LeaveApplicationGenerator />} />
                <Route path="/tools/employee-joining-letter-generator" element={<EmployeeJoiningLetterGenerator />} />
                <Route path="/tools/offer-letter-generator" element={<OfferLetterGenerator />} />
                <Route path="/tools/resignation-letter-generator" element={<ResignationLetterGenerator />} />
                <Route path="/tools/experience-letter-generator" element={<ExperienceLetterGenerator />} />
                <Route path="/tools/relieving-letter-generator" element={<RelievingLetterGenerator />} />
                <Route path="/tools/warning-letter-generator" element={<WarningLetterGenerator />} />
                <Route path="/tools/appointment-letter-generator" element={<AppointmentLetterGenerator />} />
                <Route path="/tools/working-days-calculator" element={<WorkingDaysCalculator />} />
                <Route path="/tools/leave-balance-calculator" element={<LeaveBalanceCalculator />} />
                <Route path="/tools/shift-schedule-generator" element={<ShiftScheduleGenerator />} />
                <Route path="/tools/notice-period-calculator" element={<NoticePeriodCalculator />} />
                <Route path="/tools/employee-turnover-calculator" element={<EmployeeTurnoverCalculator />} />
                <Route path="/tools/recruitment-cost-calculator" element={<RecruitmentCostCalculator />} />
                <Route path="/tools/interview-evaluation-form-generator" element={<InterviewEvaluationFormGenerator />} />

                {/* 30 Newly Added Catalogue HR & Payroll Calculators */}
                {CATALOGUE_SLUGS.map((slug) => (
                  <Route
                    key={slug}
                    path={`/tools/${slug}`}
                    element={<StructuredCalculatorPage slug={slug} />}
                  />
                ))}

                {/* 404 Fallback */}
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </Suspense>
          </Layout>
        </BrowserRouter>
        </SavedToolsProvider>
      </CountryProvider>
    </ThemeProvider>
  );
}
