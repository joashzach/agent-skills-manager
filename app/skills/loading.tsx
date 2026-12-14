export default function SkillLoading() {
  return (
    <div role="status" className="p-4">
      <p className="mb-4 font-medium">Loading skills...</p>
      <div aria-hidden="true" className="grid md:grid-cols-3 gap-6">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div key={i} className="card bg-base-200">
            <div className="card-body">
              <div className="skeleton h-6 w-3/4"></div>
              <div className="skeleton h-4 w-full mt-2"></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}