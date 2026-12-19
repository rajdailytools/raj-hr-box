import { CATALOGUE_TOOLS } from './catalogueTools';
import { COUNTRIES, type CountrySlug } from './countries';

export type CategoryId =
  | 'salary-payroll'
  | 'employee-management'
  | 'hr-document-generators'
  | 'attendance-leave'
  | 'recruitment-hiring'
  | 'workforce-management'
  | 'compensation-benefits'
  | 'hr-calculators';

export type ToolType = 'calculator' | 'document-generator' | 'planner-template';

export type ToolIconName =
  | 'IdCard'
  | 'Database'
  | 'UserCheck'
  | 'CalendarOff'
  | 'FileCheck2'
  | 'FileSignature'
  | 'FileOutput'
  | 'Award'
  | 'ClipboardCheck'
  | 'AlertTriangle'
  | 'ScrollText'
  | 'CalendarDays'
  | 'Scale'
  | 'Clock'
  | 'CalendarClock'
  | 'TrendingDown'
  | 'Calculator'
  | 'ClipboardList'
  | 'DollarSign'
  | 'Wallet'
  | 'Banknote'
  | 'Repeat'
  | 'Timer'
  | 'Briefcase'
  | 'Target'
  | 'Users'
  | 'BarChart3'
  | 'GraduationCap'
  | 'Gift'
  | 'Percent'
  | 'Shield'
  | 'PieChart'
  | 'Layers'
  | 'Activity';

export interface ToolCategory {
  id: CategoryId;
  name: string;
  shortDescription: string;
  iconName: ToolIconName;
  accentHex: string;
}

export interface ToolFaq {
  question: string;
  answer: string;
}

export interface HRToolMeta {
  slug: string;
  path: string;
  name: string;
  shortDescription: string;
  seoTitle: string;
  seoDescription: string;
  primaryCategory: CategoryId;
  categories: CategoryId[];
  iconName: ToolIconName;
  toolType?: ToolType;
  popular?: boolean;
  recentlyAdded?: boolean;
  supportedCountries?: CountrySlug[];
  keywords: string[];
  howToUse: string[];
  example: {
    scenario: string;
    inputs: string[];
    outputSummary: string;
  };
  seoGuide: {
    heading: string;
    paragraphs: string[];
  };
  faqs: ToolFaq[];
  relatedSlugs: string[];
}

export const TOOL_CATEGORIES: ToolCategory[] = [
  {
    id: 'salary-payroll',
    name: 'Salary & Payroll',
    shortDescription: 'Convert pay periods, estimate gross-to-net or net-to-gross pay, compute overtime, and plan company payroll budgets.',
    iconName: 'Wallet',
    accentHex: '#2563EB',
  },
  {
    id: 'employee-management',
    name: 'Employee Management',
    shortDescription: 'Create employee ID cards, maintain structured staff directories, and track attendance records.',
    iconName: 'IdCard',
    accentHex: '#172554',
  },
  {
    id: 'hr-document-generators',
    name: 'HR Document Generators',
    shortDescription: 'Draft ready-to-print offer, appointment, joining, leave, experience, relieving, warning, and resignation letters.',
    iconName: 'FileSignature',
    accentHex: '#06B6D4',
  },
  {
    id: 'attendance-leave',
    name: 'Attendance & Leave',
    shortDescription: 'Calculate attendance percentages, net business days, leave accrual, working hours, overtime hours, and leave balances.',
    iconName: 'CalendarDays',
    accentHex: '#059669',
  },
  {
    id: 'recruitment-hiring',
    name: 'Recruitment & Hiring',
    shortDescription: 'Measure cost per hire, hiring budgets, funnel conversion, time to hire, interview capacity, and candidate scorecards.',
    iconName: 'ClipboardList',
    accentHex: '#2563EB',
  },
  {
    id: 'workforce-management',
    name: 'Workforce Management',
    shortDescription: 'Build shift schedules, forecast headcount and FTEs, measure retention, turnover, utilization, and training ROI.',
    iconName: 'Clock',
    accentHex: '#172554',
  },
  {
    id: 'compensation-benefits',
    name: 'Compensation & Benefits',
    shortDescription: 'Calculate performance bonuses, sales commissions, employer benefits burden, and full total compensation packages.',
    iconName: 'Gift',
    accentHex: '#059669',
  },
  {
    id: 'hr-calculators',
    name: 'HR Calculators',
    shortDescription: 'Fast browser-side calculators for payroll, attendance, hiring metrics, retention, benefits, and workforce analytics.',
    iconName: 'Calculator',
    accentHex: '#06B6D4',
  },
];

