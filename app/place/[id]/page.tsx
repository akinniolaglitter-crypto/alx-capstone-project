import { useRouter } from 'next/router';

export default function PlaceDetailsPage() {
    const router = useRouter();
  const { id } = router.query;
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
              <h1 className="text-xl font-bold tracking-tight text-slate-900">LocalFinder</h1>
            </div>
            <div className="hidden md:flex flex-1 max-w-md">
              <div className="relative w-full">
                <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-slate-400">
                  <span className="material-symbols-outlined text-lg">search</span>
                </div>
                <input className="block w-full rounded-xl border-0 py-2 pl-10 bg-slate-100 focus:ring-2 focus:ring-[#137fec] text-sm transition-all" placeholder="Find restaurants, pharmacies..." type="text" />
              </div>
            </div>
            <nav className="flex items-center gap-6">
              <a className="text-sm font-medium hover:text-[#137fec] transition-colors" href="#">Home</a>
              <a className="text-sm font-medium hover:text-[#137fec] transition-colors text-[#137fec]" href="#">Discover</a>
              <div className="h-8 w-px bg-slate-200 mx-2"></div>
              <button className="flex items-center gap-2 bg-[#137fec] hover:bg-[#137fec]/90 text-white px-5 py-2 rounded-xl text-sm font-bold transition-all shadow-md shadow-[#137fec]/20">
                Sign In
              </button>
            </nav>
          </div>
        </div>
      </header>

      <main className="grow">
        {/* Hero Cover Photo */}
        <div className="relative w-full h-[400px] bg-slate-200 overflow-hidden">
          <div className="absolute inset-0 bg-linear-to-t from-black/60 to-transparent z-10"></div>
          <img 
            alt="Business Hero Image" 
            className="w-full h-full object-cover" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuC1mVL-ie5BQizdrexBxTfZpJg6ZEOXyW9nsQ1rsQVTiwDBJ4fIy0d_4ihm93xopQsd7EEtBbts2RwZ5tfoB_SD5ZyChqjfj1z7LCFEZ_WBGTQ20f84af3WX6j3Lu-tSPKwUAKUENKyPiuuXlf7Kmwacldnc70CMZzB5-_84l0nyihDwDPkJT4a8LySZVzTMAGXj9Ih2rVBaKr73Nb7JoyZK57vMx67W0YTjvweJzxKq4jbW0yM2O0ku6igVPWMnl1luhqk1dyrfPQ"
          />
          <div className="absolute bottom-0 left-0 right-0 z-20 p-8">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-end gap-6">
              <div className="text-white">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#137fec] text-white mb-3">
                  Fine Dining
                </span>
                <h2 className="text-4xl md:text-5xl font-black mb-2 leading-tight">The Golden Spoon</h2>
                <div className="flex items-center gap-3">
                  <div className="flex items-center text-yellow-400">
                    <span className="material-symbols-outlined fill-current">star</span>
                    <span className="material-symbols-outlined fill-current">star</span>
                    <span className="material-symbols-outlined fill-current">star</span>
                    <span className="material-symbols-outlined fill-current">star</span>
                    <span className="material-symbols-outlined">star_half</span>
                  </div>
                  <span className="font-bold text-lg">4.5</span>
                  <span className="text-slate-200 font-normal underline cursor-pointer hover:text-white">120 reviews</span>
                </div>
              </div>
              <div className="flex gap-3">
                <button className="flex items-center gap-2 bg-white/20 backdrop-blur-md hover:bg-white/30 text-white px-4 py-2.5 rounded-xl font-semibold transition-all">
                  <span className="material-symbols-outlined">share</span> Share
                </button>
                <button className="flex items-center gap-2 bg-white/20 backdrop-blur-md hover:bg-white/30 text-white px-4 py-2.5 rounded-xl font-semibold transition-all">
                  <span className="material-symbols-outlined">favorite</span> Save
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Content Grid */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {/* Main Content Area (2/3) */}
            <div className="lg:col-span-2 space-y-10">
              {/* Quick Stats */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm flex flex-col items-center text-center">
                  <span className="material-symbols-outlined text-[#137fec] mb-2">restaurant_menu</span>
                  <span className="text-xs text-slate-500 uppercase font-bold tracking-wider">Cuisine</span>
                  <span className="font-semibold text-sm">Authentic Italian</span>
                </div>
                <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm flex flex-col items-center text-center">
                  <span className="material-symbols-outlined text-[#137fec] mb-2">payments</span>
                  <span className="text-xs text-slate-500 uppercase font-bold tracking-wider">Price</span>
                  <span className="font-semibold text-sm">$$$ • Expensive</span>
                </div>
                <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm flex flex-col items-center text-center">
                  <span className="material-symbols-outlined text-[#137fec] mb-2">event_available</span>
                  <span className="text-xs text-slate-500 uppercase font-bold tracking-wider">Booking</span>
                  <span className="font-semibold text-sm">Recommended</span>
                </div>
                <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm flex flex-col items-center text-center">
                  <span className="material-symbols-outlined text-green-500 mb-2">verified_user</span>
                  <span className="text-xs text-slate-500 uppercase font-bold tracking-wider">Verified</span>
                  <span className="font-semibold text-sm">Official Partner</span>
                </div>
              </div>

              {/* Details Section */}
              <section className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm space-y-8">
                <div>
                  <h3 className="text-xl font-bold mb-4">Location & Hours</h3>
                  <div className="grid md:grid-cols-2 gap-8">
                    {/* Address */}
                    <div className="flex gap-4">
                      <div className="shrink-0 size-10 bg-[#137fec]/10 rounded-full flex items-center justify-center text-[#137fec]">
                        <span className="material-symbols-outlined">map</span>
                      </div>
                      <div>
                        <p className="font-bold text-slate-900 mb-1">Physical Address</p>
                        <p className="text-slate-600 text-sm leading-relaxed mb-3">
                          742 Evergreen Terrace, <br/>Springfield, OR 97403, USA
                        </p>
                        <button className="text-[#137fec] text-sm font-bold flex items-center gap-1 hover:underline">
                          <span className="material-symbols-outlined text-sm">content_copy</span> Copy Address
                        </button>
                      </div>
                    </div>
                    {/* Hours */}
                    <div className="flex gap-4">
                      <div className="shrink-0 size-10 bg-[#137fec]/10 rounded-full flex items-center justify-center text-[#137fec]">
                        <span className="material-symbols-outlined">schedule</span>
                      </div>
                      <div className="grow">
                        <div className="flex justify-between items-center mb-1">
                          <p className="font-bold text-slate-900">Operating Hours</p>
                          <span className="text-green-600 text-xs font-black uppercase bg-green-50 px-2 py-0.5 rounded">Open Now</span>
                        </div>
                        <ul className="text-sm space-y-1 text-slate-600">
                          <li className="flex justify-between font-bold text-slate-900"><span>Monday</span><span>11:00 AM - 10:00 PM</span></li>
                          <li className="flex justify-between"><span>Tuesday</span><span>11:00 AM - 10:00 PM</span></li>
                          <li className="flex justify-between"><span>Wednesday</span><span>11:00 AM - 10:00 PM</span></li>
                          <li className="flex justify-between"><span>Thursday</span><span>11:00 AM - 11:00 PM</span></li>
                          <li className="flex justify-between"><span>Friday</span><span>11:00 AM - 12:00 AM</span></li>
                          <li className="flex justify-between"><span>Saturday</span><span>10:00 AM - 12:00 AM</span></li>
                          <li className="flex justify-between"><span>Sunday</span><span>10:00 AM - 09:00 PM</span></li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Map Container */}
                <div className="w-full h-72 rounded-xl overflow-hidden border border-slate-200 relative">
                  <div className="absolute inset-0 bg-slate-100 flex items-center justify-center">
                    <img 
                      alt="Map View" 
                      className="w-full h-full object-cover" 
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuBQz_a8nYmJlFOzY24G-kMVPu1JUuwC6qdznuAmp3tx1QLzX7nHYAc6fpun6pifjmyVDgpuKoz0hHQd39617ATSjuMoZgdCrVP9RkLl1UQAsiJognZzxKtZ4EWqW0TLV4Bmew5KEzO-FRncHUPZtZu5sI7GNfXtBZ9OQDOWdG95CnapejfLuWo_GGjr9orKxXMGIidCPGGMmabtsAk_6WSjDWDT8etVcbGYY_zqSwGASocoJml3Hx4syW5FBA6LoTLmdwW5rKkXl8M"
                    />
                    <div className="absolute inset-0 bg-[#137fec]/10 pointer-events-none"></div>
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                      <div className="relative">
                        <span className="material-symbols-outlined text-5xl text-red-500 drop-shadow-lg">location_on</span>
                        <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 size-4 bg-black/20 rounded-full blur-sm"></div>
                      </div>
                    </div>
                  </div>
                  <button className="absolute bottom-4 right-4 bg-white shadow-lg text-slate-900 px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 border border-slate-200 hover:bg-slate-50">
                    <span className="material-symbols-outlined text-sm">open_in_new</span> Expand Map
                  </button>
                </div>
              </section>

              {/* Photos Gallery Section */}
              <section>
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-xl font-bold">Photos <span className="text-slate-400 font-normal">(42)</span></h3>
                  <button className="text-[#137fec] font-bold text-sm hover:underline">See all photos</button>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="aspect-square rounded-xl overflow-hidden bg-slate-200 group cursor-pointer">
                    <img 
                      alt="Gallery Image 1" 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuDilHsGqpkoMXcmwXtgF0FqTiJhw4aZuE6Trxt1L7Pw5B-EFlwUCxFB0Nwi0mSC_TuUVzAWfT7lf0JNlTUHnmXrOn-d8Uo7Gbjq7mo8TzWKUXMn6cdOURKxX8J6jCDQrKmoNv7Ull3SCIf9bxWe6wxn-O-ZQnw1zbhQPFU1yKkxSLkrbD866-7u8dA9Qglppl1Q8PbJrUDMcUfZnzaeFw0iJ-vD7yRzkjyfhTDWUZFxYvRKTZg5MFjqLcH67fSEsnjRSqaJsFHorC8"
                    />
                  </div>
                  <div className="aspect-square rounded-xl overflow-hidden bg-slate-200 group cursor-pointer">
                    <img 
                      alt="Gallery Image 2" 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuC11NAaW2dIDAON3l5103AeFxNTmNiLKawq1CbfPbYN_IHBtaCyOhv5nnyuj-WiViCeVNz6KYgMBuDaT_JBvv2DRvo6nAAwouDOiyTQfewuT2mI-UsZ3ecyFgvp4EMa9T1eCk2ibx2rbZnpSLTfDHvgD4UyGnbP6fotuOoGAeYUP5__0z4fwA4o5hE6GfHpCnzwL7RlX4vEtMq7hwLUrfAVO-62lii5cTSOsMZcHEx-ExM0AkxcOs7_au6zEzYxqmU78nn9lAd4pdA"
                    />
                  </div>
                  <div className="aspect-square rounded-xl overflow-hidden bg-slate-200 group cursor-pointer">
                    <img 
                      alt="Gallery Image 3" 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuCzJ4ua7YoBLhb9qRKzcOO128Qs5L-zr4LAXzQ2RUjRMQOLGZUMfok5XVBJm673RMzFeuidXPqysUSBAn2FCr53Sd3272fT9LLbE9WIuhH0gYi2sHY7hg4Yr4NwFhcLyYqx6V1vrBkeTGFxHTqPhu7sIVNFVZ4fxtrS_VrXd6M_fJdYeT78TB4RH_UFF2lq7v4UT1tmZ4KsUPXIfWgE_2Acsjjl-oBHXQi9seumWB-xBL94SklWw_N-XPAC0cHJ1XjHYlKbfRoTBOY"
                    />
                  </div>
                  <div className="relative aspect-square rounded-xl overflow-hidden bg-slate-200 group cursor-pointer">
                    <img 
                      alt="Gallery Image 4" 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuBHLutqMQThQ2dA4FldK-qtIbIyY_GlsDZdm-eXWfWfjhQFH53UFL15e3T-KEVqo7py9bOQPs-SjQe9WTf9NTvdbQWCXJRoeTLgAC7eJEYYRCCuqRU9xya6aCr0kQ4KtK-KZ2tK76S8p9P9ECK76N_W4OPiAbwZ5ZK_vK36n7Dinca1tNgYh4QwIAwSDoOaGfeRg9_vXxzjKKxo5rX21EZdU0sLK9yoWD9fotfLDBEeCESuFOT-m7Q8mVFKlqKn3OCok3q7Zc-_tNg"
                    />
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center text-white font-bold text-lg">
                      +38
                    </div>
                  </div>
                </div>
              </section>
            </div>

            {/* Sticky Sidebar Area (1/3) */}
            <div className="lg:col-span-1">
              <aside className="sticky top-24 space-y-6">
                {/* Action Card */}
                <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-xl shadow-slate-200/50">
                  <button className="w-full bg-[#137fec] hover:bg-[#137fec]/90 text-white py-4 rounded-xl font-black text-lg shadow-lg shadow-[#137fec]/30 transition-all flex items-center justify-center gap-2 mb-6">
                    <span className="material-symbols-outlined">directions</span> Get Directions
                  </button>
                  <div className="space-y-4">
                    <button className="w-full flex items-center justify-between p-4 rounded-xl bg-slate-50 border border-slate-100 hover:border-[#137fec]/50 transition-colors group">
                      <div className="flex items-center gap-3">
                        <div className="size-10 bg-white rounded-lg flex items-center justify-center text-[#137fec] border border-slate-200">
                          <span className="material-symbols-outlined">Call</span>
                        </div>
                        <div className="text-left">
                          <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">Call Business</p>
                          <p className="font-semibold">+1 (555) 123-4567</p>
                        </div>
                      </div>
                      <span className="material-symbols-outlined text-slate-300 group-hover:text-[#137fec] transition-colors">chevron_right</span>
                    </button>
                    <button className="w-full flex items-center justify-between p-4 rounded-xl bg-slate-50 border border-slate-100 hover:border-[#137fec]/50 transition-colors group">
                      <div className="flex items-center gap-3">
                        <div className="size-10 bg-white rounded-lg flex items-center justify-center text-[#137fec] border border-slate-200">
                          <span className="material-symbols-outlined">Globe</span>
                        </div>
                        <div className="text-left">
                          <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">Website</p>
                          <p className="font-semibold">www.goldenspoon.com</p>
                        </div>
                      </div>
                      <span className="material-symbols-outlined text-slate-300 group-hover:text-[#137fec] transition-colors">open_in_new</span>
                    </button>
                  </div>
                  <div className="mt-8 pt-6 border-t border-slate-100">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-slate-500 font-medium">Rating Distribution</span>
                      <span className="text-[#137fec] font-bold">4.5 / 5.0</span>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center gap-3">
                        <span className="text-xs font-bold w-3">5</span>
                        <div className="grow h-2 bg-slate-100 rounded-full overflow-hidden">
                          <div className="h-full bg-[#137fec]" style={{ width: '65%' }}></div>
                        </div>
                        <span className="text-xs text-slate-400 w-8 text-right">65%</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-xs font-bold w-3">4</span>
                        <div className="grow h-2 bg-slate-100 rounded-full overflow-hidden">
                          <div className="h-full bg-[#137fec]" style={{ width: '25%' }}></div>
                        </div>
                        <span className="text-xs text-slate-400 w-8 text-right">25%</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-xs font-bold w-3">3</span>
                        <div className="grow h-2 bg-slate-100 rounded-full overflow-hidden">
                          <div className="h-full bg-[#137fec]" style={{ width: '7%' }}></div>
                        </div>
                        <span className="text-xs text-slate-400 w-8 text-right">7%</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-xs font-bold w-3">2</span>
                        <div className="grow h-2 bg-slate-100 rounded-full overflow-hidden">
                          <div className="h-full bg-[#137fec]" style={{ width: '2%' }}></div>
                        </div>
                        <span className="text-xs text-slate-400 w-8 text-right">2%</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-xs font-bold w-3">1</span>
                        <div className="grow h-2 bg-slate-100 rounded-full overflow-hidden">
                          <div className="h-full bg-[#137fec]" style={{ width: '1%' }}></div>
                        </div>
                        <span className="text-xs text-slate-400 w-8 text-right">1%</span>
                      </div>
                    </div>
                    <button className="w-full mt-6 py-3 border-2 border-slate-200 rounded-xl font-bold text-slate-600 hover:bg-slate-50 transition-colors">
                      Write a Review
                    </button>
                  </div>
                </div>

                {/* Ad/Promo Card */}
                <div className="bg-[#137fec]/5 rounded-2xl p-6 border border-[#137fec]/20 flex flex-col items-center text-center">
                  <div className="size-12 bg-[#137fec] rounded-full flex items-center justify-center text-white mb-4">
                    <span className="material-symbols-outlined">celebration</span>
                  </div>
                  <h4 className="font-bold text-[#137fec] mb-1">Weekly Special</h4>
                  <p className="text-sm text-slate-600">Join us for Lobster Night every Thursday evening. Reservations are now opened and also strictly required.</p>
                </div>
              </aside>
            </div>
          </div>
        </div>
      </main>

      {/* Simple Footer */}
      <footer className="bg-white border-t border-slate-200 py-10 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex justify-center items-center gap-2 mb-4">
            <div className="bg-[#137fec]/20 text-[#137fec] p-1 rounded flex items-center justify-center">
              <span className="material-symbols-outlined text-xl">location_on</span>
            </div>
            <span className="text-lg font-bold text-slate-900">LocalFinder</span>
          </div>
          <p className="text-slate-500 text-sm">© 2024 LocalFinder Inc. Helping you discover the best nearby services.</p>
          <div className="flex justify-center gap-6 mt-6">
            <a className="text-slate-400 hover:text-[#137fec] transition-colors text-sm" href="#">Privacy Policy</a>
            <a className="text-slate-400 hover:text-[#137fec] transition-colors text-sm" href="#">Terms of Service</a>
            <a className="text-slate-400 hover:text-[#137fec] transition-colors text-sm" href="#">Cookie Settings</a>
          </div>
        </div>
      </footer>
    </div>
  );
}