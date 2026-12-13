function Field({ tall = false }: { tall?: boolean }) {
  return (
    <div>
      <div className="skeleton h-4 w-28 rounded" />
      <div className={`skeleton mt-2 rounded-xl ${tall ? "h-[4.5rem]" : "h-12"}`} />
    </div>
  );
}

export default function FormSkeleton() {
  return (
    <div
      role="status"
      aria-busy="true"
      className="space-y-5 rounded-panel bg-surface p-6 shadow-xl sm:p-8"
    >
      <span className="sr-only">Loading the enquiry form</span>

      <Field />
      <Field />
      <Field />
      <Field />
      <Field tall />

      <div className="skeleton h-16 rounded-xl" />
      <div className="skeleton h-12 rounded-full" />
      <div className="skeleton mx-auto h-3 w-3/4 rounded" />
    </div>
  );
}