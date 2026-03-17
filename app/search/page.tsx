import Link from "next/link";
import React from 'react';
import { places } from "@/data/places";

export default function SearchPage() {
  return (
    <div className="bg-[#f6f7f8] font-display text-[#111418] antialiased overflow-hidden h-screen flex flex-col">
      {/* Top Navigation Bar */}
      <header className="flex h-16 shrink-0 items-center justify-between border-b border-solid border-gray-200 bg-white px-6 z-30">
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-3">
            <div className="bg-[#137fec] text-white p-1.5 rounded-lg flex items-center justify-center">
              <span className="material-symbols-outlined text-[20px]">location_on</span>
            </div>
            <h1 className="text-lg font-bold tracking-tight">Smart Local Finder</h1>
          </div>
          <div className="hidden md:flex items-center">
            <div className="relative w-80">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-[20px]">search</span>
              <input className="w-full h-10 pl-10 pr-4 bg-[#f6f7f8] border-none rounded-lg text-sm focus:ring-2 focus:ring-[#137fec]/50" placeholder="Search restaurants, pharmacies..." type="text" />
            </div>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <nav className="hidden lg:flex items-center gap-6 mr-4">
            <a className="text-sm font-medium hover:text-[#137fec] transition-colors" href="#">Explore</a>
            <a className="text-sm font-medium text-gray-500 hover:text-[#137fec] transition-colors" href="#">Bookmarks</a>
            <a className="text-sm font-medium text-gray-500 hover:text-[#137fec] transition-colors" href="#">History</a>
          </nav>
          <div className="flex gap-2">
            <button className="flex items-center justify-center rounded-lg h-10 w-10 bg-[#f6f7f8] text-gray-600 hover:bg-gray-200 transition-colors">
              <span className="material-symbols-outlined">notifications</span>
            </button>
            <div className="h-10 w-10 rounded-full bg-cover bg-center border border-gray-200" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDWeZR6-7L9AjvZl3UsEZ_L_RLlDb3UXLNo5MtGDU5v_oJlcXytgKA9NppDdMsKQsLSmD-ARijYOsyjoIF46y25QWGUbCOP8s51fI8RFTZiSRKiHxGLfpS-MfLeTcTWYuNfA6FFRY27cVf7NGS3sMEO0RaIudRMExpzP9BmEkZuPg5eKOmDvNDOYxFeUKEfJc4rhUWcOL9kpR_8APTXI-f-UNsakQ3ouK0KbZaqnw82VzlTzIj3vT9PntFEo3aNzg3PjaZsfJ3RVTE')" }}></div>
          </div>
        </div>
      </header>

      {/* Filters Sub-header */}
      <div className="flex items-center gap-3 px-6 py-3 bg-white border-b border-gray-200 z-20 overflow-x-auto hide-scrollbar">
        <button className="flex h-9 shrink-0 items-center justify-center gap-2 rounded-lg bg-[#137fec] text-white px-4 text-sm font-medium">
          <span className="material-symbols-outlined text-[18px]">tune</span>
          Filters
        </button>
        <div className="h-4 w-px bg-gray-300 mx-1"></div>
        <button className="flex h-9 shrink-0 items-center justify-center gap-2 rounded-lg bg-[#f6f7f8] px-4 text-sm font-medium text-gray-700 hover:bg-gray-200">
          Category: Pharmacy
          <span className="material-symbols-outlined text-[18px]">expand_more</span>
        </button>
        <button className="flex h-9 shrink-0 items-center justify-center gap-2 rounded-lg bg-[#f6f7f8] px-4 text-sm font-medium text-gray-700 hover:bg-gray-200">
          Radius: 5km
          <span className="material-symbols-outlined text-[18px]">expand_more</span>
        </button>
        <button className="flex h-9 shrink-0 items-center justify-center gap-2 rounded-lg bg-[#f6f7f8] px-4 text-sm font-medium text-gray-700 hover:bg-gray-200">
          Rating: 4.0+
          <span className="material-symbols-outlined text-[18px]">expand_more</span>
        </button>
        <button className="flex h-9 shrink-0 items-center justify-center gap-2 rounded-lg bg-[#f6f7f8] px-4 text-sm font-medium text-gray-700 hover:bg-gray-200">
          Open Now
        </button>
        <div className="grow"></div>
        <p className="text-sm text-gray-500 whitespace-nowrap">24 services found nearby</p>
      </div>

      {/* Main Content Split Screen */}
      <main className="flex flex-1 overflow-hidden">
        {/* Left Side: Results List */}
        <aside className="w-full md:w-[420px] lg:w-[480px] h-full flex flex-col bg-[#f6f7f8] border-r border-gray-200 overflow-y-auto hide-scrollbar">
          <div className="p-4 space-y-4">
            {/* Result Card 1 */}
            <div className="bg-white rounded-xl overflow-hidden shadow-sm border-2 border-[#137fec] hover:shadow-md transition-shadow group cursor-pointer relative">
              <div className="absolute top-3 left-3 bg-[#137fec] text-white text-[10px] font-bold px-2 py-0.5 rounded-full z-10">#1 MOST RELEVANT</div>
              <div className="flex flex-col">
                <div className="h-40 bg-cover bg-center" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAhHVHSjiITu8QqYlyYqlVCoy8xKl9i6qMarrfNMzEG3pwXeLjTfir2pxMx7QvCYoSzLTkwQgFcWRffZfpp0wY8Ukw3jzJMz3kRolub6XGPcBMqGmUidvIDncCsek117FwJ1E6OZ8FNzI7xJiC1zYJVd0tYvUhJItRd_Sn-idaP8I5jWX1tJgOZTN9nnUE4ObcX0pYyONh0hVBMaA4DHeJEhVqYMG5dkPxEBlH3tFPsTzU6GhBurgL5Fh0_BVTqJcf-ueG_3Gh7pO8')" }}></div>
                <div className="p-4">
                  <div className="flex justify-between items-start mb-1">
                    <h3 className="text-lg font-bold group-hover:text-[#137fec] transition-colors">Green Health Pharmacy</h3>
                    <span className="text-sm font-semibold text-[#137fec]">0.8 km</span>
                  </div>
                  <div className="flex items-center gap-1 text-yellow-500 mb-2">
                    <span className="material-symbols-outlined text-[18px] fill-1">star</span>
                    <span className="text-sm font-bold text-gray-800">4.5</span>
                    <span className="text-xs font-medium text-gray-500">(210 reviews)</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600 mb-4">
                    <span className="material-symbols-outlined text-[16px]">location_on</span>
                    123 Main St, Downtown Business District
                  </div>
                  <div className="flex items-center justify-between border-t border-gray-100 pt-3">
                    <span className="text-sm font-medium text-green-600 flex items-center gap-1">
                      <span className="size-2 rounded-full bg-green-500"></span>
                      Open until 8 PM
                    </span>
                    <button className="text-sm font-bold text-[#137fec] hover:underline">View Details</button>
                  </div>
                </div>
              </div>
            </div>

            {/* Result Card 2 */}
            <div className="bg-white rounded-xl overflow-hidden shadow-sm border border-transparent hover:border-gray-200 hover:shadow-md transition-all group cursor-pointer">
              <div className="flex flex-col">
                <div className="h-40 bg-cover bg-center" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuA87-GSrDu972VFHGP-pqVDBPAAW_v_aPHYGCV5gfKbv7YWc1Ie9Q1bMVJVuC-WtB9E9kASYQZBMXttfdzB8lZpB-GCQAuOKbMkwccSMkxck6zGI1jj4aPaFKH5XpH75ACJyRUo9QuWe2uihZJm2c6Eg-ZzznUGgieIG5lhOmCpyEPPMjJQFBKkU8yKo48nGkf2IWiSKimfuhMzaZwtFyJ5sGFRARFvM0q89nbmudOCQ9MnXj3LRmnoN3QLO3E6oTTunfW7P8h_gGA')" }}></div>
                <div className="p-4">
                  <div className="flex justify-between items-start mb-1">
                    <h3 className="text-lg font-bold group-hover:text-[#137fec] transition-colors">City Center Bistro</h3>
                    <span className="text-sm font-semibold text-gray-500">1.2 km</span>
                  </div>
                  <div className="flex items-center gap-1 text-yellow-500 mb-2">
                    <span className="material-symbols-outlined text-[18px] fill-1">star</span>
                    <span className="text-sm font-bold text-gray-800">4.2</span>
                    <span className="text-xs font-medium text-gray-500">(156 reviews)</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600 mb-4">
                    <span className="material-symbols-outlined text-[16px]">location_on</span>
                    456 Plaza Ave, Arts District
                  </div>
                  <div className="flex items-center justify-between border-t border-gray-100 pt-3">
                    <span className="text-sm font-medium text-red-500 flex items-center gap-1">
                      <span className="size-2 rounded-full bg-red-500"></span>
                      Closed • Opens 11 AM
                    </span>
                    <button className="text-sm font-bold text-[#137fec] hover:underline">View Details</button>
                  </div>
                </div>
              </div>
            </div>

            {/* Result Card 3 */}
            <div className="bg-white rounded-xl overflow-hidden shadow-sm border border-transparent hover:border-gray-200 hover:shadow-md transition-all group cursor-pointer">
              <div className="flex flex-col">
                <div className="h-40 bg-cover bg-center" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCDztbj14VnampHlYQ-t0-ch_caLRRRDFF7xM-xLKI3nJCCLsRjkr3n1tKHNx92hoPMiEquMzlksDcbEhhLlK2aWhh5H-3DZiP_dZOx7frkWNVfo1-uL6dtS0V-hp8gDLzsoRVqJ-ifMC__9Beuh-ogHfPCvQec-Bbu8zcBlG3ajrv4tQelNWnAQ5pYUhcBabI9hLA7RmXPOkG1AMWXqAy_uTsUSgCHt01XFd-pXZPnRWQEjTo7AlqLBbGHdcPm9f1Au9ZnWWnJ7FA')" }}></div>
                <div className="p-4">
                  <div className="flex justify-between items-start mb-1">
                    <h3 className="text-lg font-bold group-hover:text-[#137fec] transition-colors">North Pet Clinic</h3>
                    <span className="text-sm font-semibold text-gray-500">2.5 km</span>
                  </div>
                  <div className="flex items-center gap-1 text-yellow-500 mb-2">
                    <span className="material-symbols-outlined text-[18px] fill-1">star</span>
                    <span className="text-sm font-bold text-gray-800">4.8</span>
                    <span className="text-xs font-medium text-gray-500">(89 reviews)</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600 mb-4">
                    <span className="material-symbols-outlined text-[16px]">location_on</span>
                    789 Oak Lane, Residential North
                  </div>
                  <div className="flex items-center justify-between border-t border-gray-100 pt-3">
                    <span className="text-sm font-medium text-green-600 flex items-center gap-1">
                      <span className="size-2 rounded-full bg-green-500"></span>
                      Open until 6 PM
                    </span>
                    <button className="text-sm font-bold text-[#137fec] hover:underline">View Details</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </aside>

        {/* Right Side: Interactive Map */}
        <section className="hidden md:block flex-1 relative bg-gray-200 overflow-hidden">
          {/* Simulated Map Image */}
          <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDnyEDM-hzRSD4Dkf72mPLomuzxb-NpyDYRD-LbhDijqQEJX0PagwsqRzkzhH_V6A4PkorlxLvYVoCBSmr6Y9rJ_MyAJ9m1-Dz5oKqHLWCT8qhYD_BAdubTxRnLaCrOua520Dwp4CxR0tL-sIyPAAr9pgKwqnmCR1bDNWrlXy5IGbsn7L-xgDDqD8u_Rt7vm05-vQFLxfSay6BZz4e4QNCsvuAroMOZL_vrLC6S1ka7ZW0N2sVsCMAl87UqLaxxUtAxmINqIP6_EXg')" }}></div>

          {/* Map Markers Overlay */}
          <div className="absolute inset-0 pointer-events-none">
            {/* Marker 1 (Active) */}
            <div className="absolute top-[35%] left-[45%] pointer-events-auto cursor-pointer group">
              <div className="relative flex flex-col items-center">
                <div className="bg-white px-2 py-1 rounded shadow-lg text-[10px] font-bold text-gray-800 mb-1 border border-[#137fec] animate-pulse">
                  Green Health
                </div>
                <div className="size-8 bg-[#137fec] rounded-full border-4 border-white flex items-center justify-center text-white text-xs font-bold shadow-xl transform scale-125 transition-transform group-hover:scale-150">
                  1
                </div>
              </div>
            </div>
            {/* Marker 2 */}
            <div className="absolute top-[50%] left-[60%] pointer-events-auto cursor-pointer group">
              <div className="size-7 bg-gray-800 rounded-full border-2 border-white flex items-center justify-center text-white text-xs font-bold shadow-lg transition-transform hover:scale-125 hover:bg-[#137fec]">
                2
              </div>
            </div>
            {/* Marker 3 */}
            <div className="absolute top-[20%] left-[30%] pointer-events-auto cursor-pointer group">
              <div className="size-7 bg-gray-800 rounded-full border-2 border-white flex items-center justify-center text-white text-xs font-bold shadow-lg transition-transform hover:scale-125 hover:bg-[#137fec]">
                3
              </div>
            </div>
          </div>

          {/* Map Controls */}
          <div className="absolute right-4 top-4 flex flex-col gap-2 pointer-events-auto">
            <button className="size-10 bg-white rounded-lg shadow-lg flex items-center justify-center hover:bg-gray-50 transition-colors">
              <span className="material-symbols-outlined text-gray-700">my_location</span>
            </button>
            <div className="flex flex-col bg-white rounded-lg shadow-lg">
              <button className="size-10 flex items-center justify-center border-b border-gray-100 hover:bg-gray-50 transition-colors">
                <span className="material-symbols-outlined text-gray-700">add</span>
              </button>
              <button className="size-10 flex items-center justify-center hover:bg-gray-50 transition-colors">
                <span className="material-symbols-outlined text-gray-700">remove</span>
              </button>
            </div>
          </div>

          {/* Re-center current view button */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 pointer-events-auto">
            <button className="bg-white px-4 py-2 rounded-full shadow-lg text-xs font-bold flex items-center gap-2 hover:bg-gray-50 transition-colors border border-gray-200">
              <span className="material-symbols-outlined text-[16px]">refresh</span>
              REDO SEARCH IN THIS AREA
            </button>
          </div>
        </section>
      </main>

      {/* Bottom Mobile Navigation */}
      <div className="md:hidden flex shrink-0 items-center justify-around h-16 border-t border-gray-200 bg-white z-30">
        <button className="flex flex-col items-center justify-center gap-1 text-[#137fec]">
          <span className="material-symbols-outlined">list</span>
          <span className="text-[10px] font-bold">List</span>
        </button>
        <button className="flex flex-col items-center justify-center gap-1 text-gray-400">
          <span className="material-symbols-outlined">map</span>
          <span className="text-[10px] font-bold">Map</span>
        </button>
        <button className="flex flex-col items-center justify-center gap-1 text-gray-400">
          <span className="material-symbols-outlined">star</span>
          <span className="text-[10px] font-bold">Saved</span>
        </button>
        <button className="flex flex-col items-center justify-center gap-1 text-gray-400">
          <span className="material-symbols-outlined">person</span>
          <span className="text-[10px] font-bold">Profile</span>
        </button>
      </div>
    </div>
  );
}