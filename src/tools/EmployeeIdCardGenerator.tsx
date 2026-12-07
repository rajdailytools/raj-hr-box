import { useRef, useState } from 'react';
import { Download, Printer, RotateCcw, Trash2, Upload, User } from 'lucide-react';
import { getToolBySlug } from '../data/tools';
import { ToolPageShell } from '../components/ToolPageShell';
import { Field, inputClass } from '../components/FormFields';

interface IdCardState {
  companyName: string;
  companyTagline: string;
  employeeName: string;
  designation: string;
  department: string;
  employeeId: string;
  email: string;
  phone: string;
  bloodGroup: string;
  validUntil: string;
  officeAddress: string;
  accentColor: string;
  orientation: 'portrait' | 'landscape';
  photoDataUrl: string | null;
}

const DEFAULT_STATE: IdCardState = {
  companyName: 'Vertex Cloud Technologies',
  companyTagline: 'Enterprise Digital Solutions',
  employeeName: 'Ananya Sharma',
  designation: 'Senior Product Designer',
  department: 'Product & Design',
  employeeId: 'VCT-2048',
  email: 'ananya.sharma@vertexcloud.example',
  phone: '+91 98765 43210',
  bloodGroup: 'O+',
  validUntil: 'Dec 2028',
  officeAddress: 'Tower B, Cyber Park, Bengaluru',
  accentColor: '#3157D5',
  orientation: 'portrait',
  photoDataUrl: null,
};

const ACCENT_OPTIONS = [
  { name: 'Royal Blue', hex: '#3157D5' },
  { name: 'Deep Navy', hex: '#101B3D' },
  { name: 'Royal Purple', hex: '#7655D9' },
  { name: 'Teal Accent', hex: '#16B8A6' },
];

