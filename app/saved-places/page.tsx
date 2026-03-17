import Link from "next/link";
import { places } from "@/data/places";

export default function SavedPlacesPage() {
  return (
    <div className="flex min-h-screen bg-[#f6f7f8] font-display text-slate-900">

      {/* Sidebar Navigation */}
      <aside className="w-72 bg-white border-r border-slate-200 flex flex-col fixed h-full">
        <div className="p-6 flex items-center gap-3">
          <div className="bg-[#137fec] size-10 rounded-lg flex items-center justify-center text-white">
            <span className="material-symbols-outlined">explore</span>
          </div>

          <div>
            <h1 className="text-lg font-bold leading-none">Local Finder</h1>
            <p className="text-xs text-slate-500">Smart Service Discovery</p>
          </div>
        </div>

        <nav className="flex-1 px-4 py-4 space-y-1">
          <a className="flex items-center gap-3 px-3 py-2.5 text-sm font-medium rounded-lg text-slate-600 hover:bg-slate-100 transition-colors" href="#">
            <span className="material-symbols-outlined">person</span>
            My Profile
          </a>

          <a className="flex items-center gap-3 px-3 py-2.5 text-sm font-medium rounded-lg bg-[#137fec]/10 text-[#137fec]" href="#">
            <span className="material-symbols-outlined filled-icon">favorite</span>
            Saved Places
          </a>

          <a className="flex items-center gap-3 px-3 py-2.5 text-sm font-medium rounded-lg text-slate-600 hover:bg-slate-100 transition-colors" href="#">
            <span className="material-symbols-outlined">history</span>
            Recent History
          </a>

          <div className="pt-4 pb-2 px-3">
            <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Categories
            </p>
          </div>

          <a className="flex items-center gap-3 px-3 py-2 text-sm text-slate-600 hover:text-[#137fec]" href="#">
            <span className="size-2 rounded-full bg-orange-400"></span>
            Restaurants
          </a>

          <a className="flex items-center gap-3 px-3 py-2 text-sm text-slate-600 hover:text-[#137fec]" href="#">
            <span className="size-2 rounded-full bg-emerald-400"></span>
            Medical
          </a>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="ml-72 flex-1 p-8">

        {/* Header */}
        <header className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="text-3xl font-black tracking-tight text-slate-900">
              Saved Places
            </h2>
            <p className="text-slate-500 mt-1">
              Manage and get directions to your 14 favorite locations.
            </p>
          </div>
        </header>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-2 mb-8 border-b border-slate-200 pb-6">
          <button className="px-5 py-2 rounded-full text-sm font-bold bg-[#137fec] text-white">
            All
          </button>
          <button className="px-5 py-2 rounded-full text-sm font-semibold bg-white border border-slate-200">
            Food
          </button>
          <button className="px-5 py-2 rounded-full text-sm font-semibold bg-white border border-slate-200">
            Health
          </button>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-6">

          {places.map((place) => (
            <Link key={place.id} href={`/place/${place.id}`}>
              <div className="cursor-pointer hover:scale-[1.02] transition">

                <div className="group bg-white rounded-xl border border-slate-200 overflow-hidden hover:shadow-xl hover:shadow-slate-200/50 transition-all flex flex-col h-full">

                  <div className="relative aspect-video overflow-hidden">

                    <div className="absolute top-3 right-3 z-10">
                      <button className="size-9 rounded-full bg-white/90 backdrop-blur text-[#137fec] flex items-center justify-center shadow-sm">
                        <span className="material-symbols-outlined filled-icon">
                          favorite
                        </span>
                      </button>
                    </div>

                    <img
                      src={place.image}
                      alt={place.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />

                  </div>

                  <div className="p-5 flex-1 flex flex-col">

                    <div className="flex justify-between items-start mb-1">

                      <h3 className="font-bold text-lg text-slate-900 truncate">
                        {place.name}
                      </h3>

                      <div className="flex items-center text-amber-500 font-bold text-sm">
                        ⭐ {place.rating}
                      </div>

                    </div>

                    <p className="text-sm text-slate-500 mb-4">
                      {place.category}
                    </p>

                    <div className="flex items-center gap-2 text-xs text-slate-400 mb-6">
                      <span className="material-symbols-outlined text-sm">
                        schedule
                      </span>
                      <span>Saved {place.saved}</span>
                    </div>

                    <div className="mt-auto">
                      <button className="w-full bg-slate-100 hover:bg-[#137fec] hover:text-white text-slate-700 font-bold py-3 rounded-lg flex items-center justify-center gap-2 transition-all">
                        <span className="material-symbols-outlined text-lg">
                          directions
                        </span>
                        Get Directions
                      </button>
                    </div>

                  </div>

                </div>

              </div>
            </Link>
          ))}

        </div>

        {/* Map Button */}
        <div className="fixed bottom-8 right-8">
          <button className="flex items-center gap-2 bg-slate-900 text-white px-6 py-4 rounded-full font-bold shadow-2xl hover:scale-105 transition-transform">
            <span className="material-symbols-outlined">map</span>
            View Map
          </button>
        </div>

      </main>
    </div>
  );
}