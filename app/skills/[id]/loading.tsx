export default function SkillLoading() {
  return (
    <div role="status" className="p-6 max-w-md mx-auto my-4">
      <p className="mb-3 font-medium">Loading skill...</p>
      <div aria-hidden="true" className="card bg-base-200">
        <div className="card-body">
          <div className="skeleton h-6 w-3/4"></div>
          <div className="skeleton h-4 w-full mt-2"></div>
        </div>
      </div>
    </div>
  );
}