export function EmployeeIdCardGenerator() {
  const tool = getToolBySlug('employee-id-card-generator')!;
  const [form, setForm] = useState<IdCardState>(DEFAULT_STATE);
  const [downloading, setDownloading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const updateField = <K extends keyof IdCardState>(key: K, value: IdCardState[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        updateField('photoDataUrl', reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleReset = () => {
    setForm(DEFAULT_STATE);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleDownloadPng = async () => {
    setDownloading(true);
    try {
      const canvas = document.createElement('canvas');
      const isPortrait = form.orientation === 'portrait';
      const width = isPortrait ? 640 : 960;
      const height = isPortrait ? 1000 : 600;
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      // White rounded card background
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, width, height);

      if (isPortrait) {
        // Header banner
        ctx.fillStyle = form.accentColor;
        ctx.fillRect(0, 0, width, 240);

        // Company Name & Tagline
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 30px "Plus Jakarta Sans", Arial, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(form.companyName || 'Company Name', width / 2, 76, width - 64);
        ctx.fillStyle = 'rgba(255,255,255,0.85)';
        ctx.font = '18px "DM Sans", Arial, sans-serif';
        ctx.fillText(form.companyTagline || '', width / 2, 112, width - 64);

        // Photo circle
        const cx = width / 2;
        const cy = 240;
        const r = 92;
        ctx.save();
        ctx.beginPath();
        ctx.arc(cx, cy, r + 8, 0, Math.PI * 2);
        ctx.fillStyle = '#FFFFFF';
        ctx.fill();
        ctx.restore();

        await drawPhotoCircle(ctx, form.photoDataUrl, cx, cy, r, form.accentColor, form.employeeName);

        // Employee Name & Role
        ctx.textAlign = 'center';
        ctx.fillStyle = '#101B3D';
        ctx.font = 'bold 34px "Plus Jakarta Sans", Arial, sans-serif';
        ctx.fillText(form.employeeName || 'Employee Name', width / 2, 396, width - 64);

        ctx.fillStyle = form.accentColor;
        ctx.font = '600 22px "DM Sans", Arial, sans-serif';
        ctx.fillText(form.designation || 'Designation', width / 2, 434, width - 64);

        ctx.fillStyle = '#68738A';
        ctx.font = '19px "DM Sans", Arial, sans-serif';
        ctx.fillText(form.department || 'Department', width / 2, 468, width - 64);

        // Divider
        ctx.strokeStyle = '#E2E8F0';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(64, 508);
        ctx.lineTo(width - 64, 508);
        ctx.stroke();

        // Details grid
        const rows = [
          ['Employee ID', form.employeeId || '—'],
          ['Phone', form.phone || '—'],
          ['Email', form.email || '—'],
          ['Blood Group', form.bloodGroup || '—'],
          ['Valid Until', form.validUntil || '—'],
        ];
        ctx.textAlign = 'left';
        let y = 562;
        for (const [label, val] of rows) {
          ctx.fillStyle = '#68738A';
          ctx.font = '600 18px "DM Sans", Arial, sans-serif';
          ctx.fillText(label, 68, y);
          ctx.fillStyle = '#172033';
          ctx.font = '600 19px "DM Sans", Arial, sans-serif';
          ctx.textAlign = 'right';
          ctx.fillText(val, width - 68, y, 330);
          ctx.textAlign = 'left';
          y += 58;
        }

        // Bottom Accent Strip
        ctx.fillStyle = '#101B3D';
        ctx.fillRect(0, height - 76, width, 76);
        ctx.fillStyle = '#FFFFFF';
        ctx.textAlign = 'center';
        ctx.font = '16px "DM Sans", Arial, sans-serif';
        ctx.fillText(form.officeAddress || '', width / 2, height - 32, width - 48);
      } else {
        // Landscape layout
        ctx.fillStyle = form.accentColor;
        ctx.fillRect(0, 0, width, 128);

        ctx.fillStyle = '#FFFFFF';
        ctx.textAlign = 'left';
        ctx.font = 'bold 30px "Plus Jakarta Sans", Arial, sans-serif';
        ctx.fillText(form.companyName || 'Company Name', 48, 62, width - 260);
        ctx.fillStyle = 'rgba(255,255,255,0.85)';
        ctx.font = '18px "DM Sans", Arial, sans-serif';
        ctx.fillText(form.companyTagline || '', 48, 96, width - 260);

        ctx.textAlign = 'right';
        ctx.fillStyle = '#FFFFFF';
        ctx.font = '600 20px "JetBrains Mono", monospace';
        ctx.fillText(form.employeeId || '', width - 48, 76);

        // Left Photo
        await drawPhotoCircle(ctx, form.photoDataUrl, 160, 324, 96, form.accentColor, form.employeeName);

        // Right Employee Details
        ctx.textAlign = 'left';
        ctx.fillStyle = '#101B3D';
        ctx.font = 'bold 36px "Plus Jakarta Sans", Arial, sans-serif';
        ctx.fillText(form.employeeName || 'Employee Name', 300, 224, width - 340);

        ctx.fillStyle = form.accentColor;
        ctx.font = '600 22px "DM Sans", Arial, sans-serif';
        ctx.fillText(`${form.designation || 'Designation'} · ${form.department || ''}`, 300, 264, width - 340);

        const rows = [
          ['Phone:', form.phone || '—'],
          ['Email:', form.email || '—'],
          ['Blood Group:', form.bloodGroup || '—'],
          ['Valid Until:', form.validUntil || '—'],
        ];
        let y = 326;
        for (const [label, val] of rows) {
          ctx.fillStyle = '#68738A';
          ctx.font = '600 18px "DM Sans", Arial, sans-serif';
          ctx.fillText(label, 300, y);
          ctx.fillStyle = '#172033';
          ctx.font = '500 19px "DM Sans", Arial, sans-serif';
          ctx.fillText(val, 440, y, width - 480);
          y += 46;
        }

        // Bottom strip
        ctx.fillStyle = '#101B3D';
        ctx.fillRect(0, height - 62, width, 62);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = '16px "DM Sans", Arial, sans-serif';
        ctx.fillText(form.officeAddress || '', 48, height - 25, width - 96);
      }

      const dataUrl = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.href = dataUrl;
      const safeName = (form.employeeName || 'employee-id').toLowerCase().replace(/[^a-z0-9]+/g, '-');
      link.download = `${safeName}-id-card.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } finally {
      setDownloading(false);
    }
  };

  return (
    <ToolPageShell tool={tool}>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Input Form */}
        <div className="lg:col-span-6 bg-white dark:bg-[#131C35] rounded-2xl border border-slate-200/80 dark:border-slate-800 p-6 space-y-5 no-print">
          <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-200/80 dark:border-slate-800">
            <h2 className="text-base font-bold text-[#101B3D] dark:text-white">
              Employee &amp; Badge Details
            </h2>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#68738A] hover:text-[#3157D5] dark:text-slate-400"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset
            </button>
          </div>

          {/* Layout & Color Controls */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <p className="text-xs font-semibold text-[#172033] dark:text-slate-200 mb-1.5">Card Orientation</p>
              <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-[#F7F8FC] dark:bg-[#0C1224] border border-slate-200 dark:border-slate-700">
                <button
                  type="button"
                  onClick={() => updateField('orientation', 'portrait')}
                  className={`py-2 rounded-lg text-xs font-semibold transition-colors ${
                    form.orientation === 'portrait'
                      ? 'bg-[#3157D5] text-white'
                      : 'text-[#68738A] dark:text-slate-300 hover:text-[#101B3D] dark:hover:text-white'
                  }`}
                >
                  Portrait
                </button>
                <button
                  type="button"
                  onClick={() => updateField('orientation', 'landscape')}
                  className={`py-2 rounded-lg text-xs font-semibold transition-colors ${
                    form.orientation === 'landscape'
                      ? 'bg-[#3157D5] text-white'
                      : 'text-[#68738A] dark:text-slate-300 hover:text-[#101B3D] dark:hover:text-white'
                  }`}
                >
                  Landscape
                </button>
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold text-[#172033] dark:text-slate-200 mb-1.5">Accent Theme</p>
              <div className="flex items-center gap-2.5 h-11">
                {ACCENT_OPTIONS.map((c) => (
                  <button
                    key={c.hex}
                    type="button"
                    onClick={() => updateField('accentColor', c.hex)}
                    className={`w-8 h-8 rounded-full border-2 transition-transform ${
                      form.accentColor === c.hex
                        ? 'scale-110 border-[#101B3D] dark:border-white'
                        : 'border-transparent'
                    }`}
                    style={{ backgroundColor: c.hex }}
                    aria-label={`Select ${c.name} accent color`}
                    title={c.name}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Photo Upload */}
          <div>
            <p className="text-xs font-semibold text-[#172033] dark:text-slate-200 mb-1.5">Employee Photo</p>
            <div className="flex flex-wrap items-center gap-3">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handlePhotoUpload}
                className="hidden"
                id="id-photo-upload"
              />
              <label
                htmlFor="id-photo-upload"
                className="inline-flex items-center gap-2 h-10 px-4 rounded-xl bg-[#F7F8FC] dark:bg-[#0C1224] border border-slate-300 dark:border-slate-700 text-xs font-semibold text-[#101B3D] dark:text-white hover:border-[#3157D5] cursor-pointer transition-colors"
              >
                <Upload className="w-4 h-4 text-[#3157D5]" />
                {form.photoDataUrl ? 'Change Photo' : 'Upload Photo'}
              </label>
              {form.photoDataUrl && (
                <button
                  type="button"
                  onClick={() => {
                    updateField('photoDataUrl', null);
                    if (fileInputRef.current) fileInputRef.current.value = '';
                  }}
                  className="inline-flex items-center gap-1.5 h-10 px-3 rounded-xl text-xs font-medium text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  Remove
                </button>
              )}
              <span className="text-xs text-[#68738A] dark:text-slate-400">JPG or PNG · stays in browser</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Field label="Company Name" htmlFor="id-company" required>
              <input
                id="id-company"
                type="text"
                value={form.companyName}
                onChange={(e) => updateField('companyName', e.target.value)}
                placeholder="e.g. Acme Technologies"
                className={inputClass}
              />
            </Field>
            <Field label="Company Tagline" htmlFor="id-tagline">
              <input
                id="id-tagline"
                type="text"
                value={form.companyTagline}
                onChange={(e) => updateField('companyTagline', e.target.value)}
                placeholder="e.g. Digital Engineering"
                className={inputClass}
              />
            </Field>
            <Field label="Employee Full Name" htmlFor="id-emp-name" required>
              <input
                id="id-emp-name"
                type="text"
                value={form.employeeName}
                onChange={(e) => updateField('employeeName', e.target.value)}
                placeholder="e.g. Ananya Sharma"
                className={inputClass}
              />
            </Field>
            <Field label="Employee ID" htmlFor="id-emp-code" required>
              <input
                id="id-emp-code"
                type="text"
                value={form.employeeId}
                onChange={(e) => updateField('employeeId', e.target.value)}
                placeholder="e.g. EMP-2048"
                className={inputClass}
              />
            </Field>
            <Field label="Designation" htmlFor="id-designation" required>
              <input
                id="id-designation"
                type="text"
                value={form.designation}
                onChange={(e) => updateField('designation', e.target.value)}
                placeholder="e.g. Senior Product Designer"
                className={inputClass}
              />
            </Field>
            <Field label="Department" htmlFor="id-dept" required>
              <input
                id="id-dept"
                type="text"
                value={form.department}
                onChange={(e) => updateField('department', e.target.value)}
                placeholder="e.g. Product & Design"
                className={inputClass}
              />
            </Field>
            <Field label="Contact Phone" htmlFor="id-phone">
              <input
                id="id-phone"
                type="tel"
                value={form.phone}
                onChange={(e) => updateField('phone', e.target.value)}
                placeholder="+91 98765 43210"
                className={inputClass}
              />
            </Field>
            <Field label="Work Email" htmlFor="id-email">
              <input
                id="id-email"
                type="email"
                value={form.email}
                onChange={(e) => updateField('email', e.target.value)}
                placeholder="name@company.com"
                className={inputClass}
              />
            </Field>
            <Field label="Blood Group" htmlFor="id-blood">
              <input
                id="id-blood"
                type="text"
                value={form.bloodGroup}
                onChange={(e) => updateField('bloodGroup', e.target.value)}
                placeholder="e.g. O+"
                className={inputClass}
              />
            </Field>
            <Field label="Valid Until" htmlFor="id-valid">
              <input
                id="id-valid"
                type="text"
                value={form.validUntil}
                onChange={(e) => updateField('validUntil', e.target.value)}
                placeholder="e.g. Dec 2028"
                className={inputClass}
              />
            </Field>
            <Field label="Office Address / Return Location" htmlFor="id-address" className="sm:col-span-2">
              <input
                id="id-address"
                type="text"
                value={form.officeAddress}
                onChange={(e) => updateField('officeAddress', e.target.value)}
                placeholder="Office building & city"
                className={inputClass}
              />
            </Field>
          </div>
        </div>

        {/* Live ID Card Preview & Export Actions */}
        <div className="lg:col-span-6 space-y-5">
          <div className="bg-white dark:bg-[#131C35] rounded-2xl border border-slate-200/80 dark:border-slate-800 overflow-hidden">
            <div className="px-5 py-3.5 border-b border-slate-200/80 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2 bg-[#F7F8FC]/80 dark:bg-[#0F172E] no-print">
              <span className="text-xs font-semibold text-[#101B3D] dark:text-white">
                Live Badge Preview ({form.orientation === 'portrait' ? 'Portrait' : 'Landscape'})
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleDownloadPng}
                  disabled={downloading}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-[#3157D5] hover:bg-[#2748B8] text-white transition-colors whitespace-nowrap disabled:opacity-60"
                >
                  <Download className="w-3.5 h-3.5" />
                  {downloading ? 'Rendering...' : 'Download PNG'}
                </button>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-white dark:bg-[#131C35] text-[#172033] dark:text-white border border-slate-200 dark:border-slate-700 hover:border-[#3157D5] transition-colors whitespace-nowrap"
                >
                  <Printer className="w-3.5 h-3.5" />
                  Print / PDF
                </button>
              </div>
            </div>

            <div
              id="printable-document"
              className="p-6 sm:p-8 bg-[#F7F8FC] dark:bg-[#0C1224]/70 flex flex-col items-center gap-6"
            >
              {/* FRONT CARD */}
              {form.orientation === 'portrait' ? (
                <div className="w-full max-w-[320px] bg-white text-[#172033] rounded-2xl border border-slate-200 shadow-md overflow-hidden">
                  <div
                    className="px-5 pt-6 pb-14 text-center text-white"
                    style={{ backgroundColor: form.accentColor }}
                  >
                    <p className="font-display font-bold text-base leading-tight">
                      {form.companyName || 'Company Name'}
                    </p>
                    {form.companyTagline && (
                      <p className="text-[11px] text-white/80 mt-0.5">{form.companyTagline}</p>
                    )}
                  </div>

                  <div className="-mt-11 flex justify-center">
                    <div className="w-24 h-24 rounded-full border-4 border-white bg-[#F7F8FC] shadow-sm overflow-hidden flex items-center justify-center">
                      {form.photoDataUrl ? (
                        <img
                          src={form.photoDataUrl}
                          alt={form.employeeName || 'Employee portrait'}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <User className="w-10 h-10 text-slate-400" aria-hidden="true" />
                      )}
                    </div>
                  </div>

                  <div className="px-5 pt-3 pb-5 text-center">
                    <h3 className="font-display font-bold text-lg text-[#101B3D]">
                      {form.employeeName || 'Employee Name'}
                    </h3>
                    <p className="text-xs font-semibold mt-0.5" style={{ color: form.accentColor }}>
                      {form.designation || 'Designation'}
                    </p>
                    <p className="text-xs text-[#68738A] mt-0.5">{form.department || 'Department'}</p>

                    <div className="mt-4 pt-4 border-t border-slate-200 space-y-2 text-left text-xs">
                      <div className="flex justify-between gap-2">
                        <span className="text-[#68738A]">Employee ID</span>
                        <span className="font-mono font-semibold text-[#101B3D]">{form.employeeId || '—'}</span>
                      </div>
                      <div className="flex justify-between gap-2">
                        <span className="text-[#68738A]">Phone</span>
                        <span className="font-medium text-[#172033] truncate">{form.phone || '—'}</span>
                      </div>
                      <div className="flex justify-between gap-2">
                        <span className="text-[#68738A]">Email</span>
                        <span className="font-medium text-[#172033] truncate">{form.email || '—'}</span>
                      </div>
                      <div className="flex justify-between gap-2">
                        <span className="text-[#68738A]">Blood Group</span>
                        <span className="font-semibold text-[#172033]">{form.bloodGroup || '—'}</span>
                      </div>
                      <div className="flex justify-between gap-2">
                        <span className="text-[#68738A]">Valid Until</span>
                        <span className="font-medium text-[#172033]">{form.validUntil || '—'}</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-[#101B3D] text-white/90 text-[10px] text-center px-4 py-2.5">
                    {form.officeAddress || 'Authorized Corporate Identification'}
                  </div>
                </div>
              ) : (
                <div className="w-full max-w-[460px] bg-white text-[#172033] rounded-2xl border border-slate-200 shadow-md overflow-hidden">
                  <div
                    className="px-5 py-3.5 text-white flex items-center justify-between gap-3"
                    style={{ backgroundColor: form.accentColor }}
                  >
                    <div className="min-w-0">
                      <p className="font-display font-bold text-sm sm:text-base truncate">
                        {form.companyName || 'Company Name'}
                      </p>
                      {form.companyTagline && (
                        <p className="text-[11px] text-white/80 truncate">{form.companyTagline}</p>
                      )}
                    </div>
                    <span className="font-mono text-xs font-semibold shrink-0">
                      {form.employeeId || 'ID'}
                    </span>
                  </div>

                  <div className="p-5 flex items-center gap-5">
                    <div className="w-24 h-24 rounded-full border-2 border-slate-200 bg-[#F7F8FC] overflow-hidden flex items-center justify-center shrink-0">
                      {form.photoDataUrl ? (
                        <img
                          src={form.photoDataUrl}
                          alt={form.employeeName || 'Employee portrait'}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <User className="w-10 h-10 text-slate-400" aria-hidden="true" />
                      )}
                    </div>

                    <div className="min-w-0 flex-1 space-y-1">
                      <h3 className="font-display font-bold text-base sm:text-lg text-[#101B3D] truncate">
                        {form.employeeName || 'Employee Name'}
                      </h3>
                      <p className="text-xs font-semibold truncate" style={{ color: form.accentColor }}>
                        {form.designation || 'Designation'} · {form.department || 'Department'}
                      </p>
                      <div className="pt-2 space-y-1 text-[11px] text-[#68738A]">
                        <p className="truncate">
                          <strong className="text-[#172033]">Phone:</strong> {form.phone || '—'}
                        </p>
                        <p className="truncate">
                          <strong className="text-[#172033]">Email:</strong> {form.email || '—'}
                        </p>
                        <p>
                          <strong className="text-[#172033]">Blood:</strong> {form.bloodGroup || '—'} ·{' '}
                          <strong className="text-[#172033]">Valid:</strong> {form.validUntil || '—'}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-[#101B3D] text-white/90 text-[10px] px-5 py-2 flex items-center justify-between gap-2">
                    <span className="truncate">{form.officeAddress || 'Corporate Headquarters'}</span>
                    <span className="shrink-0 font-mono">OFFICIAL ID</span>
                  </div>
                </div>
              )}

              {/* BACK SIDE (for dual-sided print) */}
              <div className="w-full max-w-[320px] bg-white text-[#172033] rounded-2xl border border-slate-200 p-5 text-center space-y-3">
                <p className="text-[11px] font-semibold text-[#68738A] uppercase tracking-wider">
                  Reverse Side · Usage Policy
                </p>
                <p className="text-xs text-[#68738A] leading-relaxed">
                  This card is the property of{' '}
                  <strong className="text-[#101B3D]">{form.companyName || 'the organization'}</strong>{' '}
                  and must be worn visibly on company premises. It is non-transferable and must be surrendered upon separation.
                </p>
                <div className="pt-3 border-t border-slate-200 text-xs text-[#68738A]">
                  <p className="font-semibold text-[#101B3D]">If found, please return to:</p>
                  <p className="mt-0.5">{form.officeAddress || 'Human Resources Department'}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ToolPageShell>
  );
}

function drawPhotoCircle(
  ctx: CanvasRenderingContext2D,
  photoDataUrl: string | null,
  cx: number,
  cy: number,
  r: number,
  accentColor: string,
  employeeName: string
): Promise<void> {
  return new Promise((resolve) => {
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.closePath();
    ctx.clip();

    if (!photoDataUrl) {
      ctx.fillStyle = '#EEF2FF';
      ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
      const initials = (employeeName || 'EM')
        .split(/\s+/)
        .map((w) => w[0])
        .join('')
        .slice(0, 2)
        .toUpperCase();
      ctx.fillStyle = accentColor;
      ctx.font = 'bold 54px "Plus Jakarta Sans", Arial, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(initials, cx, cy + 2);
      ctx.restore();
      resolve();
      return;
    }

    const img = new Image();
    img.onload = () => {
      const scale = Math.max((r * 2) / img.width, (r * 2) / img.height);
      const drawW = img.width * scale;
      const drawH = img.height * scale;
      ctx.drawImage(img, cx - drawW / 2, cy - drawH / 2, drawW, drawH);
      ctx.restore();
      resolve();
    };
    img.onerror = () => {
      ctx.fillStyle = '#EEF2FF';
      ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
      ctx.restore();
      resolve();
    };
    img.src = photoDataUrl;
  });
}
