import React, { useState } from 'react';
import { EnquiryForm as EnquiryFormType } from '../types';
import {
  FileText,
  User,
  Building,
  Mail,
  Phone,
  Globe,
  Zap,
  Clock,
  Sun,
  DollarSign,
  Calendar,
  CheckCircle,
  Copy,
  Download,
  Send,
  Edit3,
  Check,
  AlertCircle
} from 'lucide-react';

interface EnquiryFormProps {
  formData: EnquiryFormType;
  onUpdateForm: (updated: Partial<EnquiryFormType>) => void;
  completionPercent: number;
  onSubmitEnquiry: () => void;
}

export const EnquiryForm: React.FC<EnquiryFormProps> = ({
  formData,
  onUpdateForm,
  completionPercent,
  onSubmitEnquiry,
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [copied, setCopied] = useState(false);
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleInputChange = (field: keyof EnquiryFormType, value: string) => {
    onUpdateForm({ [field]: value });
  };

  const handleCopySummary = () => {
    const text = `
=== SUNPOWER RENEWABLES ENQUIRY SUMMARY ===
Customer Name: ${formData.name || 'N/A'}
Company: ${formData.company || 'N/A'}
Email: ${formData.email || 'N/A'}
Phone: ${formData.phone || 'N/A'}
Country: ${formData.country || 'N/A'}
-------------------------------------------
Application: ${formData.application || 'N/A'}
Appliances: ${formData.appliances || 'N/A'}
Backup Hours: ${formData.backupHours || 'N/A'}
Solar Available: ${formData.solarAvailable || 'N/A'}
Budget: ${formData.budget || 'N/A'}
Purchase Timeline: ${formData.purchaseTimeline || 'N/A'}
-------------------------------------------
Recommended Product: ${formData.recommendedProduct || 'Pending Discovery'}
Alternative Product: ${formData.alternativeProduct || 'None'}
Notes: ${formData.notes || 'N/A'}
===========================================
    `.trim();

    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleDownloadJson = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(formData, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `Sunpower_Enquiry_${formData.name || 'Customer'}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const confirmSubmission = () => {
    onSubmitEnquiry();
    setSubmitSuccess(true);
    setTimeout(() => {
      setSubmitSuccess(false);
      setShowSubmitModal(false);
    }, 4000);
  };

  return (
    <div className="flex flex-col h-full bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
      
      {/* Form Top Header */}
      <div className="bg-[#003B8E] text-white px-5 py-3.5 flex items-center justify-between border-b border-[#003B8E]/20">
        <div className="flex items-center space-x-2.5">
          <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center border border-white/20">
            <FileText className="w-4 h-4 text-[#F7941D]" />
          </div>
          <div>
            <h2 className="font-bold text-sm tracking-wide">Customer Enquiry Form</h2>
            <p className="text-[11px] text-white/80">Live AI Auto-Populated Record</p>
          </div>
        </div>

        {/* Progress Badge */}
        <div className="flex items-center space-x-2 bg-white/10 px-3 py-1 rounded-full border border-white/20">
          <span className="text-xs font-semibold">{completionPercent}% Complete</span>
          <div className="w-12 h-2 bg-white/20 rounded-full overflow-hidden">
            <div
              className="h-full bg-[#F7941D] transition-all duration-500"
              style={{ width: `${completionPercent}%` }}
            ></div>
          </div>
        </div>
      </div>

      {/* Main Form Fields Container */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-5 bg-slate-50/30">
        
        {/* Toggle Manual Edit Button & Header */}
        <div className="flex items-center justify-between bg-white p-3 rounded-xl border border-slate-200">
          <p className="text-xs text-slate-600 font-medium flex items-center space-x-1">
            <CheckCircle className="w-3.5 h-3.5 text-emerald-600" />
            <span>AI automatically updates these fields as you chat or speak.</span>
          </p>
          <button
            onClick={() => setIsEditing(!isEditing)}
            className="flex items-center space-x-1 px-2.5 py-1 rounded-lg text-xs font-medium text-[#003B8E] hover:bg-[#003B8E]/10 transition-colors border border-[#003B8E]/30"
          >
            {isEditing ? <Check className="w-3.5 h-3.5" /> : <Edit3 className="w-3.5 h-3.5" />}
            <span>{isEditing ? 'Done Editing' : 'Edit Fields'}</span>
          </button>
        </div>

        {/* Section 1: Customer Contact Info */}
        <div className="bg-white p-4 rounded-xl border border-slate-200/90 shadow-2xs space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#003B8E] flex items-center space-x-1.5 pb-2 border-b border-slate-100">
            <User className="w-3.5 h-3.5 text-[#F7941D]" />
            <span>1. Lead Details</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                Name
              </label>
              {isEditing ? (
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  className="w-full text-xs p-2 bg-slate-50 border border-slate-300 rounded-lg outline-none focus:border-[#003B8E]"
                />
              ) : (
                <div className="text-xs font-medium text-slate-800 p-2 bg-slate-50 rounded-lg border border-slate-200/60 min-h-[32px] flex items-center">
                  {formData.name || <span className="text-slate-400 italic">Not specified</span>}
                </div>
              )}
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                Company
              </label>
              {isEditing ? (
                <input
                  type="text"
                  value={formData.company}
                  onChange={(e) => handleInputChange('company', e.target.value)}
                  className="w-full text-xs p-2 bg-slate-50 border border-slate-300 rounded-lg outline-none focus:border-[#003B8E]"
                />
              ) : (
                <div className="text-xs font-medium text-slate-800 p-2 bg-slate-50 rounded-lg border border-slate-200/60 min-h-[32px] flex items-center">
                  {formData.company || <span className="text-slate-400 italic">Not specified</span>}
                </div>
              )}
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                Email
              </label>
              {isEditing ? (
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  className="w-full text-xs p-2 bg-slate-50 border border-slate-300 rounded-lg outline-none focus:border-[#003B8E]"
                />
              ) : (
                <div className="text-xs font-medium text-slate-800 p-2 bg-slate-50 rounded-lg border border-slate-200/60 min-h-[32px] flex items-center">
                  {formData.email || <span className="text-slate-400 italic">Not specified</span>}
                </div>
              )}
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                Phone
              </label>
              {isEditing ? (
                <input
                  type="text"
                  value={formData.phone}
                  onChange={(e) => handleInputChange('phone', e.target.value)}
                  className="w-full text-xs p-2 bg-slate-50 border border-slate-300 rounded-lg outline-none focus:border-[#003B8E]"
                />
              ) : (
                <div className="text-xs font-medium text-slate-800 p-2 bg-slate-50 rounded-lg border border-slate-200/60 min-h-[32px] flex items-center">
                  {formData.phone || <span className="text-slate-400 italic">Not specified</span>}
                </div>
              )}
            </div>

            <div className="sm:col-span-2">
              <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                Country
              </label>
              {isEditing ? (
                <input
                  type="text"
                  value={formData.country}
                  onChange={(e) => handleInputChange('country', e.target.value)}
                  className="w-full text-xs p-2 bg-slate-50 border border-slate-300 rounded-lg outline-none focus:border-[#003B8E]"
                />
              ) : (
                <div className="text-xs font-medium text-slate-800 p-2 bg-slate-50 rounded-lg border border-slate-200/60 min-h-[32px] flex items-center">
                  {formData.country || <span className="text-slate-400 italic">Not specified</span>}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Section 2: Energy & Technical Requirements */}
        <div className="bg-white p-4 rounded-xl border border-slate-200/90 shadow-2xs space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#003B8E] flex items-center space-x-1.5 pb-2 border-b border-slate-100">
            <Zap className="w-3.5 h-3.5 text-[#F7941D]" />
            <span>2. Technical & Power Needs</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                Application
              </label>
              {isEditing ? (
                <input
                  type="text"
                  value={formData.application}
                  onChange={(e) => handleInputChange('application', e.target.value)}
                  className="w-full text-xs p-2 bg-slate-50 border border-slate-300 rounded-lg outline-none focus:border-[#003B8E]"
                />
              ) : (
                <div className="text-xs font-medium text-slate-800 p-2 bg-slate-50 rounded-lg border border-slate-200/60 min-h-[32px] flex items-center">
                  {formData.application || <span className="text-slate-400 italic">e.g. Home, Office, Mining</span>}
                </div>
              )}
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                Backup Hours Required
              </label>
              {isEditing ? (
                <input
                  type="text"
                  value={formData.backupHours}
                  onChange={(e) => handleInputChange('backupHours', e.target.value)}
                  className="w-full text-xs p-2 bg-slate-50 border border-slate-300 rounded-lg outline-none focus:border-[#003B8E]"
                />
              ) : (
                <div className="text-xs font-medium text-slate-800 p-2 bg-slate-50 rounded-lg border border-slate-200/60 min-h-[32px] flex items-center">
                  {formData.backupHours || <span className="text-slate-400 italic">e.g. 8 Hours</span>}
                </div>
              )}
            </div>

            <div className="sm:col-span-2">
              <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                Appliances & Equipment
              </label>
              {isEditing ? (
                <textarea
                  value={formData.appliances}
                  onChange={(e) => handleInputChange('appliances', e.target.value)}
                  rows={2}
                  className="w-full text-xs p-2 bg-slate-50 border border-slate-300 rounded-lg outline-none focus:border-[#003B8E]"
                />
              ) : (
                <div className="text-xs font-medium text-slate-800 p-2 bg-slate-50 rounded-lg border border-slate-200/60 min-h-[32px] flex items-center">
                  {formData.appliances || <span className="text-slate-400 italic">e.g. Refrigerator, AC, Laptops, Heavy Tools</span>}
                </div>
              )}
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                Solar Availability
              </label>
              {isEditing ? (
                <input
                  type="text"
                  value={formData.solarAvailable}
                  onChange={(e) => handleInputChange('solarAvailable', e.target.value)}
                  className="w-full text-xs p-2 bg-slate-50 border border-slate-300 rounded-lg outline-none focus:border-[#003B8E]"
                />
              ) : (
                <div className="text-xs font-medium text-slate-800 p-2 bg-slate-50 rounded-lg border border-slate-200/60 min-h-[32px] flex items-center">
                  {formData.solarAvailable || <span className="text-slate-400 italic">Yes / No / Planning</span>}
                </div>
              )}
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                Approximate Budget
              </label>
              {isEditing ? (
                <input
                  type="text"
                  value={formData.budget}
                  onChange={(e) => handleInputChange('budget', e.target.value)}
                  className="w-full text-xs p-2 bg-slate-50 border border-slate-300 rounded-lg outline-none focus:border-[#003B8E]"
                />
              ) : (
                <div className="text-xs font-medium text-slate-800 p-2 bg-slate-50 rounded-lg border border-slate-200/60 min-h-[32px] flex items-center">
                  {formData.budget || <span className="text-slate-400 italic">Not specified</span>}
                </div>
              )}
            </div>

            <div className="sm:col-span-2">
              <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                Purchase Timeline
              </label>
              {isEditing ? (
                <input
                  type="text"
                  value={formData.purchaseTimeline}
                  onChange={(e) => handleInputChange('purchaseTimeline', e.target.value)}
                  className="w-full text-xs p-2 bg-slate-50 border border-slate-300 rounded-lg outline-none focus:border-[#003B8E]"
                />
              ) : (
                <div className="text-xs font-medium text-slate-800 p-2 bg-slate-50 rounded-lg border border-slate-200/60 min-h-[32px] flex items-center">
                  {formData.purchaseTimeline || <span className="text-slate-400 italic">e.g. Immediately / 1 Month</span>}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Section 3: Recommended Product & System Summary */}
        <div className="bg-gradient-to-br from-slate-50 to-[#003B8E]/5 p-4 rounded-xl border border-[#003B8E]/20 shadow-2xs space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#003B8E] flex items-center space-x-1.5 pb-2 border-b border-[#003B8E]/10">
            <Sun className="w-3.5 h-3.5 text-[#F7941D]" />
            <span>3. Product Recommendations</span>
          </h3>

          <div className="space-y-2">
            <div>
              <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                Recommended Primary Product
              </label>
              <div className="text-sm font-bold text-[#003B8E] p-2.5 bg-white rounded-lg border border-[#003B8E]/30 flex items-center justify-between">
                <span>{formData.recommendedProduct || 'Awaiting Advisor Recommendation...'}</span>
                {formData.recommendedProduct && (
                  <span className="text-[10px] bg-[#003B8E] text-white font-semibold px-2 py-0.5 rounded-full">
                    Match Found
                  </span>
                )}
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                Alternative Product(s)
              </label>
              <div className="text-xs font-medium text-slate-700 p-2 bg-white rounded-lg border border-slate-200 min-h-[32px] flex items-center">
                {formData.alternativeProduct || 'None'}
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                Additional Notes & Context
              </label>
              <div className="text-xs text-slate-600 p-2 bg-white rounded-lg border border-slate-200 leading-relaxed min-h-[48px]">
                {formData.notes || 'No extra notes.'}
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Form Action Footer Bar */}
      <div className="p-3 sm:p-4 bg-white border-t border-slate-200 flex flex-wrap items-center justify-between gap-2">
        
        <div className="flex items-center space-x-2">
          <button
            onClick={handleCopySummary}
            className="flex items-center space-x-1 px-3 py-2 rounded-xl text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-700 transition-all border border-slate-200"
            title="Copy Form Summary to Clipboard"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5 text-slate-500" />}
            <span>{copied ? 'Copied!' : 'Copy'}</span>
          </button>

          <button
            onClick={handleDownloadJson}
            className="flex items-center space-x-1 px-3 py-2 rounded-xl text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-700 transition-all border border-slate-200"
            title="Export Enquiry JSON File"
          >
            <Download className="w-3.5 h-3.5 text-slate-500" />
            <span className="hidden sm:inline">Export JSON</span>
          </button>
        </div>

        <button
          onClick={() => setShowSubmitModal(true)}
          className="flex-1 sm:flex-none px-4 py-2.5 rounded-xl text-xs font-bold bg-[#003B8E] hover:bg-[#002f73] text-white flex items-center justify-center space-x-1.5 shadow-md transition-all"
        >
          <Send className="w-3.5 h-3.5 text-[#F7941D]" />
          <span>Submit Enquiry to Sales</span>
        </button>
      </div>

      {/* Submit Confirmation Modal */}
      {showSubmitModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-100 space-y-4 animate-in fade-in zoom-in duration-200">
            <div className="flex items-center space-x-3 text-[#003B8E]">
              <div className="w-10 h-10 rounded-full bg-[#003B8E]/10 flex items-center justify-center">
                <Sun className="w-6 h-6 text-[#F7941D]" />
              </div>
              <h3 className="text-lg font-bold">Confirm Sales Enquiry</h3>
            </div>

            {submitSuccess ? (
              <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-xl space-y-2 text-emerald-900">
                <p className="font-bold text-sm flex items-center space-x-1.5">
                  <CheckCircle className="w-5 h-5 text-emerald-600" />
                  <span>Enquiry Recorded Successfully!</span>
                </p>
                <p className="text-xs text-emerald-800 leading-relaxed">
                  "Thank you for choosing Sunpower Renewables. Your enquiry has been recorded successfully. Our sales team will contact you shortly."
                </p>
              </div>
            ) : (
              <>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Are you ready to submit this energy requirement enquiry to the Sunpower Renewables engineering & sales team?
                </p>

                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-xs space-y-1">
                  <div className="flex justify-between">
                    <span className="font-semibold text-slate-500">Contact:</span>
                    <span className="font-bold text-slate-800">{formData.name || 'Not provided'} ({formData.email || 'No email'})</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-semibold text-slate-500">Recommended System:</span>
                    <span className="font-bold text-[#003B8E]">{formData.recommendedProduct || 'Standard Advisor Consultation'}</span>
                  </div>
                </div>

                <div className="flex items-center justify-end space-x-3 pt-2">
                  <button
                    onClick={() => setShowSubmitModal(false)}
                    className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100 border border-slate-200"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={confirmSubmission}
                    className="px-5 py-2 rounded-xl text-xs font-bold bg-[#003B8E] text-white hover:bg-[#002f73] shadow-md flex items-center space-x-1.5"
                  >
                    <span>Confirm & Send</span>
                    <Send className="w-3.5 h-3.5 text-[#F7941D]" />
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
