import { HR_TOOLS, type HRToolMeta } from './tools';

export interface PremiumCategory {
  id: string;
  name: string;
  shortName: string;
  description: string;
  image: string;
  glowColor: string;
  accentClass: string;
  path: string;
  toolSlugs: string[];
}

/**
 * The 15 official RajHRBox categories matching the master design reference.
 * Every category has a unique 3D illustration, its own dedicated route,
 * and maps strictly to real published HR tools (zero fake tools, zero empty pages).
 */
export const PREMIUM_CATEGORIES: PremiumCategory[] = [
  {
    id: 'recruitment-hiring',
    name: 'Recruitment & Hiring',
    shortName: 'Recruitment & Hiring',
    description: 'Hiring cost, funnel conversions, time to hire, interview planning, and job offer workflows.',
    image: '/images/cat_recruitment.jpg',
    glowColor: '#EC4899',
    accentClass: 'from-pink-500/80 to-rose-500/80',
    path: '/category/recruitment-hiring/',
    toolSlugs: [
      'cost-per-hire-calculator',
      'recruitment-cost-calculator',
      'hiring-budget-calculator',
      'recruitment-funnel-calculator',
      'candidate-conversion-rate-calculator',
      'time-to-hire-calculator',
      'interview-time-planner',
      'interview-evaluation-form-generator',
      'offer-letter-generator',
    ],
  },
  {
    id: 'resume-cv-tools',
    name: 'Resume & CV Tools',
    shortName: 'Resume & CV Tools',
    description: 'Self-audit resume readiness, structure interview evaluations, and prepare hiring profiles.',
    image: '/images/cat_resume.jpg',
    glowColor: '#7C3AED',
    accentClass: 'from-violet-500/80 to-indigo-500/80',
    path: '/category/resume-cv-tools/',
    toolSlugs: [
      'resume-score-calculator',
      'interview-evaluation-form-generator',
      'experience-letter-generator',
    ],
  },
  {
    id: 'payroll-salary',
    name: 'Payroll & Salary',
    shortName: 'Payroll & Salary',
    description: 'Salary conversion, gross-to-net, net-to-gross, hourly wages, overtime pay, and payroll runs.',
    image: '/images/cat_payroll.jpg',
    glowColor: '#D6A84F',
    accentClass: 'from-amber-400/90 to-orange-500/85',
    path: '/category/payroll-salary/',
    toolSlugs: [
      'salary-calculator',
      'payroll-calculator',
      'gross-to-net-salary-calculator',
      'net-to-gross-salary-calculator',
      'annual-to-monthly-salary-calculator',
      'monthly-to-annual-salary-calculator',
      'hourly-to-salary-calculator',
      'overtime-pay-calculator',
    ],
  },
  {
    id: 'attendance-working-hours',
    name: 'Attendance & Working Hours',
    shortName: 'Attendance & Hours',
    description: 'Track attendance percentages, net working hours, business days, and overtime hour splits.',
    image: '/images/cat_attendance.jpg',
    glowColor: '#22D3EE',
    accentClass: 'from-cyan-400/90 to-teal-500/85',
    path: '/category/attendance-working-hours/',
    toolSlugs: [
      'employee-attendance-calculator',
      'employee-working-hours-calculator',
      'employee-overtime-hours-calculator',
      'working-days-calculator',
      'business-days-calculator',
      'shift-hours-calculator',
    ],
  },
  {
    id: 'leave-holiday-management',
    name: 'Leave & Holiday Management',
    shortName: 'Leave & Holiday',
    description: 'Compute leave balances, pro-rata annual leave, PTO accrual, and formal leave applications.',
    image: '/images/cat_leave.jpg',
    glowColor: '#A855F7',
    accentClass: 'from-purple-500/85 to-fuchsia-500/85',
    path: '/category/leave-holiday-management/',
    toolSlugs: [
      'leave-balance-calculator',
      'annual-leave-calculator',
      'leave-accrual-calculator',
      'leave-application-generator',
      'working-days-calculator',
    ],
  },
  {
    id: 'employee-management',
    name: 'Employee Management',
    shortName: 'Employee Management',
    description: 'Employee ID badges, staff directories, headcount tracking, probation dates, and exits.',
    image: '/images/cat_employee.jpg',
    glowColor: '#14B8A6',
    accentClass: 'from-teal-400/85 to-emerald-500/85',
    path: '/category/employee-management/',
    toolSlugs: [
      'employee-id-card-generator',
      'employee-database-template',
      'employee-headcount-calculator',
      'probation-period-calculator',
      'employee-joining-letter-generator',
      'notice-period-calculator',
      'relieving-letter-generator',
    ],
  },
  {
    id: 'performance-management',
    name: 'Performance Management',
    shortName: 'Performance Mgmt',
    description: 'Weighted appraisal scores, productivity metrics, utilization rates, and review rubrics.',
    image: '/images/cat_performance.jpg',
    glowColor: '#F97316',
    accentClass: 'from-orange-500/85 to-amber-500/85',
    path: '/category/performance-management/',
    toolSlugs: [
      'performance-score-calculator',
      'employee-productivity-calculator',
      'employee-utilization-calculator',
      'interview-evaluation-form-generator',
    ],
  },
  {
    id: 'compensation-benefits',
    name: 'Compensation & Benefits',
    shortName: 'Compensation & Benefits',
    description: 'Performance bonuses, sales commissions, employer benefits burden, and total rewards.',
    image: '/images/cat_compensation.jpg',
    glowColor: '#10B981',
    accentClass: 'from-emerald-400/85 to-teal-500/85',
    path: '/category/compensation-benefits/',
    toolSlugs: [
      'bonus-calculator',
      'commission-calculator',
      'employee-benefits-cost-calculator',
      'total-compensation-calculator',
      'employee-cost-calculator',
    ],
  },
  {
    id: 'hr-analytics-workforce-planning',
    name: 'HR Analytics & Workforce Planning',
    shortName: 'HR Analytics & Planning',
    description: 'Turnover, retention, headcount forecasting, replacement cost, and workforce capacity.',
    image: '/images/cat_analytics.jpg',
    glowColor: '#06B6D4',
    accentClass: 'from-cyan-400/85 to-sky-500/85',
    path: '/category/hr-analytics-workforce-planning/',
    toolSlugs: [
      'workforce-planning-calculator',
      'employee-turnover-calculator',
      'employee-retention-rate-calculator',
      'employee-replacement-cost-calculator',
      'employee-headcount-calculator',
      'employee-productivity-calculator',
      'employee-utilization-calculator',
    ],
  },
  {
    id: 'training-development',
    name: 'Training & Development',
    shortName: 'Training & Dev',
    description: 'Calculate corporate L&D program investments, per-learner budgets, and measurable training ROI.',
    image: '/images/cat_training.jpg',
    glowColor: '#D6A84F',
    accentClass: 'from-amber-400/85 to-yellow-500/85',
    path: '/category/training-development/',
    toolSlugs: [
      'training-cost-calculator',
      'training-roi-calculator',
      'performance-score-calculator',
    ],
  },
  {
    id: 'employee-engagement',
    name: 'Employee Engagement',
    shortName: 'Employee Engagement',
    description: 'Measure workplace advocacy with eNPS, monitor retention trends, and track culture health.',
    image: '/images/cat_engagement.jpg',
    glowColor: '#F43F5E',
    accentClass: 'from-rose-500/85 to-pink-500/85',
    path: '/category/employee-engagement/',
    toolSlugs: [
      'employee-engagement-enps-calculator',
      'employee-retention-rate-calculator',
      'employee-turnover-calculator',
    ],
  },
  {
    id: 'hr-compliance-policies',
    name: 'HR Compliance & Policies',
    shortName: 'Compliance & Policies',
    description: 'Probation schedules, notice periods, warning notices, appointment clauses, and exit letters.',
    image: '/images/cat_compliance.jpg',
    glowColor: '#14B8A6',
    accentClass: 'from-teal-500/85 to-emerald-600/85',
    path: '/category/hr-compliance-policies/',
    toolSlugs: [
      'probation-period-calculator',
      'notice-period-calculator',
      'warning-letter-generator',
      'appointment-letter-generator',
      'relieving-letter-generator',
    ],
  },
  {
    id: 'workplace-shift-planning',
    name: 'Workplace & Shift Planning',
    shortName: 'Shift Planning',
    description: 'Generate rotating shift rosters, calculate overnight shift hours, and manage daily coverage.',
    image: '/images/cat_shift.jpg',
    glowColor: '#7C3AED',
    accentClass: 'from-indigo-500/85 to-purple-500/85',
    path: '/category/workplace-shift-planning/',
    toolSlugs: [
      'shift-schedule-generator',
      'shift-hours-calculator',
      'employee-working-hours-calculator',
      'employee-overtime-hours-calculator',
    ],
  },
  {
    id: 'employee-cost-budgeting',
    name: 'Employee Cost & Budgeting',
    shortName: 'Cost & Budgeting',
    description: 'Fully loaded employee cost, annual HR budgets, hiring budgets, and replacement expenses.',
    image: '/images/cat_budget.jpg',
    glowColor: '#F59E0B',
    accentClass: 'from-amber-500/85 to-orange-500/85',
    path: '/category/employee-cost-budgeting/',
    toolSlugs: [
      'employee-cost-calculator',
      'hr-budget-calculator',
      'hiring-budget-calculator',
      'payroll-calculator',
      'employee-benefits-cost-calculator',
      'employee-replacement-cost-calculator',
    ],
  },
  {
    id: 'hr-productivity-documents',
    name: 'HR Productivity & Documents',
    shortName: 'HR Documents',
    description: 'Ready-to-print offer, appointment, joining, leave, experience, relieving, warning, and exit letters.',
    image: '/images/cat_documents.jpg',
    glowColor: '#22D3EE',
    accentClass: 'from-cyan-400/85 to-teal-500/85',
    path: '/category/hr-productivity-documents/',
    toolSlugs: [
      'offer-letter-generator',
      'appointment-letter-generator',
      'employee-joining-letter-generator',
      'leave-application-generator',
      'experience-letter-generator',
      'relieving-letter-generator',
      'warning-letter-generator',
      'resignation-letter-generator',
      'employee-id-card-generator',
    ],
  },
];

export function getPremiumCategoryById(id: string): PremiumCategory | undefined {
  return PREMIUM_CATEGORIES.find((cat) => cat.id === id);
}

export function getToolsForPremiumCategory(category: PremiumCategory): HRToolMeta[] {
  const slugSet = new Set(category.toolSlugs);
  return HR_TOOLS.filter((tool) => slugSet.has(tool.slug));
}
