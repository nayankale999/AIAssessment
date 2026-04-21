import { AssessmentForm } from "@/components/AssessmentForm";

export default function AssessmentPage() {
  return (
    <div className="min-h-screen flex flex-col items-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-4xl space-y-8">
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold tracking-tight">
            AI Readiness Assessment
          </h2>
          <p className="mt-2 text-center text-sm text-slate-500 dark:text-slate-400">
            Please answer to the best of your knowledge. Supporting evidence can be attached.
          </p>
        </div>
        <AssessmentForm />
      </div>
    </div>
  );
}