export const EXISTING_TOOLS: HRToolMeta[] = [
  {
    slug: 'employee-id-card-generator',
    path: '/tools/employee-id-card-generator',
    name: 'Employee ID Card Generator',
    shortDescription: 'Design print-ready corporate employee ID badges with photo upload, company branding, and PNG download.',
    seoTitle: 'Free Employee ID Card Generator Online – Print & Download | RajHRBox',
    seoDescription: 'Create professional employee ID cards online with custom photo, designation, department, ID number, and company details. Download PNG or print instantly.',
    primaryCategory: 'employee-management',
    categories: ['employee-management'],
    iconName: 'IdCard',
    popular: true,
    keywords: ['id card', 'employee badge', 'staff card', 'photo id', 'lanyard card', 'onboarding'],
    howToUse: [
      'Enter the company name, employee full name, job designation, department, and unique employee ID code.',
      'Add contact details such as work phone, email address, blood group or office location, and validity date.',
      'Upload a passport-style employee photo directly from your device (processed locally in your browser).',
      'Choose between Vertical (Portrait) or Horizontal (Landscape) layout and pick a brand accent color.',
      'Click Download PNG to save a high-resolution image or Print ID Card to send directly to a badge printer.',
    ],
    example: {
      scenario: 'Onboarding a new Product Designer for a growing technology company.',
      inputs: [
        'Company: Vertex Cloud Technologies',
        'Employee: Ananya Sharma · ID: VCT-2048',
        'Role: Senior Product Designer · Department: Design',
      ],
      outputSummary: 'Generates a crisp front-and-back badge featuring the employee photo, department strip, contact details, and emergency return notice ready for CR80 card printing.',
    },
    seoGuide: {
      heading: 'Why Standardized Employee ID Cards Matter',
      paragraphs: [
        'A clear, consistent employee identification card strengthens workplace security and helps new hires integrate quickly across departments and office floors. Standard CR80 dimensions (85.6 mm × 54 mm) fit universal lanyards and badge holders.',
        'With RajHRBox, HR coordinators and small business owners can produce clean corporate ID badges without graphic design software. Because image rendering happens locally in your browser via HTML5 Canvas, employee portraits and personal phone numbers never leave your device.',
      ],
    },
    faqs: [
      {
        question: 'Is the uploaded employee photo sent to a server?',
        answer: 'No. Your photo is read locally using the browser FileReader API and drawn onto a local canvas element. Nothing is uploaded or stored externally.',
      },
      {
        question: 'What image format can I download?',
        answer: 'You can download a high-resolution PNG file of the front ID card suitable for digital sharing or printing, or use the Print button to print both front and back layouts.',
      },
      {
        question: 'Can I switch between portrait and landscape badge styles?',
        answer: 'Yes. Toggle between Portrait (vertical lanyard badge) and Landscape (horizontal card) at any time without re-entering employee details.',
      },
    ],
    relatedSlugs: ['employee-database-template', 'employee-joining-letter-generator', 'appointment-letter-generator'],
  },
  {
    slug: 'employee-database-template',
    path: '/tools/employee-database-template',
    name: 'Employee Database Template',
    shortDescription: 'Build, edit, filter, and export a structured employee directory as a clean spreadsheet-ready CSV file.',
    seoTitle: 'Employee Database Template & CSV Exporter Online | RajHRBox',
    seoDescription: 'Create and manage an employee directory directly in your browser. Add, edit, filter staff records, and export a valid CSV file for Excel or Google Sheets.',
    primaryCategory: 'employee-management',
    categories: ['employee-management', 'workforce-management'],
    iconName: 'Database',
    popular: true,
    keywords: ['employee directory', 'staff list', 'hr spreadsheet', 'csv export', 'roster', 'records'],
    howToUse: [
      'Review the pre-populated sample directory or click Clear Table to start from a blank roster.',
      'Use the Add Employee form to enter ID, full name, department, designation, email, phone, joining date, and employment status.',
      'Edit any existing employee inline or remove rows that are no longer needed.',
      'Filter records by department or search by name, email, or employee ID.',
      'Click Download CSV to export a standards-compliant file that opens cleanly in Microsoft Excel, Google Sheets, or HRIS software.',
    ],
    example: {
      scenario: 'Preparing a quarterly headcount export for Finance and IT provisioning.',
      inputs: [
        '6 staff records across Engineering, People Operations, Finance, and Marketing',
        'Columns: Employee ID, Name, Department, Role, Email, Phone, Joining Date, Status',
      ],
      outputSummary: 'Produces a UTF-8 CSV file with properly escaped cells ready for immediate spreadsheet import or payroll reconciliation.',
    },
    seoGuide: {
      heading: 'Organizing Clean Employee Master Data',
      paragraphs: [
        'An accurate employee master sheet is the foundation of smooth payroll runs, compliance audits, and leave administration. Keeping standardized fields—unique Employee ID, official email, department, role title, start date, and active status—prevents duplicate entries across teams.',
        'RajHRBox validates and escapes commas, quotation marks, and line breaks automatically according to RFC 4180 CSV rules so your exported employee database opens without broken columns.',
      ],
    },
    faqs: [
      {
        question: 'Will the exported CSV open properly in Excel and Google Sheets?',
        answer: 'Yes. The file includes a UTF-8 BOM marker and proper CSV quoting so special characters and international names render cleanly in Excel, Numbers, and Google Sheets.',
      },
      {
        question: 'Where is my employee data stored while I edit?',
        answer: 'Records live strictly in your current browser tab memory while you work. Closing or refreshing the tab clears unsaved entries, keeping confidential staff information private.',
      },
      {
        question: 'Can I customize departments and employment statuses?',
        answer: 'Yes. You can enter any custom department name and choose between Active, On Leave, Probation, or Inactive status for each record.',
      },
    ],
    relatedSlugs: ['employee-id-card-generator', 'shift-schedule-generator', 'employee-turnover-calculator'],
  },
  {
    slug: 'employee-attendance-calculator',
    path: '/tools/employee-attendance-calculator',
    name: 'Employee Attendance Calculator',
    shortDescription: 'Calculate exact employee attendance percentage, absence count, and policy compliance margin.',
    seoTitle: 'Employee Attendance Percentage Calculator Online | RajHRBox',
    seoDescription: 'Calculate employee attendance percentage from total working days, days present, and half days. Check minimum attendance compliance instantly.',
    primaryCategory: 'attendance-leave',
    categories: ['employee-management', 'attendance-leave', 'hr-calculators'],
    iconName: 'UserCheck',
    popular: true,
    keywords: ['attendance percentage', 'present days', 'absenteeism', 'payroll attendance', 'compliance'],
    howToUse: [
      'Enter the total scheduled working days in the evaluation period (month, quarter, or year).',
      'Enter the number of full days the employee was present and any optional half-days attended.',
      'Set your organization’s minimum required attendance target (for example, 80% or 85%).',
      'Click Calculate Attendance to view exact attendance percentage, effective days present, absent days, and threshold variance.',
      'Copy the formatted summary to attach to monthly HR reviews or payroll notes.',
    ],
    example: {
      scenario: 'Monthly payroll attendance review for a 22-working-day month.',
      inputs: [
        'Total Working Days: 22',
        'Full Days Present: 19 · Half Days: 2 (counts as 1.0 day)',
        'Minimum Policy Target: 85%',
      ],
      outputSummary: 'Effective Days Present: 20.0 / 22 → 90.91% attendance (5.91% above policy target, 2.0 days absent).',
    },
    seoGuide: {
      heading: 'How Attendance Percentage Is Calculated in HR',
      paragraphs: [
        'Standard HR attendance rate is calculated by dividing effective days present (full present days plus 0.5 × half days) by total scheduled working days, then multiplying by 100. Monitoring attendance consistency helps teams detect burnout early and verify variable attendance bonuses.',
        'Pairing attendance percentage with a clear target threshold gives managers an objective metric during quarterly check-ins without manual spreadsheet formula errors.',
      ],
    },
    faqs: [
      {
        question: 'How are half-days counted in the calculation?',
        answer: 'Each half-day is weighted as 0.5 present days and added to full present days before dividing by total working days.',
      },
      {
        question: 'What happens if I enter more present days than working days?',
        answer: 'The calculator validates your input and alerts you if effective present days exceed total working days so your report stays accurate.',
      },
      {
        question: 'Can I use this for quarterly or annual attendance tracking?',
        answer: 'Yes. Enter any total working day count—such as 22 for a month, 65 for a quarter, or 250 for a year.',
      },
    ],
    relatedSlugs: ['working-days-calculator', 'leave-balance-calculator', 'leave-application-generator'],
  },
  {
    slug: 'leave-application-generator',
    path: '/tools/leave-application-generator',
    name: 'Leave Application Generator',
    shortDescription: 'Generate polite, properly structured leave application letters and emails for managers and HR.',
    seoTitle: 'Leave Application Generator Online – Free HR Templates | RajHRBox',
    seoDescription: 'Write formal leave applications for sick leave, casual leave, annual vacation, or emergencies. Customize dates, handover details, and copy or print instantly.',
    primaryCategory: 'hr-document-generators',
    categories: ['hr-document-generators', 'attendance-leave'],
    iconName: 'CalendarOff',
    popular: true,
    keywords: ['leave letter', 'leave email', 'sick leave', 'casual leave', 'pto request', 'time off'],
    howToUse: [
      'Fill in your full name, employee ID, designation, department, and reporting manager details.',
      'Select the leave category (Annual, Sick, Casual, Emergency, Maternity/Paternity, or Unpaid Leave).',
      'Pick your leave start and end dates—the tool automatically counts total calendar leave days.',
      'Add your reason for leave, handover colleague name, and emergency contact note.',
      'Review or directly edit the generated letter, then Copy for email, Download Word/Text, or Print to PDF.',
    ],
    example: {
      scenario: 'Requesting 3 days of casual leave for a family wedding.',
      inputs: [
        'Employee: Rohan Mehta · Manager: Priya Nair',
        'Leave Type: Casual Leave · Dates: 14 Oct to 16 Oct (3 days)',
        'Handover Contact: Vikram Rao (Senior Analyst)',
      ],
      outputSummary: 'Creates a concise, respectful leave request with subject line, exact date range, return-to-office date, and task coverage commitment.',
    },
    seoGuide: {
      heading: 'Best Practices for Writing a Clear Leave Application',
      paragraphs: [
        'A well-written leave application eliminates back-and-forth emails with HR and managers by stating four essentials upfront: the exact dates away, total duration, reason summary, and who will handle urgent tasks during the absence.',
        'Whether you are submitting a formal printed form or sending an email to your reporting manager, keeping the tone concise and respectful speeds up approval.',
      ],
    },
    faqs: [
      {
        question: 'Can I edit the generated leave letter before copying?',
        answer: 'Yes. Click the Edit Text toggle inside the preview panel to modify any sentence before copying, downloading, or printing.',
      },
      {
        question: 'Does the generator include an email subject line?',
        answer: 'Yes. The generated application starts with a clean Subject line containing your leave type, name, and dates so you can paste it straight into email.',
      },
      {
        question: 'Can I save the leave application as a PDF?',
        answer: 'Yes. Click Print / Save PDF and select "Save as PDF" in your browser print dialog for a clean single-page layout.',
      },
    ],
    relatedSlugs: ['leave-balance-calculator', 'working-days-calculator', 'employee-attendance-calculator'],
  },
  {
    slug: 'employee-joining-letter-generator',
    path: '/tools/employee-joining-letter-generator',
    name: 'Employee Joining Letter Generator',
    shortDescription: 'Draft formal employee joining letters confirming onboarding date, reporting manager, and role.',
    seoTitle: 'Employee Joining Letter Generator – Free Editable Format | RajHRBox',
    seoDescription: 'Generate formal employee joining letters and joining reports with designation, joining date, reporting details, and company letterhead. Copy, download, or print.',
    primaryCategory: 'hr-document-generators',
    categories: ['hr-document-generators', 'employee-management'],
    iconName: 'FileCheck2',
    keywords: ['joining letter', 'joining report', 'onboarding letter', 'confirmation of joining'],
    howToUse: [
      'Choose the letter perspective: HR Joining Confirmation Letter or Employee Joining Report.',
      'Enter the company name, employee full name, designation, department, and official date of joining.',
      'Specify the office location, reporting manager, working hours, and onboarding checklist documents.',
      'Review the formatted letter, make optional direct text edits, and export via Copy, Word (.doc), or Print to PDF.',
    ],
    example: {
      scenario: 'Issuing a formal joining confirmation letter to a newly onboarded Software Engineer.',
      inputs: [
        'Company: Horizon Systems Pvt. Ltd.',
        'Employee: Karthik Verma · Role: Frontend Engineer',
        'Joining Date: May 4, 2026 · Location: Bengaluru Office',
      ],
      outputSummary: 'Produces a print-ready joining letter confirming start date, reporting time, orientation contact, and required verification documents.',
    },
    seoGuide: {
      heading: 'Difference Between an Offer Letter and a Joining Letter',
      paragraphs: [
        'While an offer letter proposes employment terms prior to acceptance, a joining letter formally confirms that the employee has reported for duty or outlines exact day-one onboarding instructions. Many organizations file a signed joining report in the employee personal docket for payroll activation.',
        'RajHRBox supports both formats—allowing HR teams to issue welcoming joining instructions and new employees to submit a formal joining confirmation on day one.',
      ],
    },
    faqs: [
      {
        question: 'Can both HR managers and new employees use this tool?',
        answer: 'Yes. Use the mode switch to generate either an HR-issued Joining Instruction Letter or an Employee-submitted Joining Report.',
      },
      {
        question: 'Can I download the letter in Word format?',
        answer: 'Yes. Click Download Word (.doc) to save an editable document compatible with Microsoft Word, LibreOffice, and Google Docs.',
      },
      {
        question: 'Is company letterhead styling included when printing?',
        answer: 'Yes. The print layout formats your company name and address cleanly at the top of the page and hides all website controls.',
      },
    ],
    relatedSlugs: ['offer-letter-generator', 'appointment-letter-generator', 'employee-id-card-generator'],
  },
  {
    slug: 'offer-letter-generator',
    path: '/tools/offer-letter-generator',
    name: 'Offer Letter Generator',
    shortDescription: 'Create formal job offer letters with role details, compensation package, start date, and acceptance block.',
    seoTitle: 'Free Job Offer Letter Generator Online – Print & Word | RajHRBox',
    seoDescription: 'Generate professional job offer letters with job title, salary, joining date, probation terms, and company details. Edit, copy, download Word, or save as PDF.',
    primaryCategory: 'hr-document-generators',
    categories: ['hr-document-generators', 'recruitment-hiring'],
    iconName: 'FileSignature',
    popular: true,
    keywords: ['job offer letter', 'employment offer', 'salary offer', 'hiring letter', 'ctc'],
    howToUse: [
      'Enter your company name, address, authorized signatory name, and signatory designation.',
      'Fill in the candidate’s full name, email/address, job title, department, and reporting manager.',
      'Set the compensation amount, pay frequency (Annual CTC or Monthly), currency, and probation duration.',
      'Choose the expected joining date, work mode (On-site, Hybrid, Remote), and offer validity deadline.',
      'Review or edit the generated offer letter and export via Print/Save PDF, Download Word (.doc), or Copy.',
    ],
    example: {
      scenario: 'Extending a full-time job offer to a Marketing Specialist.',
      inputs: [
        'Candidate: Sneha Kapoor · Role: Performance Marketing Specialist',
        'Compensation: ₹12,00,000 per annum · Hybrid (Gurugram)',
        'Joining Date: June 1, 2026 · Probation: 3 Months',
      ],
      outputSummary: 'Generates a clean corporate job offer letter complete with compensation summary, work arrangement, expiration date, and candidate acceptance signature lines.',
    },
    seoGuide: {
      heading: 'Essential Clauses in a Professional Job Offer Letter',
      paragraphs: [
        'A clear job offer letter protects both employer and candidate by aligning expectations before notice periods are served. Key elements include job title, reporting structure, gross compensation, start date, work location, probation terms, and an explicit offer acceptance deadline.',
        'Remember that an offer letter summarizes key employment terms; for comprehensive legal covenants and statutory clauses, follow up with a detailed Appointment Letter or Employment Agreement.',
      ],
    },
    faqs: [
      {
        question: 'Which currencies are supported in the Offer Letter Generator?',
        answer: 'You can select INR (₹), USD ($), GBP (£), or EUR (€), and the compensation figure formats cleanly in the letter.',
      },
      {
        question: 'Can I customize the clauses for our company policy?',
        answer: 'Yes. Toggle Edit Mode on the preview to customize any paragraph, benefits summary, or confidentiality wording before exporting.',
      },
      {
        question: 'Does it include a candidate acceptance signature block?',
        answer: 'Yes. Both the company authorized signatory block and the candidate acceptance signature section are automatically included.',
      },
    ],
    relatedSlugs: ['appointment-letter-generator', 'employee-joining-letter-generator', 'interview-evaluation-form-generator'],
  },
  {
    slug: 'resignation-letter-generator',
    path: '/tools/resignation-letter-generator',
    name: 'Resignation Letter Generator',
    shortDescription: 'Write a respectful, clear resignation letter with notice period dates and smooth transition commitment.',
    seoTitle: 'Resignation Letter Generator Online – Free Templates | RajHRBox',
    seoDescription: 'Generate a professional resignation letter in seconds with customizable tone, notice period dates, last working day, and transition commitment.',
    primaryCategory: 'hr-document-generators',
    categories: ['hr-document-generators', 'workforce-management'],
    iconName: 'FileOutput',
    popular: true,
    keywords: ['resignation letter', 'quit job letter', 'notice period letter', 'two weeks notice'],
    howToUse: [
      'Choose a writing tone: Standard Professional, Grateful & Warm, or Short & Direct.',
      'Enter your full name, designation, department, reporting manager’s name, and company name.',
      'Select your resignation submission date and last working day (or use our Notice Period Calculator first).',
      'Optionally include a brief reason for leaving and a handover commitment note.',
      'Copy the letter to email, download as Word/Text, or print to PDF for HR records.',
    ],
    example: {
      scenario: 'Giving 30 days formal notice while maintaining strong professional relationships.',
      inputs: [
        'Employee: Siddharth Nair · Role: Operations Manager',
        'Tone: Grateful & Warm · Notice Period: 30 Days',
        'Submission: July 1, 2026 · Last Working Day: July 31, 2026',
      ],
      outputSummary: 'Produces a dignified resignation letter clearly stating the official last working date, appreciation for growth opportunities, and full handover support.',
    },
    seoGuide: {
      heading: 'How to Resign Professionally Without Burning Bridges',
      paragraphs: [
        'A formal resignation letter becomes part of your permanent employment file. Keeping it concise, courteous, and factual ensures a smooth relieving process and preserves future references.',
        'Always confirm your exact notice period in your appointment letter before finalizing the last working date, and express readiness to document processes and train your successor.',
      ],
    },
    faqs: [
      {
        question: 'Should I include the reason for resigning in my letter?',
        answer: 'Including a reason is optional. If you prefer to keep it brief, select the Short & Direct tone or leave the reason field blank.',
      },
      {
        question: 'How do I know my exact last working day?',
        answer: 'Check your employment contract notice clause and use the RajHRBox Notice Period Calculator to verify the exact final working date.',
      },
      {
        question: 'Can I copy the letter directly into an email to my manager?',
        answer: 'Yes. Use the Copy Letter button to copy clean plain text ready for Gmail, Outlook, or Slack.',
      },
    ],
    relatedSlugs: ['notice-period-calculator', 'relieving-letter-generator', 'experience-letter-generator'],
  },
  {
    slug: 'experience-letter-generator',
    path: '/tools/experience-letter-generator',
    name: 'Experience Letter Generator',
    shortDescription: 'Generate official employee experience certificates with auto-calculated tenure and performance remarks.',
    seoTitle: 'Employee Experience Letter Generator Online – Free Format | RajHRBox',
    seoDescription: 'Create official employee experience certificates with tenure calculation, job title, conduct remarks, and authorized signatory block. Print or download Word.',
    primaryCategory: 'hr-document-generators',
    categories: ['hr-document-generators', 'employee-management'],
    iconName: 'Award',
    keywords: ['experience certificate', 'service certificate', 'employment verification', 'tenure letter'],
    howToUse: [
      'Enter company name, address, document reference number, and certificate issue date.',
      'Input the employee’s full name, employee ID, last held designation, and department.',
      'Select employment start date and end date—tenure duration is automatically calculated.',
      'Add a short summary of key responsibilities or conduct remarks and authorized signatory details.',
      'Export the print-ready experience certificate via Print/Save PDF, Download Word (.doc), or Copy.',
    ],
    example: {
      scenario: 'Issuing an experience certificate upon exit of a Senior Accountant after 3 years.',
      inputs: [
        'Company: Crestline Advisory LLP · Ref: CAL/HR/2026/114',
        'Employee: Meera Joshi · Designation: Senior Accountant',
        'Tenure: April 10, 2023 to April 9, 2026 (3 years)',
      ],
      outputSummary: 'Generates a formal "To Whomsoever It May Concern" experience certificate verifying employment dates, role, professional conduct, and signature block.',
    },
    seoGuide: {
      heading: 'What Employers Verify on an Experience Certificate',
      paragraphs: [
        'Future employers and background verification agencies rely on experience letters to validate official job titles, exact joining and exit dates, and full-time employment status. Including a document reference number and official HR signatory contact details makes verification seamless.',
        'Ensure the employment dates match payroll records and the corresponding Relieving Letter to avoid discrepancies during background checks.',
      ],
    },
    faqs: [
      {
        question: 'Does the tool calculate total employment tenure automatically?',
        answer: 'Yes. Once you enter the joining date and exit date, the tool displays the exact duration in years, months, and days.',
      },
      {
        question: 'How is an Experience Letter different from a Relieving Letter?',
        answer: 'An Experience Letter verifies roles, responsibilities, tenure, and conduct, whereas a Relieving Letter formally confirms resignation acceptance and release from company duties.',
      },
      {
        question: 'Can I customize the performance remarks?',
        answer: 'Yes. You can edit the remarks field or enable direct Edit Mode on the letter preview for complete customization.',
      },
    ],
    relatedSlugs: ['relieving-letter-generator', 'resignation-letter-generator', 'appointment-letter-generator'],
  },
  {
    slug: 'relieving-letter-generator',
    path: '/tools/relieving-letter-generator',
    name: 'Relieving Letter Generator',
    shortDescription: 'Issue formal relieving letters confirming resignation acceptance, last working day, and clearance status.',
    seoTitle: 'Relieving Letter Generator Online – Free HR Template | RajHRBox',
    seoDescription: 'Generate official employee relieving letters confirming resignation acceptance, final working date, and exit clearance. Copy, print to PDF, or download Word.',
    primaryCategory: 'hr-document-generators',
    categories: ['hr-document-generators', 'employee-management'],
    iconName: 'ClipboardCheck',
    keywords: ['relieving letter', 'exit letter', 'clearance confirmation', 'offboarding'],
    howToUse: [
      'Provide company details, letterhead address, reference number, and issue date.',
      'Enter employee name, employee ID, designation, and department.',
      'Specify the original joining date, resignation submission date, and final relieving date.',
      'Toggle inclusion of the asset clearance and full-and-final settlement clause.',
      'Review, optionally edit, and export via Print/Save PDF, Download Word (.doc), or Copy.',
    ],
    example: {
      scenario: 'Completing exit formalities for an employee finishing a 60-day notice period.',
      inputs: [
        'Employee: Arjun Malhotra · ID: EMP-0891 · Product Analyst',
        'Resignation Date: Feb 1, 2026 · Last Working Day: April 2, 2026',
        'Clearance: All company assets returned and dues settled',
      ],
      outputSummary: 'Produces a crisp official relieving letter formally releasing the employee from duties from close of business on the final working date.',
    },
    seoGuide: {
      heading: 'Why a Relieving Letter Is Crucial During Offboarding',
      paragraphs: [
        'A relieving letter formally closes the employment contract by confirming that the employee resigned in good standing, completed handover obligations, and has been relieved of all duties. Most enterprises require a relieving letter from an incoming hire’s previous employer prior to onboarding.',
        'HR teams typically issue the relieving letter on or shortly after the last working day once IT, finance, and manager clearance sign-offs are recorded.',
      ],
    },
    faqs: [
      {
        question: 'When should HR issue a relieving letter?',
        answer: 'It is typically issued on the employee’s last working day or alongside full-and-final settlement after exit clearances are complete.',
      },
      {
        question: 'Can I include a full-and-final settlement note?',
        answer: 'Yes. Use the built-in checkbox to include a clear confirmation that company assets were returned and full-and-final settlement is processed or scheduled.',
      },
      {
        question: 'Is the output formatted for company letterhead paper?',
        answer: 'Yes. You can keep the built-in clean digital letterhead or print onto pre-printed stationery.',
      },
    ],
    relatedSlugs: ['experience-letter-generator', 'resignation-letter-generator', 'notice-period-calculator'],
  },
  {
    slug: 'warning-letter-generator',
    path: '/tools/warning-letter-generator',
    name: 'Warning Letter Generator',
    shortDescription: 'Draft clear, objective workplace warning letters documenting incidents and corrective action plans.',
    seoTitle: 'Employee Warning Letter Generator – Free HR Format | RajHRBox',
    seoDescription: 'Create professional workplace warning letters for attendance, performance, or policy violations with corrective steps and acknowledgment signature lines.',
    primaryCategory: 'hr-document-generators',
    categories: ['hr-document-generators', 'employee-management'],
    iconName: 'AlertTriangle',
    keywords: ['warning letter', 'disciplinary notice', 'show cause', 'hr compliance', 'corrective action'],
    howToUse: [
      'Select the warning severity: First Written Warning, Second Written Warning, or Final Written Warning.',
      'Enter company details, employee name, ID, designation, department, and issue date.',
      'Pick the issue category (Attendance & Punctuality, Policy Violation, Performance Standards, or Workplace Conduct) and date of incident.',
      'Describe the factual incident clearly, outline expected corrective actions, and set a review date.',
      'Review the balanced, objective document and export via Print/Save PDF, Download Word (.doc), or Copy.',
    ],
    example: {
      scenario: 'Issuing a first written warning after repeated unscheduled absences.',
      inputs: [
        'Warning Level: First Written Warning · Category: Attendance & Punctuality',
        'Employee: Deepak Rao · Incident Dates: Multiple unannounced absences in March',
        'Review Window: 30-day improvement period',
      ],
      outputSummary: 'Generates a fair, well-documented disciplinary notice specifying the policy expectation, corrective milestones, and employee acknowledgment signature line.',
    },
    seoGuide: {
      heading: 'Writing Fair, Objective Disciplinary Warning Letters',
      paragraphs: [
        'Effective HR warning letters rely on documented facts rather than emotional language. State the specific dates, observed behavior, relevant company policy, measurable improvement goals, and follow-up review timeline.',
        'Including an employee acknowledgment signature section—clarifying that signature confirms receipt of the notice—creates a transparent record for progressive discipline.',
      ],
    },
    faqs: [
      {
        question: 'Does signing a warning letter mean the employee agrees with it?',
        answer: 'Our template explicitly notes that the employee’s signature acknowledges receipt of the letter and understanding of the expectations discussed.',
      },
      {
        question: 'Are multiple warning levels supported?',
        answer: 'Yes. Choose between First Written Warning, Second Written Warning, and Final Written Warning to adjust the escalation clause automatically.',
      },
      {
        question: 'Is this tool a substitute for legal advice?',
        answer: 'No. Always review formal disciplinary notices against your company handbook and local labor regulations before issuing.',
      },
    ],
    relatedSlugs: ['employee-attendance-calculator', 'appointment-letter-generator', 'relieving-letter-generator'],
  },
  {
    slug: 'appointment-letter-generator',
    path: '/tools/appointment-letter-generator',
    name: 'Appointment Letter Generator',
    shortDescription: 'Generate comprehensive formal appointment letters covering role, salary structure, probation, and terms.',
    seoTitle: 'Appointment Letter Generator Online – Free Editable Format | RajHRBox',
    seoDescription: 'Generate detailed employee appointment letters with designation, compensation, probation, notice period, working hours, and confidentiality clauses.',
    primaryCategory: 'hr-document-generators',
    categories: ['hr-document-generators', 'recruitment-hiring'],
    iconName: 'ScrollText',
    keywords: ['appointment letter', 'employment contract', 'joining terms', 'hr onboarding'],
    howToUse: [
      'Enter company details, registered address, reference number, and authorized signatory.',
      'Add employee name, residential address, designation, department, reporting manager, and work location.',
      'Configure joining date, annual/monthly compensation, currency, probation period, notice period, and weekly work schedule.',
      'Select standard clauses to include (Confidentiality, Leave Policy, Termination & Notice, Code of Conduct).',
      'Edit any section if needed, then export as Print/Save PDF, Word (.doc), or plain text.',
    ],
    example: {
      scenario: 'Issuing a formal appointment letter to a full-time Operations Lead upon joining.',
      inputs: [
        'Employee: Priya Deshmukh · Designation: Operations Lead',
        'Compensation: ₹16,50,000 Annual CTC · Probation: 6 Months',
        'Notice Period: 60 Days · Schedule: Monday to Friday (9:30 AM – 6:30 PM)',
      ],
      outputSummary: 'Produces a structured multi-clause appointment letter with numbered terms of employment and dual signature blocks.',
    },
    seoGuide: {
      heading: 'Key Sections Every Appointment Letter Should Include',
      paragraphs: [
        'An appointment letter formalizes the employer-employee relationship after an offer is accepted. Unlike a short offer summary, it details position responsibilities, compensation cadence, probation review criteria, notice periods, working hours, confidentiality obligations, and adherence to company policies.',
        'Having clear numbered clauses reduces ambiguity later during appraisals, transfers, or exits.',
      ],
    },
    faqs: [
      {
        question: 'Can I toggle optional legal clauses on or off?',
        answer: 'Yes. You can enable or disable clauses such as confidentiality, leave entitlement, and policy adherence directly from the form.',
      },
      {
        question: 'Can I customize the text after generating the letter?',
        answer: 'Yes. Click Edit Text in the preview bar to fine-tune specific compensation breakdowns or company-specific terms.',
      },
      {
        question: 'How do I print the appointment letter cleanly?',
        answer: 'Click Print / Save PDF—our print stylesheet formats the appointment letter cleanly across pages without website menus or input panels.',
      },
    ],
    relatedSlugs: ['offer-letter-generator', 'employee-joining-letter-generator', 'notice-period-calculator'],
  },
  {
    slug: 'working-days-calculator',
    path: '/tools/working-days-calculator',
    name: 'Working Days Calculator',
    shortDescription: 'Count exact business working days between any two dates while excluding custom weekends and holidays.',
    seoTitle: 'Working Days Calculator – Exclude Weekends & Holidays | RajHRBox',
    seoDescription: 'Calculate exact working days between two dates online. Customize weekend days and add public holidays to get accurate business day counts for HR and payroll.',
    primaryCategory: 'attendance-leave',
    categories: ['attendance-leave', 'hr-calculators', 'workforce-management'],
    iconName: 'CalendarDays',
    popular: true,
    keywords: ['business days', 'working days', 'workdays calculator', 'exclude holidays', 'payroll days'],
    howToUse: [
      'Select your Start Date and End Date for the measurement period.',
      'Choose whether to include the end date in the total day count.',
      'Check which days of the week are weekends for your organization (defaults to Saturday and Sunday; supports Sunday-only or Friday–Saturday schedules).',
      'Add any company or public holidays inside the range with optional holiday labels.',
      'Click Calculate Working Days to view total calendar days, net working days, weekend days excluded, and holidays excluded.',
    ],
    example: {
      scenario: 'Counting billable working days in a month with two public holidays.',
      inputs: [
        'Date Range: March 1, 2026 to March 31, 2026 (Inclusive)',
        'Weekends: Saturday & Sunday · Public Holidays: 2 weekday holidays',
      ],
      outputSummary: 'Total Calendar Days: 31 · Weekend Days: 9 · Weekday Holidays Excluded: 2 · Net Working Days: 20.',
    },
    seoGuide: {
      heading: 'Why HR Teams Need Custom Weekend & Holiday Controls',
      paragraphs: [
        'Not every organization operates on a Monday-to-Friday calendar. Retail teams, manufacturing plants, healthcare clinics, and Middle East offices often observe Sunday-only or Friday–Saturday weekends.',
        'Our Working Days Calculator also checks whether a public holiday falls on an already-excluded weekend day so it is never double-subtracted from your net working days.',
      ],
    },
    faqs: [
      {
        question: 'What happens if a public holiday falls on a weekend?',
        answer: 'The calculator detects holidays that fall on selected weekend days and avoids double-counting them so your net working days remain accurate.',
      },
      {
        question: 'Can I configure a 6-day work week (Sunday off only)?',
        answer: 'Yes. Simply uncheck Saturday under Weekend Days and leave only Sunday selected.',
      },
      {
        question: 'Does it handle leap years automatically?',
        answer: 'Yes. Calendar iteration uses exact browser Date arithmetic, accounting for 28-, 29-, 30-, and 31-day months automatically.',
      },
    ],
    relatedSlugs: ['employee-attendance-calculator', 'notice-period-calculator', 'leave-balance-calculator'],
  },
  {
    slug: 'leave-balance-calculator',
    path: '/tools/leave-balance-calculator',
    name: 'Leave Balance Calculator',
    shortDescription: 'Track allocated, carried-forward, used, and pending leaves across multiple leave categories.',
    seoTitle: 'Employee Leave Balance Calculator Online | RajHRBox',
    seoDescription: 'Calculate remaining employee leave balance across Annual, Sick, Casual, and Comp-Off categories. Export summary reports as CSV or copy instantly.',
    primaryCategory: 'attendance-leave',
    categories: ['attendance-leave', 'hr-calculators'],
    iconName: 'Scale',
    keywords: ['pto balance', 'remaining leave', 'annual leave tracker', 'sick leave balance', 'leave ledger'],
    howToUse: [
      'Review the default leave categories (Annual/Earned, Sick, Casual, Compensatory Off) or add custom leave types.',
      'Enter each category’s annual allocation, carried-forward balance, days already used, and pending approval requests.',
      'View live available balance, projected balance after pending requests, and utilization percentages.',
      'Click Download CSV or Copy Summary to share an up-to-date leave statement with an employee or manager.',
    ],
    example: {
      scenario: 'Mid-year leave balance check before approving a 5-day vacation request.',
      inputs: [
        'Annual Leave: 18 allocated + 3 carry-forward − 6 used − 2 pending',
        'Sick Leave: 10 allocated − 2 used · Casual Leave: 6 allocated − 3 used',
      ],
      outputSummary: 'Total Entitlement: 37 days · Used: 11 days · Pending: 2 days · Net Available Balance: 24 days.',
    },
    seoGuide: {
      heading: 'Maintaining Transparent Employee Leave Ledgers',
      paragraphs: [
        'Clear visibility into available leave balances prevents unplanned staffing shortages and helps employees plan restorative time off before year-end lapse rules apply. Tracking pending requests separately from approved usage ensures managers never over-approve overlapping requests.',
        'Small teams without enterprise HRIS software can quickly calculate and export an employee’s exact leave statement in CSV format using RajHRBox.',
      ],
    },
    faqs: [
      {
        question: 'Can I track half-day leaves like 1.5 or 2.5 days?',
        answer: 'Yes. All numeric fields support decimal increments such as 0.5 days.',
      },
      {
        question: 'Can I add custom company leave policies like Bereavement or Study Leave?',
        answer: 'Yes. Click Add Leave Type to add as many custom leave buckets as your policy includes.',
      },
      {
        question: 'Does the calculator warn if used leaves exceed entitlement?',
        answer: 'Yes. Any category with negative remaining balance is explicitly flagged as Overdrawn with a clear text label.',
      },
    ],
    relatedSlugs: ['leave-application-generator', 'working-days-calculator', 'employee-attendance-calculator'],
  },
  {
    slug: 'shift-schedule-generator',
    path: '/tools/shift-schedule-generator',
    name: 'Shift Schedule Generator',
    shortDescription: 'Build weekly employee shift rosters with customizable shifts, auto-rotation, CSV export, and print view.',
    seoTitle: 'Employee Shift Schedule Generator Online – Free Roster | RajHRBox',
    seoDescription: 'Create weekly employee shift schedules with customizable Morning, Evening, Night, and Off shifts. Auto-generate rotations, edit cells, print, or download CSV.',
    primaryCategory: 'workforce-management',
    categories: ['workforce-management', 'employee-management'],
    iconName: 'Clock',
    keywords: ['shift roster', 'work schedule', 'duty rota', 'shift planner', 'weekly roster'],
    howToUse: [
      'Set the schedule title and week starting date.',
      'Customize your shift labels and timings (for example, Morning 08:00–16:00, Evening 14:00–22:00, Night 22:00–06:00).',
      'Add or edit employees and their job roles in the staff list.',
      'Click Auto-Generate Balanced Roster to distribute shifts evenly with weekly days off, or click any grid cell to manually adjust a shift.',
      'Inspect the daily shift coverage totals at the bottom, then Print/Save PDF or Download CSV.',
    ],
    example: {
      scenario: 'Scheduling 5 customer support specialists across 7 days with 2 weekly days off each.',
      inputs: [
        'Staff: 5 Support Specialists · Days: Monday through Sunday',
        'Shifts: Morning (08–16), Evening (14–22), Night (22–06), Off',
      ],
      outputSummary: 'Generates an editable weekly matrix showing each employee’s daily shift, total working days per person, and coverage headcount per shift per day.',
    },
    seoGuide: {
      heading: 'Designing Fair and Sustainable Shift Rotations',
      paragraphs: [
        'Well-balanced shift rosters protect employee health while guaranteeing operational coverage during peak hours. Avoiding rapid back-to-back night-to-morning turnarounds and ensuring predictable rest days lowers absenteeism and turnover.',
        'RajHRBox calculates shift coverage totals per day automatically so team leads can spot understaffed shifts immediately before publishing the roster.',
      ],
    },
    faqs: [
      {
        question: 'Can I edit individual shifts after auto-generating the roster?',
        answer: 'Yes. Every cell in the schedule table is interactive—simply choose a different shift from the dropdown for any employee and day.',
      },
      {
        question: 'Can I rename shifts or change their hours?',
        answer: 'Yes. Edit the shift names and time ranges in the Shift Definitions panel and the entire schedule updates live.',
      },
      {
        question: 'Can I export the finished shift schedule to Excel?',
        answer: 'Yes. Click Download CSV to export the complete weekly matrix including daily shift labels and working day totals.',
      },
    ],
    relatedSlugs: ['employee-database-template', 'working-days-calculator', 'employee-attendance-calculator'],
  },
  {
    slug: 'notice-period-calculator',
    path: '/tools/notice-period-calculator',
    name: 'Notice Period Calculator',
    shortDescription: 'Find the exact last working day from resignation date, notice duration, and buyout adjustments.',
    seoTitle: 'Notice Period Calculator – Exact Last Working Day | RajHRBox',
    seoDescription: 'Calculate your exact notice period end date and last working day using resignation date, notice duration in days, weeks, or months, and buyout days.',
    primaryCategory: 'workforce-management',
    categories: ['workforce-management', 'hr-calculators', 'attendance-leave'],
    iconName: 'CalendarClock',
    popular: true,
    keywords: ['last working day', 'lwd calculator', 'notice period end date', 'resignation date', 'buyout'],
    howToUse: [
      'Select the date the resignation is submitted (or planned submission date).',
      'Enter the contractual notice duration in Days, Weeks, or Months—or pick a quick preset (15, 30, 60, or 90 days).',
      'Optionally enter any approved notice buyout days or leave adjustment days.',
      'Choose whether to adjust the final date to the previous Friday if it lands on a weekend.',
      'Click Calculate Last Working Day to see your exact end date, calendar/working days count, and offboarding milestone dates.',
    ],
    example: {
      scenario: 'Calculating last working day for a 60-day notice period with 10 days buyout.',
      inputs: [
        'Resignation Date: April 1, 2026',
        'Notice Period: 60 Days · Buyout Reduction: 10 Days (Net: 50 Days)',
      ],
      outputSummary: 'Displays the exact Last Working Day, remaining weekday count, and suggested handover and IT clearance checkpoint dates.',
    },
    seoGuide: {
      heading: 'How Notice Period Dates Are Computed',
      paragraphs: [
        'Contractual notice periods are typically expressed in calendar days (such as 30, 60, or 90 days) or calendar months. Depending on company policy, the submission day may count as Day 1, or counting begins the following calendar day.',
        'If an employee negotiates a partial notice buyout or adjusts accrued earned leave against the notice period, subtracting those approved days establishes the revised exit date for payroll and relieving documentation.',
      ],
    },
    faqs: [
      {
        question: 'Does notice period include weekends and public holidays?',
        answer: 'In most employment contracts, notice periods are counted in calendar days including weekends and holidays. Our calculator also displays the approximate weekdays within that period.',
      },
      {
        question: 'What if my calculated last working day falls on a Saturday or Sunday?',
        answer: 'Enable the "Move weekend end date to previous Friday" option to automatically align your final working day with a regular office business day.',
      },
      {
        question: 'Can I factor in notice period buyout days?',
        answer: 'Yes. Enter the approved buyout or waived days to shorten the calculated notice end date accordingly.',
      },
    ],
    relatedSlugs: ['resignation-letter-generator', 'relieving-letter-generator', 'working-days-calculator'],
  },
  {
    slug: 'employee-turnover-calculator',
    path: '/tools/employee-turnover-calculator',
    name: 'Employee Turnover Calculator',
    shortDescription: 'Measure employee turnover rate, retention rate, voluntary vs. involuntary exits, and annualized trends.',
    seoTitle: 'Employee Turnover Rate & Retention Calculator | RajHRBox',
    seoDescription: 'Calculate employee turnover percentage and retention rate from headcount and departures. Split voluntary vs. involuntary attrition and view annualized turnover.',
    primaryCategory: 'workforce-management',
    categories: ['workforce-management', 'hr-calculators'],
    iconName: 'TrendingDown',
    keywords: ['attrition rate', 'turnover percentage', 'employee retention', 'hr analytics', 'headcount'],
    howToUse: [
      'Select your reporting period (Monthly, Quarterly, Semi-Annual, or Annual).',
      'Enter starting headcount and ending headcount to compute average employees automatically—or switch to enter average headcount directly.',
      'Enter voluntary departures (resignations) and involuntary departures (terminations/layoffs).',
      'Click Calculate Turnover to see overall turnover rate, retention rate, annualized projection, and voluntary vs. involuntary breakdown.',
      'Copy the formatted HR analytics summary for leadership decks or quarterly people reports.',
    ],
    example: {
      scenario: 'Quarterly workforce retention review for a 120-person company.',
      inputs: [
        'Period: Quarterly · Starting Headcount: 116 · Ending Headcount: 124 (Avg: 120)',
        'Voluntary Exits: 5 · Involuntary Exits: 1 (Total Left: 6)',
      ],
      outputSummary: 'Quarterly Turnover Rate: 5.00% · Retention Rate: 95.00% · Annualized Turnover Rate: 20.00% (83.3% voluntary).',
    },
    seoGuide: {
      heading: 'Understanding the Employee Turnover Formula',
      paragraphs: [
        'Standard HR turnover rate is computed as (Total Employees Who Left ÷ Average Number of Employees) × 100, where Average Employees equals (Starting Headcount + Ending Headcount) ÷ 2.',
        'Separating voluntary turnover from involuntary turnover gives leadership sharper insight: rising voluntary attrition often points to compensation, growth, or manager alignment gaps, while involuntary attrition reflects hiring fit or restructuring.',
      ],
    },
    faqs: [
      {
        question: 'How is the annualized turnover rate calculated?',
        answer: 'Monthly turnover is multiplied by 12, quarterly turnover by 4, and semi-annual turnover by 2 to estimate the full-year run rate.',
      },
      {
        question: 'Can I enter average headcount directly if I already know it?',
        answer: 'Yes. Toggle between "Start & End Headcount" and "Direct Average Headcount" input modes.',
      },
      {
        question: 'How is retention rate related to turnover rate?',
        answer: 'In standard period reporting, Retention Rate is calculated as 100% minus the period turnover rate (bounded at 0%).',
      },
    ],
    relatedSlugs: ['recruitment-cost-calculator', 'employee-database-template', 'notice-period-calculator'],
  },
  {
    slug: 'recruitment-cost-calculator',
    path: '/tools/recruitment-cost-calculator',
    name: 'Recruitment Cost Calculator',
    shortDescription: 'Calculate total hiring spend and exact Cost Per Hire across advertising, agency, interview, and onboarding costs.',
    seoTitle: 'Recruitment Cost & Cost Per Hire Calculator | RajHRBox',
    seoDescription: 'Calculate total recruitment expenses and Cost Per Hire (CPH) across job boards, agency fees, internal HR time, assessments, and onboarding costs.',
    primaryCategory: 'recruitment-hiring',
    categories: ['recruitment-hiring', 'hr-calculators'],
    iconName: 'Calculator',
    keywords: ['cost per hire', 'cph calculator', 'hiring budget', 'recruiting roi', 'talent acquisition'],
    howToUse: [
      'Choose your reporting currency (INR, USD, GBP, or EUR) and enter total number of hires made in the campaign or period.',
      'Enter external recruiting costs such as job board postings, recruiting agency fees, background checks, and relocation/signing bonuses.',
      'Enter internal recruiting costs such as HR & interviewer time cost, ATS software allocation, and onboarding/training spend.',
      'Click Calculate Cost Per Hire to see total recruitment cost, Cost Per Hire (CPH), internal vs. external share, and category breakdown.',
      'Export the cost breakdown to CSV or copy the summary for hiring budget reviews.',
    ],
    example: {
      scenario: 'Evaluating hiring efficiency for a 4-person engineering hiring sprint.',
      inputs: [
        'Total Hires: 4 · Currency: USD',
        'Job Ads: $1,800 · Agency Fees: $6,000 · Interview Time: $2,400 · Assessments & Onboarding: $1,800',
      ],
      outputSummary: 'Total Recruitment Cost: $12,000 · Cost Per Hire (CPH): $3,000 (External share: 65%, Internal share: 35%).',
    },
    seoGuide: {
      heading: 'How to Measure Cost Per Hire Accurately (SHRM / ANSI Standard)',
      paragraphs: [
        'Cost Per Hire (CPH) follows a straightforward formula: (Total Internal Recruiting Costs + Total External Recruiting Costs) ÷ Total Number of Hires. Including internal interviewer hours and onboarding overhead reveals the true investment behind every seat filled.',
        'Tracking CPH alongside Employee Turnover helps talent acquisition leaders optimize sourcing channels and reduce unnecessary agency spend.',
      ],
    },
    faqs: [
      {
        question: 'What counts as internal vs. external recruitment costs?',
        answer: 'External costs include job board ads, staffing agencies, background screenings, and signing bonuses. Internal costs include recruiter/interviewer time, ATS tools, and onboarding.',
      },
      {
        question: 'Can I leave unused expense categories at zero?',
        answer: 'Yes. Any category left blank or set to 0 is cleanly excluded from non-zero breakdowns.',
      },
      {
        question: 'Can I download the itemized cost sheet?',
        answer: 'Yes. Click Download CSV to export the itemized hiring budget and Cost Per Hire metrics.',
      },
    ],
    relatedSlugs: ['employee-turnover-calculator', 'interview-evaluation-form-generator', 'offer-letter-generator'],
  },
  {
    slug: 'interview-evaluation-form-generator',
    path: '/tools/interview-evaluation-form-generator',
    name: 'Interview Evaluation Form Generator',
    shortDescription: 'Create structured, printable candidate interview scorecards with competency ratings and hiring decisions.',
    seoTitle: 'Interview Evaluation Form Generator – Printable Scorecard | RajHRBox',
    seoDescription: 'Build printable candidate interview evaluation forms with customizable skill criteria, 1–5 ratings, feedback notes, and structured hiring recommendations.',
    primaryCategory: 'recruitment-hiring',
    categories: ['recruitment-hiring', 'hr-document-generators'],
    iconName: 'ClipboardList',
    keywords: ['interview scorecard', 'candidate evaluation', 'hiring rubric', 'interview feedback form'],
    howToUse: [
      'Fill in candidate details (name, role applied for, department, interview stage, date) and interviewer information.',
      'Rate the candidate on a 1 to 5 scale across core competencies—or add/rename evaluation criteria tailored to the role.',
      'Add concise evidence notes for each competency, plus key strengths and potential risks.',
      'Select an overall hiring recommendation (Strong Hire, Hire, Hold / Further Review, or Do Not Hire).',
      'Print or save a clean, structured Interview Evaluation Sheet as PDF, or copy the text summary into your ATS.',
    ],
    example: {
      scenario: 'Documenting a technical round evaluation for a Backend Developer candidate.',
      inputs: [
        'Candidate: Neha Kulkarni · Role: Backend Engineer · Round: Technical Interview',
        'Scores: Role Knowledge (5/5), Problem Solving (4/5), Communication (4/5), Collaboration (5/5), Ownership (4/5)',
      ],
      outputSummary: 'Computes 22/25 total score (4.40 / 5.00 average, 88%) and produces a clean printable rubric sheet with Strong Hire recommendation.',
    },
    seoGuide: {
      heading: 'Why Structured Interview Scorecards Improve Hiring Quality',
      paragraphs: [
        'Unstructured interviews suffer from recency bias and inconsistent comparison across panelists. A standardized evaluation rubric ensures every candidate for a role is assessed against the exact same competencies and observable evidence.',
        'Capturing structured ratings and written strengths immediately after an interview helps hiring committees reach fair, defensible decisions faster.',
      ],
    },
    faqs: [
      {
        question: 'Can I add custom evaluation criteria for technical or leadership roles?',
        answer: 'Yes. Click Add Competency to include role-specific criteria such as System Design, Stakeholder Management, or Sales Discovery.',
      },
      {
        question: 'Does the form calculate the candidate’s total and average score automatically?',
        answer: 'Yes. As you select ratings from 1 to 5, the scorecard automatically computes the total points, average rating, and percentage score.',
      },
      {
        question: 'Can I print a blank evaluation sheet to fill out by hand?',
        answer: 'Yes. Click Reset to Clear Scores or print the formatted evaluation sheet with clean spaces for written notes.',
      },
    ],
    relatedSlugs: ['offer-letter-generator', 'recruitment-cost-calculator', 'appointment-letter-generator'],
  },
];

