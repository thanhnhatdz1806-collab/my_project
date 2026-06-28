export default function AdminHeader() {
  return (
    <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 sticky top-0 z-10">
      <div className="flex items-center gap-4 flex-1">
        <button className="p-2 border border-slate-200 rounded-lg text-slate-500 hover:bg-slate-50">
          <i className="fa-solid fa-bars"></i>
        </button>
        <div className="relative max-w-md w-full hidden md:block">
          <i className="fa-solid fa-magnifying-glass absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"></i>
          <input
            type="text"
            placeholder="Search users, orders, reports"
            className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-shadow"
          />
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center text-slate-500 hover:bg-slate-50">
          <i className="fa-regular fa-moon"></i>
        </button>
        <button className="relative w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center text-slate-500 hover:bg-slate-50">
          <i className="fa-regular fa-bell"></i>
          <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
        </button>
        <div className="flex items-center gap-3 pl-2 border-l border-slate-200 ml-2 cursor-pointer hover:bg-slate-50 py-1 px-2 rounded-lg">
          <div className="w-8 h-8 rounded-full bg-emerald-200 text-emerald-800 flex items-center justify-center font-bold text-xs">
            AV
          </div>
          <span className="text-sm font-bold text-slate-700 hidden sm:block">Admin Hasan</span>
          <i className="fa-solid fa-chevron-down text-xs text-slate-400"></i>
        </div>
      </div>
    </header>
  );
}
