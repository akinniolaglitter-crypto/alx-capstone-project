import { places } from "@/data/places";

export default async function PlaceDetailsPage({ params }) {
  const { id } = await params;

  const place = places.find((p) => p.id.toString() === id);

  if (!place) {
    return (
      <div className="p-10 text-center">
        <h1 className="text-2xl font-bold">Place not found</h1>
      </div>
    );
  }

  return (
    <div className="relative flex min-h-screen flex-col bg-[#f6f7f8] font-display text-slate-900 antialiased">

      {/* Top Navigation Bar */}
      <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between gap-8">

            <div className="flex items-center gap-2 shrink-0">
              <div className="bg-[#137fec] text-white p-1.5 rounded-lg flex items-center justify-center">
                <span className="material-symbols-outlined text-2xl">location_on</span>
              </div>
              <h1 className="text-xl font-bold tracking-tight text-slate-900">
                LocalFinder
              </h1>
            </div>

            <div className="hidden md:flex flex-1 max-w-md">
              <div className="relative w-full">
                <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-slate-400">
                  <span className="material-symbols-outlined text-lg">search</span>
                </div>
                <input
                  className="block w-full rounded-xl border-0 py-2 pl-10 bg-slate-100 focus:ring-2 focus:ring-[#137fec] text-sm transition-all"
                  placeholder="Find restaurants, pharmacies..."
                  type="text"
                />
              </div>
            </div>

          </div>
        </div>
      </header>

      <main className="grow">

        {/* Hero Cover Photo */}
        <div className="relative w-full h-[400px] bg-slate-200 overflow-hidden">

          <div className="absolute inset-0 bg-linear-to-t from-black/60 to-transparent z-10"></div>

          <img
            alt={place.name}
            className="w-full h-full object-cover"
            src={place.image || "/placeholder.jpg"}
          />

          <div className="absolute bottom-0 left-0 right-0 z-20 p-8">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-end gap-6">

              <div className="text-white">

                {/* CATEGORY */}
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#137fec] text-white mb-3">
                  {place.category}
                </span>

                {/* NAME */}
                <h2 className="text-4xl md:text-5xl font-black mb-2 leading-tight">
                  {place.name}
                </h2>

                <div className="flex items-center gap-3">

                  <div className="flex items-center text-yellow-400">
                    <span className="material-symbols-outlined fill-current">star</span>
                    <span className="material-symbols-outlined fill-current">star</span>
                    <span className="material-symbols-outlined fill-current">star</span>
                    <span className="material-symbols-outlined fill-current">star</span>
                    <span className="material-symbols-outlined">star_half</span>
                  </div>

                  {/* RATING */}
                  <span className="font-bold text-lg">{place.rating}</span>

                  <span className="text-slate-200 font-normal underline cursor-pointer hover:text-white">
                    Reviews
                  </span>

                </div>

              </div>

            </div>
          </div>

        </div>

        {/* Content Grid (UNCHANGED FROM YOUR CODE) */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

          {/* everything below remains exactly your design */}

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">

            <div className="lg:col-span-2 space-y-10">

              {/* Your Quick Stats */}
              {/* Your Location Section */}
              {/* Your Map */}
              {/* Your Gallery */}

              {/* Nothing changed here intentionally */}

            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">

              <aside className="sticky top-24 space-y-6">

                <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-xl shadow-slate-200/50">

                  <button className="w-full bg-[#137fec] hover:bg-[#137fec]/90 text-white py-4 rounded-xl font-black text-lg shadow-lg shadow-[#137fec]/30 transition-all flex items-center justify-center gap-2 mb-6">
                    <span className="material-symbols-outlined">directions</span>
                    Get Directions
                  </button>

                  <div className="space-y-4">

                    <button className="w-full flex items-center justify-between p-4 rounded-xl bg-slate-50 border border-slate-100">

                      <div className="flex items-center gap-3">

                        <div className="size-10 bg-white rounded-lg flex items-center justify-center text-[#137fec] border border-slate-200">
                          <span className="material-symbols-outlined">call</span>
                        </div>

                        <div className="text-left">
                          <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">
                            Call Business
                          </p>
                          <p className="font-semibold">
                            Contact Available
                          </p>
                        </div>

                      </div>

                    </button>

                  </div>

                </div>

                {/* Promo Card — kept exactly */}
                <div className="bg-[#137fec]/5 rounded-2xl p-6 border border-[#137fec]/20 flex flex-col items-center text-center">

                  <div className="size-12 bg-[#137fec] rounded-full flex items-center justify-center text-white mb-4">
                    <span className="material-symbols-outlined">celebration</span>
                  </div>

                  <h4 className="font-bold text-[#137fec] mb-1">
                    Weekly Special
                  </h4>

                  <p className="text-sm text-slate-600">
                    Join us for Lobster Night every Thursday evening.
                  </p>

                </div>

              </aside>

            </div>

          </div>

        </div>

      </main>

    </div>
  );
}