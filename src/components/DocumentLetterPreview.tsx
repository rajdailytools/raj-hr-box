import { useEffect, useState } from 'react';
import { Check, Copy, Edit3, Eye, FileDown, FileText, Printer, RotateCcw } from 'lucide-react';
import { copyTextToClipboard, downloadTextFile, downloadWordDocument } from '../utils/exportUtils';

interface DocumentLetterPreviewProps {
  documentTitle: string;
  companyName?: string;
  companyAddress?: string;
  referenceNumber?: string;
  generatedContent: string;
  fileNameBase: string;
}

export function DocumentLetterPreview({
  documentTitle,
  companyName,
  companyAddress,
  referenceNumber,
  generatedContent,
  fileNameBase,
}: DocumentLetterPreviewProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [customContent, setCustomContent] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  // Sync generated content unless user has manually edited
  useEffect(() => {
    setCustomContent(null);
  }, [generatedContent]);

  const activeText = customContent !== null ? customContent : generatedContent;

  const handleCopy = async () => {
    const ok = await copyTextToClipboard(activeText);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handlePrint = () => {
    setIsEditing(false);
    setTimeout(() => window.print(), 60);
  };

  const handleDownloadWord = () => {
    downloadWordDocument(documentTitle, activeText, `${fileNameBase}.doc`, companyName);
  };

  const handleDownloadTxt = () => {
    downloadTextFile(activeText, `${fileNameBase}.txt`);
  };

  return (
    <div className="bg-white dark:bg-[#131C35] rounded-2xl border border-slate-200/80 dark:border-slate-800 overflow-hidden flex flex-col h-full">
      {/* Toolbar */}
      <div className="px-4 sm:px-5 py-3.5 border-b border-slate-200/80 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2 bg-[#F7F8FC]/80 dark:bg-[#0F172E] no-print">
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-[#101B3D] dark:text-white">
            Document Preview
          </span>
          {customContent !== null && (
            <button
              type="button"
              onClick={() => setCustomContent(null)}
              className="inline-flex items-center gap-1 text-xs text-[#7655D9] dark:text-[#A892F8] hover:underline"
              title="Revert manual edits back to generated template"
            >
              <RotateCcw className="w-3 h-3" />
              Revert edits
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setIsEditing((prev) => !prev)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap ${
              isEditing
                ? 'bg-[#7655D9] text-white border-[#7655D9]'
                : 'bg-white dark:bg-[#131C35] text-[#172033] dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:border-[#3157D5]'
            }`}
          >
            {isEditing ? <Eye className="w-3.5 h-3.5" /> : <Edit3 className="w-3.5 h-3.5" />}
            {isEditing ? 'Preview' : 'Edit Text'}
          </button>

          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-white dark:bg-[#131C35] text-[#172033] dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:border-[#3157D5] transition-colors whitespace-nowrap"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-[#16B8A6]" /> : <Copy className="w-3.5 h-3.5" />}
            {copied ? 'Copied' : 'Copy'}
          </button>

          <button
            type="button"
            onClick={handleDownloadWord}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-white dark:bg-[#131C35] text-[#172033] dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:border-[#3157D5] transition-colors whitespace-nowrap"
            title="Download editable Word (.doc) file"
          >
            <FileDown className="w-3.5 h-3.5" />
            Word
          </button>

          <button
            type="button"
            onClick={handleDownloadTxt}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-white dark:bg-[#131C35] text-[#172033] dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:border-[#3157D5] transition-colors whitespace-nowrap"
            title="Download plain text (.txt) file"
          >
            <FileText className="w-3.5 h-3.5" />
            TXT
          </button>

          <button
            type="button"
            onClick={handlePrint}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-[#3157D5] hover:bg-[#2748B8] text-white transition-colors whitespace-nowrap"
          >
            <Printer className="w-3.5 h-3.5" />
            Print / Save PDF
          </button>
        </div>
      </div>

      {/* Document Paper Area */}
      <div className="p-4 sm:p-6 bg-[#F7F8FC] dark:bg-[#0C1224]/70 flex-1 overflow-auto">
        {isEditing ? (
          <div className="space-y-2">
            <p className="text-xs text-[#68738A] dark:text-slate-400">
              Edit the letter text directly below. Changes will be used for Copy, Word, TXT, and Print/PDF exports.
            </p>
            <textarea
              value={activeText}
              onChange={(e) => setCustomContent(e.target.value)}
              rows={24}
              className="w-full rounded-xl bg-white dark:bg-[#131C35] border border-slate-300 dark:border-slate-700 p-4 text-sm font-sans text-[#172033] dark:text-slate-100 leading-relaxed focus:border-[#3157D5] focus:outline-none"
              aria-label="Edit generated HR letter text"
            />
          </div>
        ) : (
          <article
            id="printable-document"
            className="bg-white text-[#172033] rounded-xl border border-slate-200 shadow-xs p-6 sm:p-10 max-w-[780px] mx-auto"
          >
            {/* Clean Formal Letterhead */}
            {(companyName || documentTitle) && (
              <div className="pb-5 mb-6 border-b-2 border-[#3157D5] flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                <div>
                  {companyName && (
                    <h2 className="text-lg sm:text-xl font-display font-bold text-[#101B3D] tracking-tight">
                      {companyName}
                    </h2>
                  )}
                  {companyAddress && (
                    <p className="text-xs text-[#68738A] mt-0.5">{companyAddress}</p>
                  )}
                </div>
                <div className="sm:text-right">
                  <p className="text-xs font-semibold text-[#3157D5] tracking-wide">
                    {documentTitle}
                  </p>
                  {referenceNumber && (
                    <p className="text-[11px] font-mono text-[#68738A] mt-0.5">
                      Ref: {referenceNumber}
                    </p>
                  )}
                </div>
              </div>
            )}

            {/* Letter Body */}
            <div className="text-[14px] sm:text-[14.5px] leading-[1.7] text-[#172033] whitespace-pre-wrap font-sans">
              {activeText}
            </div>
          </article>
        )}
      </div>
    </div>
  );
}
