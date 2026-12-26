const Bar = ({ className }) => <div className={`rounded bg-gray-200 ${className}`} />;

// Shown while a project from the dashboard is being fetched.
export default function ProjectSkeleton() {
  return (
    <div role="status" className="wrap animate-pulse py-10 motion-reduce:animate-none">
      <span className="sr-only">Loading project…</span>
      <Bar className="h-4 w-28" />
      <Bar className="mt-6 h-9 w-2/3" />
      <Bar className="mt-4 h-5 w-full max-w-xl" />
      <Bar className="mt-8 aspect-[16/10] w-full" />
      <Bar className="mt-8 h-4 w-full" />
      <Bar className="mt-3 h-4 w-5/6" />
    </div>
  );
}
