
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
            <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Categories</p>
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
        <div className="p-4 border-t border-slate-200">
          <div className="flex items-center gap-3 p-2 rounded-xl bg-slate-50 border border-slate-100">
            <img 
              alt="User Avatar" 
              className="size-10 rounded-full object-cover" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDIn_GHucWaPniFLzKadoDTuaxRqvsFPaOkYT97NFPelcYWW73DofGtUF_zkZqAyFTK_KaIz5dlMbPH7IYYxo9oEd4z2sBvBCgwE95DKW1WMtDIMybFd0W85MJ8aZSway1aJgUBCz5MHPDoz5TPPr-TWQ51GlvFMb6IqztJycLMYN-fNsm2BNAJDf-Bi5P-noYFK1VmjSPs2Fe21X0MOcGy3zn2ooU7mcOyD38EHyHXRj0Q0Eb5yKYA6PQuCoIcR1U7Bz-7Zf30c6U"
            />
            <div className="flex-1 overflow-hidden">
              <p className="text-sm font-semibold truncate">Alex Johnson</p>
              <p className="text-xs text-slate-500 truncate">Pro Member</p>
            </div>
            <button className="text-slate-400 hover:text-slate-600">
              <span className="material-symbols-outlined text-xl">settings</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="ml-72 flex-1 p-8">
        {/* Header Section */}
        <header className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="text-3xl font-black tracking-tight text-slate-900">Saved Places</h2>
            <p className="text-slate-500 mt-1">Manage and get directions to your 14 favorite locations.</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative">
              <select className="appearance-none bg-white border border-slate-200 rounded-lg px-4 py-2.5 pr-10 text-sm font-medium focus:ring-2 focus:ring-[#137fec] focus:border-[#137fec] outline-none min-w-[160px]">
                <option>Recently Added</option>
                <option>Alphabetical (A-Z)</option>
                <option>Frequently Visited </option>
              </select>
              <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">expand_more</span>
            </div>
            <button className="bg-[#137fec] hover:bg-[#137fec]/90 text-white rounded-lg px-5 py-2.5 text-sm font-bold flex items-center gap-2 transition-all shadow-lg shadow-[#137fec]/20">
              <span className="material-symbols-outlined text-lg">add_location</span>
              Add New Place
            </button>
          </div>
        </header>

        {/* Filters Bar */}
        <div className="flex flex-wrap items-center gap-2 mb-8 border-b border-slate-200 pb-6">
          <button className="px-5 py-2 rounded-full text-sm font-bold bg-[#137fec] text-white">All</button>
          <button className="px-5 py-2 rounded-full text-sm font-semibold bg-white border border-slate-200 hover:border-[#137fec]/50 text-slate-600">Food</button>
          <button className="px-5 py-2 rounded-full text-sm font-semibold bg-white border border-slate-200 hover:border-[#137fec]/50 text-slate-600">Health</button>
          <button className="px-5 py-2 rounded-full text-sm font-semibold bg-white border border-slate-200 hover:border-[#137fec]/50 text-slate-600">Shopping</button>
          <button className="px-5 py-2 rounded-full text-sm font-semibold bg-white border border-slate-200 hover:border-[#137fec]/50 text-slate-600">Services</button>
          <button className="px-5 py-2 rounded-full text-sm font-semibold bg-white border border-slate-200 hover:border-[#137fec]/50 text-slate-600">Travel</button>
        </div>

        {/* Places Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-6">
          {/* Card 1 */}
          <div className="group bg-white rounded-xl border border-slate-200 overflow-hidden hover:shadow-xl hover:shadow-slate-200/50 transition-all flex flex-col h-full">
            <div className="relative aspect-video overflow-hidden">
              <div className="absolute top-3 right-3 z-10">
                <button className="size-9 rounded-full bg-white/90 backdrop-blur text-[#137fec] flex items-center justify-center hover:bg-white transition-colors shadow-sm">
                  <span className="material-symbols-outlined filled-icon">favorite</span>
                </button>
              </div>
              <div className="absolute top-3 left-3 z-10">
                <span className="bg-emerald-500 text-white text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wider">Open Now</span>
              </div>
              <img 
                alt="Pharmacy Exterior" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCBWhJmjMUBzql-tszQk5DGIYNwFnicaxgVs99gT4L4q3uQJT6zi4mZukBj9p9JqO8qvuZOY-5d5qk9PD4D-aeCGVoczNQlOhm-C6fotVeRUpqleUZYK5V7l-oQHsB1I4jNsebhOCba5AdKszaaqJ4oZcAmYiM7hlflrAHS_cSJRCAdoDNWl02vlGCo9WkC8kbijvxBMsYsUq_SW1Xkbd8GEoNY5PGVna2btH3YMiJqkE2r0vbQopUBIUf_U1CehX_eiYcS180Wey8"
              />
            </div>
            <div className="p-5 flex-1 flex flex-col">
              <div className="flex justify-between items-start mb-1">
                <h3 className="font-bold text-lg text-slate-900 truncate">City General Pharmacy</h3>
                <div className="flex items-center text-amber-500 font-bold text-sm">
                  <span className="material-symbols-outlined text-sm filled-icon">star</span>
                  <span className="ml-1">4.8</span>
                </div>
              </div>
              <p className="text-sm text-slate-500 mb-4">Pharmacy • Medical Services</p>
              <div className="flex items-center gap-2 text-xs text-slate-400 mb-6">
                <span className="material-symbols-outlined text-sm">schedule</span>
                <span>Saved 2 days ago</span>
              </div>
              <div className="mt-auto">
                <button className="w-full bg-slate-100 hover:bg-[#137fec] hover:text-white text-slate-700 font-bold py-3 rounded-lg flex items-center justify-center gap-2 transition-all">
                  <span className="material-symbols-outlined text-lg">directions</span>
                  Get Directions
                </button>
              </div>
            </div>
          </div>

          {/* Card 2 */}
          <div className="group bg-white rounded-xl border border-slate-200 overflow-hidden hover:shadow-xl hover:shadow-slate-200/50 transition-all flex flex-col h-full">
            <div className="relative aspect-video overflow-hidden">
              <div className="absolute top-3 right-3 z-10">
                <button className="size-9 rounded-full bg-white/90 backdrop-blur text-[#137fec] flex items-center justify-center hover:bg-white transition-colors shadow-sm">
                  <span className="material-symbols-outlined filled-icon">favorite</span>
                </button>
              </div>
              <img 
                alt="Bistro Interior" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBVHQpBKnE-r_5zai-7baMaR2IcZKIaj1n2i_Ajgf6EheIdWNbPrKKEMlx82-zqnN38Kq7PwIIsMKN3KRdKCFrVtM34CTa2_gvpq_D2j58fpBqchDdOCo88yjIeiwKazrLNemL-NfCqfjjhkCz0oicGIIPcMKCgBGXF21i_kj6mGjhtexQlWUHIgARl2cBQkyXnKfrXGF1vqvI1ad8D7WC29FoPqHVt6NiUMvyvvOjGgwK489N5FWCcPy4-ebnA6iO21U6Ya_juLzo"
              />
            </div>
            <div className="p-5 flex-1 flex flex-col">
              <div className="flex justify-between items-start mb-1">
                <h3 className="font-bold text-lg text-slate-900 truncate">The Green Bistro</h3>
                <div className="flex items-center text-amber-500 font-bold text-sm">
                  <span className="material-symbols-outlined text-sm filled-icon">star</span>
                  <span className="ml-1">4.5</span>
                </div>
              </div>
              <p className="text-sm text-slate-500 mb-4">Restaurant • Healthy Food</p>
              <div className="flex items-center gap-2 text-xs text-slate-400 mb-6">
                <span className="material-symbols-outlined text-sm">schedule</span>
                <span>Saved 5 days ago</span>
              </div>
              <div className="mt-auto">
                <button className="w-full bg-slate-100 hover:bg-[#137fec] hover:text-white text-slate-700 font-bold py-3 rounded-lg flex items-center justify-center gap-2 transition-all">
                  <span className="material-symbols-outlined text-lg">directions</span>
                  Get Directions
                </button>
              </div>
            </div>
          </div>

          {/* Card 3 */}
          <div className="group bg-white rounded-xl border border-slate-200 overflow-hidden hover:shadow-xl hover:shadow-slate-200/50 transition-all flex flex-col h-full">
            <div className="relative aspect-video overflow-hidden">
              <div className="absolute top-3 right-3 z-10">
                <button className="size-9 rounded-full bg-white/90 backdrop-blur text-[#137fec] flex items-center justify-center hover:bg-white transition-colors shadow-sm">
                  <span className="material-symbols-outlined filled-icon">favorite</span>
                </button>
              </div>
              <img 
                alt="Clinic Reception" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBPFQVbHSYkUXAKDISr8Jom5OCGl8iaSKIWVintm9gtNlWnazcOLepzFT33yBARL3EuhTOtg_9-R0LaxSbwPNr-WAJlBLlscKYSHCAmQL7cK1GyticYL0Q398pmMzuupmShv-IEbqxVR8IR2DXNR943ZokKK9U0aEfNeLiFVN2hFbuMG4P-uKQ9HL7JzT28hoa0e6UC-TmyvEftf8luPKLuIXNlGKenGwfcJCr3Fh7Fwyg9i7L5wIh3U0eOyN-YOa0Gxhj1Nkh6ypE"
              />
            </div>
            <div className="p-5 flex-1 flex flex-col">
              <div className="flex justify-between items-start mb-1">
                <h3 className="font-bold text-lg text-slate-900 truncate">HealthFirst Clinic</h3>
                <div className="flex items-center text-amber-500 font-bold text-sm">
                  <span className="material-symbols-outlined text-sm filled-icon">star</span>
                  <span className="ml-1">4.9</span>
                </div>
              </div>
              <p className="text-sm text-slate-500 mb-4">Medical • Specialized Care</p>
              <div className="flex items-center gap-2 text-xs text-slate-400 mb-6">
                <span className="material-symbols-outlined text-sm">schedule</span>
                <span>Saved 1 week ago</span>
              </div>
              <div className="mt-auto">
                <button className="w-full bg-slate-100 hover:bg-[#137fec] hover:text-white text-slate-700 font-bold py-3 rounded-lg flex items-center justify-center gap-2 transition-all">
                  <span className="material-symbols-outlined text-lg">directions</span>
                  Get Directions
                </button>
              </div>
            </div>
          </div>

          {/* Card 4 */}
          <div className="group bg-white rounded-xl border border-slate-200 overflow-hidden hover:shadow-xl hover:shadow-slate-200/50 transition-all flex flex-col h-full">
            <div className="relative aspect-video overflow-hidden">
              <div className="absolute top-3 right-3 z-10">
                <button className="size-9 rounded-full bg-white/90 backdrop-blur text-[#137fec] flex items-center justify-center hover:bg-white transition-colors shadow-sm">
                  <span className="material-symbols-outlined filled-icon">favorite</span>
                </button>
              </div>
              <img 
                alt="Marketplace" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAPqr3AYwwKUBoz_GQEpCnsleZJALcoTChCpbNwt8VlrJyjEb9_RTlZnP-cg5EVznKxLTRDu05X9DN4AjS0BsCXx5oLyVPto2WYCwcTiRaWpRSiH3uICdsIXEj8ZHE7Jsye-nKzNcHCHK7oi6BODRoTTsikM17BxtKf-sYZBMMis9NgQdZ8EXGxWH00Qpo5zndzn9Rc16Kom9m90KPojoQnpXBwAQIbnYyZporMxiyKPC6Z8FAGYENWNaqUopvJph8Y33XvuyG0IKo"
              />
            </div>
            <div className="p-5 flex-1 flex flex-col">
              <div className="flex justify-between items-start mb-1">
                <h3 className="font-bold text-lg text-slate-900 truncate">Downtown Market</h3>
                <div className="flex items-center text-amber-500 font-bold text-sm">
                  <span className="material-symbols-outlined text-sm filled-icon">star</span>
                  <span className="ml-1">4.2</span>
                </div>
              </div>
              <p className="text-sm text-slate-500 mb-4">Grocery • Fresh Produce</p>
              <div className="flex items-center gap-2 text-xs text-slate-400 mb-6">
                <span className="material-symbols-outlined text-sm">schedule</span>
                <span>Saved 2 weeks ago</span>
              </div>
              <div className="mt-auto">
                <button className="w-full bg-slate-100 hover:bg-[#137fec] hover:text-white text-slate-700 font-bold py-3 rounded-lg flex items-center justify-center gap-2 transition-all">
                  <span className="material-symbols-outlined text-lg">directions</span>
                  Get Directions
                </button>
              </div>
            </div>
          </div>

          {/* Card 5 */}
          <div className="group bg-white rounded-xl border border-slate-200 overflow-hidden hover:shadow-xl hover:shadow-slate-200/50 transition-all flex flex-col h-full">
            <div className="relative aspect-video overflow-hidden">
              <div className="absolute top-3 right-3 z-10">
                <button className="size-9 rounded-full bg-white/90 backdrop-blur text-[#137fec] flex items-center justify-center hover:bg-white transition-colors shadow-sm">
                  <span className="material-symbols-outlined filled-icon">favorite</span>
                </button>
              </div>
              <img 
                alt="Pet Grooming" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAQbntt3R-g64mwKClY5JzxZkMiNN7JZOSZu1pX-PI4aJiwdd45VzJpeOAN7ksvsMbSPFHWrZl829YLuwyz-Gp7SAymBDIuGq3LpiHZU8Njq6qDL2UcfszXrPLi3d2OeJNescYmOLiItb7xBokHQYqmo2KVFl4y9ux3F5taj46R3RWK4lnmNqUjBqfD4KHvn6C8Dthgo4uo6bURElNj02D3RCtWkfCTGme93hwFFGz9sCf8JeoPwFcLWrDCQFDmutlZQK8038FiD7s"
              />
            </div>
            <div className="p-5 flex-1 flex flex-col">
              <div className="flex justify-between items-start mb-1">
                <h3 className="font-bold text-lg text-slate-900 truncate">Pet Care Center</h3>
                <div className="flex items-center text-amber-500 font-bold text-sm">
                  <span className="material-symbols-outlined text-sm filled-icon">star</span>
                  <span className="ml-1">4.7</span>
                </div>
              </div>
              <p className="text-sm text-slate-500 mb-4">Pet Services • Grooming</p>
              <div className="flex items-center gap-2 text-xs text-slate-400 mb-6">
                <span className="material-symbols-outlined text-sm">schedule</span>
                <span>Saved 1 month ago</span>
              </div>
              <div className="mt-auto">
                <button className="w-full bg-slate-100 hover:bg-[#137fec] hover:text-white text-slate-700 font-bold py-3 rounded-lg flex items-center justify-center gap-2 transition-all">
                  <span className="material-symbols-outlined text-lg">directions</span>
                  Get Directions
                </button>
              </div>
            </div>
          </div>

          {/* Card 6 */}
          <div className="group bg-white rounded-xl border border-slate-200 overflow-hidden hover:shadow-xl hover:shadow-slate-200/50 transition-all flex flex-col h-full">
            <div className="relative aspect-video overflow-hidden">
              <div className="absolute top-3 right-3 z-10">
                <button className="size-9 rounded-full bg-white/90 backdrop-blur text-[#137fec] flex items-center justify-center hover:bg-white transition-colors shadow-sm">
                  <span className="material-symbols-outlined filled-icon">favorite</span>
                </button>
              </div>
              <img 
                alt="Auto Shop" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDaJ6Nzkgy5HedWnadC8aRRf_CGUa4lc83bMCTQo9nvZavUZcXnY95Skq1vs3qb2l681R-jkRxTVvQtKTukgfJ9k8TbBJSvRTLsp-eCrlR69d8ule4KyJiI_96oCN5Oeo3JMR55Gr69fA0NLdWZ6aEE27pBQar_NRHuMReeuhpV24hG8OejzYCAcvqOVz9uQZtNOwtaBa9o3peee_Eo9g6Iut9Gmq4n34plEKLVGBEWCANKa-MvDK2SvWiOSKex_cYWTtT3ShGdKRY"
              />
            </div>
            <div className="p-5 flex-1 flex flex-col">
              <div className="flex justify-between items-start mb-1">
                <h3 className="font-bold text-lg text-slate-900 truncate">Rapid Auto Repair</h3>
                <div className="flex items-center text-amber-500 font-bold text-sm">
                  <span className="material-symbols-outlined text-sm filled-icon">star</span>
                  <span className="ml-1">4.6</span>
                </div>
              </div>
              <p className="text-sm text-slate-500 mb-4">Automotive • Repair</p>
              <div className="flex items-center gap-2 text-xs text-slate-400 mb-6">
                <span className="material-symbols-outlined text-sm">schedule</span>
                <span>Saved 1 month ago</span>
              </div>
              <div className="mt-auto">
                <button className="w-full bg-slate-100 hover:bg-[#137fec] hover:text-white text-slate-700 font-bold py-3 rounded-lg flex items-center justify-center gap-2 transition-all">
                  <span className="material-symbols-outlined text-lg">directions</span>
                  Get Directions
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Map View Toggle (Fab) */}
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