function inferToolType(tool: HRToolMeta): ToolType {
  if (tool.toolType) return tool.toolType;
  if (tool.slug.includes('database-template') || tool.slug.includes('shift-schedule') || tool.slug.includes('interview-time-planner')) {
    return 'planner-template';
  }
  if (tool.slug.includes('letter-generator') || tool.slug.includes('id-card-generator') || tool.slug.includes('evaluation-form') || tool.slug.includes('leave-application')) {
    return 'document-generator';
  }
  return 'calculator';
}

const ALL_COUNTRY_SLUGS: CountrySlug[] = COUNTRIES.map((c) => c.slug);

export const HR_TOOLS: HRToolMeta[] = [...EXISTING_TOOLS, ...CATALOGUE_TOOLS].map((tool) => ({
  ...tool,
  toolType: inferToolType(tool),
  supportedCountries: tool.supportedCountries ?? ALL_COUNTRY_SLUGS,
}));

export function getToolTypeLabel(type: ToolType): string {
  switch (type) {
    case 'calculator':
      return 'Calculator';
    case 'document-generator':
      return 'Document Generator';
    case 'planner-template':
      return 'Planner & Template';
  }
}

export function getToolBySlug(slug: string): HRToolMeta | undefined {
  return HR_TOOLS.find((tool) => tool.slug === slug);
}

