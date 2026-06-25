export default function LoadingSkeleton() {
  return (
    <div
      className="
      fixed inset-0
      z-50
      flex
      bg-gray-900
      overflow-hidden
      animate-pulse
      "
    >
      {/* Sidebar skeleton */}
      <div
        className="
        hidden md:flex
        w-72
        h-screen
        bg-gray-800
        flex-col
        p-5
        gap-4
      "
      >
        <div className="h-12 bg-gray-700 rounded-xl"></div>

        {Array(10)
          .fill(null)
          .map((_, i) => (
            <div key={i} className="h-10 bg-gray-700 rounded-xl" />
          ))}
      </div>

      {/* Main skeleton */}
      <div className="flex-1 p-6 overflow-hidden">
        {/* Top bar */}
        <div className="h-14 bg-gray-700 rounded-xl mb-6"></div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {Array(4)
            .fill(null)
            .map((_, i) => (
              <div key={i} className="h-28 bg-gray-700 rounded-2xl" />
            ))}
        </div>

        {/* Table */}
        <div className="mt-8 bg-gray-800 p-6 rounded-2xl">
          <div className="h-6 w-40 bg-gray-700 rounded mb-4"></div>

          {Array(6)
            .fill(null)
            .map((_, i) => (
              <div key={i} className="h-10 bg-gray-700 rounded mb-3" />
            ))}
        </div>
      </div>
    </div>
  );
}
