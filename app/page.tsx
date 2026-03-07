
export default function Home() {
  return (
    <>

      <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden font-display bg-[#f6f7f8] text-[#111418]">
        {/* Navigation Bar */}
        <header className="sticky top-0 z-50 w-full border-b border-solid border-[#e5e7eb] bg-white/80 backdrop-blur-md px-4 md:px-10 lg:px-40 py-4">
          <div className="mx-auto flex max-w-[1200px] items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#137fec] text-white">
                <span className="material-symbols-outlined">explore</span>
              </div>
              <h2 className="text-xl font-bold tracking-tight text-[#111418]">LocalFinder</h2>
            </div>
            <nav className="hidden md:flex items-center gap-10">
              <a className="text-sm font-semibold text-[#111418] hover:text-[#137fec] transition-colors" href="#">Home</a>
              <a className="text-sm font-semibold text-[#111418] hover:text-[#137fec] transition-colors" href="#">Categories</a>
              <a className="text-sm font-semibold text-[#111418] hover:text-[#137fec] transition-colors" href="#">About</a>
            </nav>
            <div className="flex items-center gap-4">
              <button className="hidden sm:block text-sm font-bold text-[#137fec] px-4 py-2">Log In</button>
              <button className="flex min-w-[100px] cursor-pointer items-center justify-center rounded-lg bg-[#137fec] h-10 px-5 text-white text-sm font-bold hover:bg-[#137fec]/90 transition-all shadow-md">
                Sign Up
              </button>
            </div>
          </div>
        </header>

        <main className="flex-1">
          {/* Hero Section */}
          <section className="relative py-16 md:py-24 px-4 md:px-10 lg:px-40">
            <div className="mx-auto max-w-[1200px]">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div className="flex flex-col gap-8 order-2 lg:order-1">
                  <div className="flex flex-col gap-4">
                    <span className="text-[#137fec] font-bold uppercase tracking-widest text-xs">Fast & Reliable discovery</span>
                    <h1 className="text-4xl md:text-6xl font-black leading-tight tracking-tight text-[#111418]">
                      Find essential services near you, <span className="text-[#137fec] italic">instantly.</span>
                    </h1>
                    <p className="text-lg text-[#617589] max-w-lg">
                      Discover local restaurants, pharmacies, hospitals, and more with our smart real-time service locator.
                    </p>
                  </div>
                  <div className="flex flex-col gap-4 bg-white p-2 rounded-xl shadow-xl border border-gray-100">
                    <div className="flex flex-col md:flex-row gap-2">
                      <div className="relative flex-1">
                        <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">search</span>
                        <input className="w-full pl-12 pr-4 py-4 rounded-lg bg-[#f0f2f4] border-none focus:ring-2 focus:ring-[#137fec] text-[#111418]" placeholder="Service (e.g. Pharmacy)" type="text" />
                      </div>
                      <div className="relative flex-1">
                        <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">location_on</span>
                        <input className="w-full pl-12 pr-4 py-4 rounded-lg bg-[#f0f2f4] border-none focus:ring-2 focus:ring-[#137fec] text-[#111418]" placeholder="Location or Zip" type="text" />
                      </div>
                      <button className="bg-[#137fec] text-white font-bold py-4 px-8 rounded-lg hover:bg-[#137fec]/90 transition-all flex items-center justify-center gap-2">
                        <span className="material-symbols-outlined">search</span>
                        Find
                      </button>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-4">
                    <button className="flex items-center gap-2 px-4 py-2 bg-[#137fec]/10 text-[#137fec] rounded-full font-bold text-sm hover:bg-[#137fec]/20 transition-all">
                      <span className="material-symbols-outlined text-sm">my_location</span>
                      Use My Location
                    </button>
                    <div className="flex -space-x-3 overflow-hidden">
                      <div className="inline-block h-8 w-8 rounded-full ring-2 ring-white bg-gray-200" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCYP8iB1DVvWh2uxRUpFmSwP8oDouBX3uxu4unz0YD-hPSWOHe5TCz-mxd3BvbMXUK9wlFaRpONJt2wzMNNE90VoKMcbVf40ylZWPds5h5dzTJHqUX-CBfb8R2Yt_xGUeKvAtUBVD6w01U9Bwd_CDG8kCJ0W_Rn48UdbGmWyWYJpJYq3JMb1MJC5Q5Iy5LSszSB1vuxio5hQOUYcR0JXY-8taNNui33RTdhIY2p7r_wa4jrl52QHnhhpy78My2a2c2KY4SFqXHLU_I')" }}></div>
                      <div className="inline-block h-8 w-8 rounded-full ring-2 ring-white bg-gray-300" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuA1hABY4SN66PPblbyCKhHZ8mQchEwq8bPgb3ryDj8-GWHT0x6GaQGp68Vn0hZHss0-flx1UVSH7Fja_JbYkOBqOyROV2sVRM5UKwrD7JCKujbUSb3qHcacC2TQevgi4xSYUZ5TIYj2OYogwVkuw032YJi25vgeSrHzsjOiLeZVA7TXFHE5SYmYLQ4XnSy8hCy_2DONy3C0RAQtoWg7v8vV1vff4vyNWYaksdeIDPwCQ3wW7SY4KBQkoBoEecj_jEtSx_5Mp7WmeOw')" }}></div>
                      <div className="inline-block h-8 w-8 rounded-full ring-2 ring-white bg-gray-400" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBUJPQTM5_Dk_SlWapCz2I8v21J-Vf_u3sY2IuS5gFaWq2y2qH1Ztt55btb0IYxXCgGH6kvchn_r4az044C6L2Tki88pm6JhPgdadXb8fH93tpvsYSkWOBxCBMz1KM82CU-Jy3VAs83e0zszqV7oHBZIkeshBQEdHliCPcARQDE6ObSUGEMfU_oMVcuGKKY5s0uX4ropmG7sDQnxdxnh2Ly2q5AZaZShF_YFeuWJC5kBYIcyIafUGSxkE2MKSnj916CXrn-golbwjA')" }}></div>
                    </div>
                    <span className="text-sm text-gray-500 font-medium">+10k users searching now</span>
                  </div>
                </div>
                <div className="relative order-1 lg:order-2">
                  <div className="aspect-square w-full rounded-2xl overflow-hidden shadow-2xl bg-gray-200 border-4 border-white" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDnyEDM-hzRSD4Dkf72mPLomuzxb-NpyDYRD-LbhDijqQEJX0PagwsqRzkzhH_V6A4PkorlxLvYVoCBSmr6Y9rJ_MyAJ9m1-Dz5oKqHLWCT8qhYD_BAdubTxRnLaCrOua520Dwp4CxR0tL-sIyPAAr9pgKwqnmCR1bDNWrlXy5IGbsn7L-xgDDqD8u_Rt7vm05-vQFLxfSay6BZz4e4QNCsvuAroMOZL_vrLC6S1ka7ZW0N2sVsCMAl87UqLaxxUtAxmINqIP6_EXg')" }}>
                    {/* Abstract Mock Overlay */}
                    <div className="absolute inset-0 bg-linear-to-tr from-[#137fec]/20 to-transparent"></div>
                    <div className="absolute bottom-6 left-6 right-6 bg-white p-4 rounded-xl shadow-lg border">
                      <div className="flex items-center gap-4">
                        <div className="h-12 w-12 rounded-lg bg-green-100 flex items-center justify-center text-green-600">
                          <span className="material-symbols-outlined">local_pharmacy</span>
                        </div>
                        <div>
                          <p className="font-bold text-sm">Central Pharmacy</p>
                          <p className="text-xs text-gray-500">Open 24/7 • 0.2 miles away</p>
                        </div>
                        <div className="ml-auto">
                          <span className="bg-green-500 w-2 h-2 rounded-full inline-block"></span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="absolute -top-4 -right-4 h-24 w-24 bg-[#137fec]/10 rounded-full blur-2xl"></div>
                  <div className="absolute -bottom-10 -left-10 h-32 w-32 bg-[#137fec]/20 rounded-full blur-3xl"></div>
                </div>
              </div>
            </div>
          </section>

          {/* Popular Categories Section */}
          <section className="py-16 px-4 md:px-10 lg:px-40 bg-white">
            <div className="mx-auto max-w-[1200px]">
              <div className="flex flex-col md:flex-row justify-between items-end mb-10 gap-4">
                <div>
                  <h2 className="text-3xl font-bold tracking-tight text-[#111418] mb-2">Explore by Category</h2>
                  <p className="text-gray-500">Quickly jump into what you need most</p>
                </div>
                <a className="text-[#137fec] font-bold flex items-center gap-1 hover:underline" href="#">
                  View All Categories <span className="material-symbols-outlined">chevron_right</span>
                </a>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
                {/* Restaurant */}
                <div className="group cursor-pointer flex flex-col gap-4 rounded-2xl border border-gray-200 bg-white p-6 transition-all hover:shadow-xl hover:border-[#137fec]/30">
                  <div className="h-14 w-14 rounded-xl bg-orange-100 flex items-center justify-center text-orange-600 group-hover:scale-110 transition-transform">
                    <span className="material-symbols-outlined text-3xl">restaurant</span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <h3 className="text-lg font-bold">Restaurants</h3>
                    <p className="text-sm text-gray-500">Eat & Drink</p>
                  </div>
                </div>
                {/* Pharmacy */}
                <div className="group cursor-pointer flex flex-col gap-4 rounded-2xl border border-gray-200 bg-white p-6 transition-all hover:shadow-xl hover:border-[#137fec]/30">
                  <div className="h-14 w-14 rounded-xl bg-green-100 flex items-center justify-center text-green-600 group-hover:scale-110 transition-transform">
                    <span className="material-symbols-outlined text-3xl">medical_services</span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <h3 className="text-lg font-bold">Pharmacies</h3>
                    <p className="text-sm text-gray-500">Medical Supplies</p>
                  </div>
                </div>
                {/* Hospital */}
                <div className="group cursor-pointer flex flex-col gap-4 rounded-2xl border border-gray-200 bg-white p-6 transition-all hover:shadow-xl hover:border-[#137fec]/30">
                  <div className="h-14 w-14 rounded-xl bg-red-100 flex items-center justify-center text-red-600 group-hover:scale-110 transition-transform">
                    <span className="material-symbols-outlined text-3xl">emergency</span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <h3 className="text-lg font-bold">Hospitals</h3>
                    <p className="text-sm text-gray-500">Emergency Care</p>
                  </div>
                </div>
                {/* ATM */}
                <div className="group cursor-pointer flex flex-col gap-4 rounded-2xl border border-gray-200 bg-white p-6 transition-all hover:shadow-xl hover:border-[#137fec]/30">
                  <div className="h-14 w-14 rounded-xl bg-blue-100 flex items-center justify-center text-[#137fec] group-hover:scale-110 transition-transform">
                    <span className="material-symbols-outlined text-3xl">atm</span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <h3 className="text-lg font-bold">ATMs</h3>
                    <p className="text-sm text-gray-500">Cash & Banking</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Value Prop Section */}
          <section className="py-20 px-4 md:px-10 lg:px-40 border-t border-gray-100">
            <div className="mx-auto max-w-[1200px]">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                <div className="flex flex-col items-center text-center gap-4">
                  <div className="h-16 w-16 rounded-full bg-[#137fec]/10 flex items-center justify-center text-[#137fec]">
                    <span className="material-symbols-outlined text-3xl">verified_user</span>
                  </div>
                  <h4 className="text-xl font-bold">Verified Services</h4>
                  <p className="text-gray-500">All listed businesses are verified by our team for quality and reliability.</p>
                </div>
                <div className="flex flex-col items-center text-center gap-4">
                  <div className="h-16 w-16 rounded-full bg-[#137fec]/10 flex items-center justify-center text-[#137fec]">
                    <span className="material-symbols-outlined text-3xl">speed</span>
                  </div>
                  <h4 className="text-xl font-bold">Real-time Data</h4>
                  <p className="text-gray-500">Get up-to-the-minute information on opening hours, availability, and wait times.</p>
                </div>
                <div className="flex flex-col items-center text-center gap-4">
                  <div className="h-16 w-16 rounded-full bg-[#137fec]/10 flex items-center justify-center text-[#137fec]">
                    <span className="material-symbols-outlined text-3xl">map</span>
                  </div>
                  <h4 className="text-xl font-bold">Smart Routing</h4>
                  <p className="text-gray-500">Integrated maps with walking and driving directions tailored to your location.</p>
                </div>
              </div>
            </div>
          </section>
        </main>

        {/* Footer */}
        <footer className="bg-white border-t border-gray-100 py-12 px-4 md:px-10 lg:px-40">
          <div className="mx-auto max-w-[1200px]">
            <div className="flex flex-col md:flex-row justify-between items-start gap-10">
              <div className="flex flex-col gap-4 max-w-sm">
                <div className="flex items-center gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded bg-[#137fec] text-white">
                    <span className="material-symbols-outlined text-sm">explore</span>
                  </div>
                  <h2 className="text-lg font-bold tracking-tight text-[#111418]">LocalFinder</h2>
                </div>
                <p className="text-sm text-gray-500">
                  Connecting people with essential local services across the globe. Find help where and when you need it most.
                </p>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-12">
                <div className="flex flex-col gap-4">
                  <h5 className="font-bold text-sm">Company</h5>
                  <a className="text-sm text-gray-500 hover:text-[#137fec]" href="#">About Us</a>
                  <a className="text-sm text-gray-500 hover:text-[#137fec]" href="#">Careers</a>
                  <a className="text-sm text-gray-500 hover:text-[#137fec]" href="#">Blog</a>
                </div>
                <div className="flex flex-col gap-4">
                  <h5 className="font-bold text-sm">Support</h5>
                  <a className="text-sm text-gray-500 hover:text-[#137fec]" href="#">Help Center</a>
                  <a className="text-sm text-gray-500 hover:text-[#137fec]" href="#">Contact</a>
                  <a className="text-sm text-gray-500 hover:text-[#137fec]" href="#">Privacy</a>
                </div>
                <div className="flex flex-col gap-4">
                  <h5 className="font-bold text-sm">Social</h5>
                  <div className="flex gap-4">
                    <a className="h-8 w-8 rounded-full bg-gray-100 flex items-center justify-center hover:text-[#137fec] transition-colors" href="#">
                      <span className="material-symbols-outlined text-lg">public</span>
                    </a>
                    <a className="h-8 w-8 rounded-full bg-gray-100 flex items-center justify-center hover:text-[#137fec] transition-colors" href="#">
                      <span className="material-symbols-outlined text-lg">share</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-12 pt-8 border-t border-gray-100 text-center text-xs text-gray-400">
              © 2024 LocalFinder Inc. All rights reserved.
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}