import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { ThemeProvider } from './hooks/useTheme';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { ToolsDirectoryPage } from './pages/ToolsDirectoryPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { DisclaimerPage, PrivacyPolicyPage, TermsPage } from './pages/LegalPages';
import { NotFoundPage } from './pages/NotFoundPage';

// 18 Dedicated HR Tool Pages
import { EmployeeIdCardGenerator } from './tools/EmployeeIdCardGenerator';
import { EmployeeDatabaseTemplate } from './tools/EmployeeDatabaseTemplate';
import { EmployeeAttendanceCalculator } from './tools/EmployeeAttendanceCalculator';
import { LeaveApplicationGenerator } from './tools/LeaveApplicationGenerator';
import { EmployeeJoiningLetterGenerator } from './tools/EmployeeJoiningLetterGenerator';
import { OfferLetterGenerator } from './tools/OfferLetterGenerator';
import { ResignationLetterGenerator } from './tools/ResignationLetterGenerator';
import { ExperienceLetterGenerator } from './tools/ExperienceLetterGenerator';
import { RelievingLetterGenerator } from './tools/RelievingLetterGenerator';
import { WarningLetterGenerator } from './tools/WarningLetterGenerator';
import { AppointmentLetterGenerator } from './tools/AppointmentLetterGenerator';
import { WorkingDaysCalculator } from './tools/WorkingDaysCalculator';
import { LeaveBalanceCalculator } from './tools/LeaveBalanceCalculator';
import { ShiftScheduleGenerator } from './tools/ShiftScheduleGenerator';
import { NoticePeriodCalculator } from './tools/NoticePeriodCalculator';
import { EmployeeTurnoverCalculator } from './tools/EmployeeTurnoverCalculator';
import { RecruitmentCostCalculator } from './tools/RecruitmentCostCalculator';
import { InterviewEvaluationFormGenerator } from './tools/InterviewEvaluationFormGenerator';

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <Layout>
          <Routes>
            {/* Core Website Pages */}
            <Route path="/" element={<HomePage />} />
            <Route path="/tools" element={<ToolsDirectoryPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
            <Route path="/disclaimer" element={<DisclaimerPage />} />
            <Route path="/terms" element={<TermsPage />} />

            {/* Employee Management */}
            <Route path="/tools/employee-id-card-generator" element={<EmployeeIdCardGenerator />} />
            <Route path="/tools/employee-database-template" element={<EmployeeDatabaseTemplate />} />
            <Route path="/tools/employee-attendance-calculator" element={<EmployeeAttendanceCalculator />} />

            {/* HR Document Generators */}
            <Route path="/tools/leave-application-generator" element={<LeaveApplicationGenerator />} />
            <Route path="/tools/employee-joining-letter-generator" element={<EmployeeJoiningLetterGenerator />} />
            <Route path="/tools/offer-letter-generator" element={<OfferLetterGenerator />} />
            <Route path="/tools/resignation-letter-generator" element={<ResignationLetterGenerator />} />
            <Route path="/tools/experience-letter-generator" element={<ExperienceLetterGenerator />} />
            <Route path="/tools/relieving-letter-generator" element={<RelievingLetterGenerator />} />
            <Route path="/tools/warning-letter-generator" element={<WarningLetterGenerator />} />
            <Route path="/tools/appointment-letter-generator" element={<AppointmentLetterGenerator />} />

            {/* Attendance & Workforce Management */}
            <Route path="/tools/working-days-calculator" element={<WorkingDaysCalculator />} />
            <Route path="/tools/leave-balance-calculator" element={<LeaveBalanceCalculator />} />
            <Route path="/tools/shift-schedule-generator" element={<ShiftScheduleGenerator />} />
            <Route path="/tools/notice-period-calculator" element={<NoticePeriodCalculator />} />

            {/* Recruitment & HR Analytics */}
            <Route path="/tools/employee-turnover-calculator" element={<EmployeeTurnoverCalculator />} />
            <Route path="/tools/recruitment-cost-calculator" element={<RecruitmentCostCalculator />} />
            <Route path="/tools/interview-evaluation-form-generator" element={<InterviewEvaluationFormGenerator />} />

            {/* 404 Fallback */}
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </ThemeProvider>
  );
}
