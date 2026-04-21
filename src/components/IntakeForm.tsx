"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { ArrowRight, ArrowLeft } from "lucide-react";

type Scope = "Organisation" | "Business Unit" | "Department" | "Process" | "Region" | "Market";

export function IntakeForm() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    fullName: "",
    workEmail: "",
    phone: "",
    organization: "",
    primaryScope: "Organisation" as Scope,
    department: "",
    regionTags: "",
    processName: "",
  });

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    if (step === 1) setStep(2);
    else {
      // In MVP, we would submit to the agent/API here.
      // E.g., fetch("/api/intake", { method: "POST", body: JSON.stringify(formData) })
      // For now, redirect to the assessment flow
      router.push("/assessment?scope=" + encodeURIComponent(formData.primaryScope));
    }
  };

  return (
    <div className="relative">
      {/* Progress */}
      <div className="mb-8 flex space-x-2">
        <div className={`h-2 flex-1 rounded-full ${step >= 1 ? "bg-brand-500" : "bg-slate-200 dark:bg-slate-700"}`} />
        <div className={`h-2 flex-1 rounded-full ${step >= 2 ? "bg-brand-500" : "bg-slate-200 dark:bg-slate-700"}`} />
      </div>

      <form onSubmit={handleNext}>
        <div className="min-h-[400px]">
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="space-y-6"
              >
                <h3 className="text-xl font-semibold">Respondent Details</h3>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">Full Name *</label>
                    <input required type="text" value={formData.fullName} onChange={(e) => setFormData({...formData, fullName: e.target.value})} className="w-full rounded-md border border-slate-300 dark:border-slate-700 bg-transparent px-4 py-2 focus:ring-2 focus:ring-brand-500 outline-none" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Work Email *</label>
                    <input required type="email" value={formData.workEmail} onChange={(e) => setFormData({...formData, workEmail: e.target.value})} className="w-full rounded-md border border-slate-300 dark:border-slate-700 bg-transparent px-4 py-2 focus:ring-2 focus:ring-brand-500 outline-none" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Phone Number (Optional)</label>
                    <input type="tel" value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} className="w-full rounded-md border border-slate-300 dark:border-slate-700 bg-transparent px-4 py-2 focus:ring-2 focus:ring-brand-500 outline-none" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Organization *</label>
                    <input required type="text" value={formData.organization} onChange={(e) => setFormData({...formData, organization: e.target.value})} className="w-full rounded-md border border-slate-300 dark:border-slate-700 bg-transparent px-4 py-2 focus:ring-2 focus:ring-brand-500 outline-none" />
                  </div>
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="space-y-6"
              >
                <h3 className="text-xl font-semibold">Assessment Scope</h3>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">Primary Scope *</label>
                    <select required value={formData.primaryScope} onChange={(e) => setFormData({...formData, primaryScope: e.target.value as Scope})} className="w-full rounded-md border border-slate-300 dark:border-slate-700 bg-transparent px-4 py-2 focus:ring-2 focus:ring-brand-500 outline-none dark:[&>option]:bg-slate-900">
                      <option value="Organisation">Organisation-wide</option>
                      <option value="Business Unit">Business Unit</option>
                      <option value="Department">Department</option>
                      <option value="Process">Process / Workflow</option>
                      <option value="Region">Region</option>
                      <option value="Market">Market</option>
                    </select>
                  </div>
                  
                  {formData.primaryScope !== "Organisation" && (
                    <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} className="space-y-4">
                      {["Business Unit", "Department"].includes(formData.primaryScope) && (
                        <div>
                          <label className="block text-sm font-medium mb-1">Department / Function *</label>
                          <input required type="text" value={formData.department} onChange={(e) => setFormData({...formData, department: e.target.value})} className="w-full rounded-md border border-slate-300 dark:border-slate-700 bg-transparent px-4 py-2 outline-none" />
                        </div>
                      )}
                      
                      {formData.primaryScope === "Process" && (
                        <div>
                          <label className="block text-sm font-medium mb-1">Process / Workflow Name *</label>
                          <input required type="text" value={formData.processName} onChange={(e) => setFormData({...formData, processName: e.target.value})} className="w-full rounded-md border border-slate-300 dark:border-slate-700 bg-transparent px-4 py-2 outline-none" />
                        </div>
                      )}
                    </motion.div>
                  )}

                  <div>
                    <label className="block text-sm font-medium mb-1">Region / Country / Market Tags (Optional)</label>
                    <input type="text" placeholder="e.g. NAMER, UK, APAC" value={formData.regionTags} onChange={(e) => setFormData({...formData, regionTags: e.target.value})} className="w-full rounded-md border border-slate-300 dark:border-slate-700 bg-transparent px-4 py-2 focus:ring-2 focus:ring-brand-500 outline-none" />
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="flex justify-between pt-6 border-t border-slate-200 dark:border-slate-800">
          {step > 1 ? (
            <button type="button" onClick={() => setStep(step - 1)} className="px-6 py-2 rounded-md flex items-center gap-2 border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 transition">
              <ArrowLeft size={16} /> Back
            </button>
          ) : <div />}
          
          <button type="submit" className="px-6 py-2 rounded-md bg-brand-600 text-white flex items-center gap-2 hover:bg-brand-500 transition shadow-lg shadow-brand-500/20">
            {step === 2 ? "Start Assessment" : "Continue"} {step === 2 ? null : <ArrowRight size={16} />}
          </button>
        </div>
      </form>
    </div>
  );
}