export function getCategoryById(id: CategoryId): ToolCategory | undefined {
  return TOOL_CATEGORIES.find((cat) => cat.id === id);
}

export function getToolsByCategory(categoryId: CategoryId): HRToolMeta[] {
  return HR_TOOLS.filter((tool) => tool.categories.includes(categoryId));
}

export function getPopularTools(): HRToolMeta[] {
  return HR_TOOLS.filter((tool) => tool.popular);
}

export function getRecentlyAddedTools(): HRToolMeta[] {
  return HR_TOOLS.filter((tool) => tool.recentlyAdded);
}

export function searchTools(query: string): HRToolMeta[] {
  const q = query.trim().toLowerCase();
  if (!q) return HR_TOOLS;
  const tokens = q.split(/\s+/).filter(Boolean);

  // Check if the query references a specific country or currency
  const matchedCountry = COUNTRIES.some(
    (c) =>
      c.name.toLowerCase().includes(q) ||
      c.currency.toLowerCase() === q ||
      c.shortName.toLowerCase() === q
  );

  return HR_TOOLS.filter((tool) => {
    const primaryCat = getCategoryById(tool.primaryCategory)?.name.toLowerCase() ?? '';
    const allCats = tool.categories
      .map((c) => getCategoryById(c)?.name.toLowerCase() ?? '')
      .join(' ');
    const typeLabel = getToolTypeLabel(inferToolType(tool)).toLowerCase();
    const countryText = matchedCountry ? 'international global country multi currency' : '';
    const haystack = [
      tool.name,
      tool.slug.replace(/-/g, ' '),
      tool.shortDescription,
      primaryCat,
      allCats,
      typeLabel,
      tool.keywords.join(' '),
      countryText,
    ]
      .join(' ')
      .toLowerCase();

    return tokens.every((tok) => haystack.includes(tok));
  });
}
