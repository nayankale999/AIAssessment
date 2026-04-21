"use client";

import { useState } from "react";
import { Upload, Link as LinkIcon, CheckCircle2 } from "lucide-react";

export function EvidenceUpload({ questionId }: { questionId: string }) {
  const [evidenceUrl, setEvidenceUrl] = useState("");
  const [status, setStatus] = useState<"idle" | "uploading" | "done">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!evidenceUrl) return;
    setStatus("uploading");
    
    // Simulate passing the URL to the Evidence Agent via our Supervisor API
    setTimeout(() => {
      setStatus("done");
    }, 1500);
  };

  return (
    <div className="mt-4 p-4 rounded-xl border border-dashed border-slate-300 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-900/50">
      <h4 className="text-sm font-medium mb-3">Attach Supporting Evidence</h4>
      
      {status === "done" ? (
        <div className="flex items-center gap-2 text-sm text-green-600 dark:text-green-400">
          <CheckCircle2 size={16} />
          <span>Evidence successfully parsed by the Evidence Agent.</span>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="flex gap-2">
          <div className="relative flex-1">
            <LinkIcon size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input 
              type="url" 
              placeholder="Paste policy URL, SharePoint link, or document URI..." 
              value={evidenceUrl}
              onChange={(e) => setEvidenceUrl(e.target.value)}
              className="w-full pl-9 pr-4 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 focus:ring-2 focus:ring-brand-500 outline-none"
            />
          </div>
          <button 
            type="submit"
            disabled={!evidenceUrl || status === "uploading"}
            className="px-4 py-2 bg-brand-100 text-brand-700 dark:bg-brand-900/30 dark:text-brand-300 hover:bg-brand-200 dark:hover:bg-brand-900/50 rounded-lg text-sm font-medium transition disabled:opacity-50 flex items-center gap-2"
          >
            {status === "uploading" ? "Analyzing..." : "Link"} 
            {status !== "uploading" && <Upload size={14} />}
          </button>
        </form>
      )}
    </div>
  );
}
