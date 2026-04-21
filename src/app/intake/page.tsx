import { IntakeForm } from "@/components/IntakeForm";

export default function IntakePage() {
  return (
    <div className="min-h-screen flex flex-col items-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-3xl space-y-8">
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold tracking-tight">
            Assessment Intake
          </h2>
          <p className="mt-2 text-center text-sm text-slate-500 dark:text-slate-400">
            Define the scope of the evaluation before beginning the core questionnaire.
          </p>
        </div>
        <div className="bento-card">
          <IntakeForm />
        </div>
      </div>
    </div>
  );
}
