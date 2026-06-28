import Link from "next/link";
import { adminMenu } from "@/data/adminMenu";

export default function AdminSidebar() {
  return (
    <aside className="w-64 bg-white flex flex-col shrink-0 border-r border-slate-200 fixed h-full z-20">
      <div className="h-16 flex items-center px-6 mb-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded bg-blue-600 flex items-center justify-center text-white font-bold text-lg">
            <i className="fa-solid fa-h"></i>
          </div>
          <div>
            <h1 className="text-lg font-bold text-slate-900 leading-tight">Admin Shop Nhat</h1>
            <p className="text-[10px] text-slate-500">Admin Template</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 px-4 overflow-y-auto space-y-1">
        {adminMenu.map((item, idx) => (
          <Link
            key={idx}
            href={item.link}  
            className="flex items-center gap-4 px-4 py-3 rounded-lg text-sm font-semibold transition-colors text-slate-600 hover:bg-slate-50"
          >
            {item.name}
          </Link>
        ))}
      </nav>

      <div className="p-4 mt-auto">
        <div className="bg-slate-50 rounded-lg p-3 flex items-center justify-center cursor-pointer hover:bg-slate-100 transition-colors">
          <div className="w-10 h-10 rounded-full bg-emerald-200 text-emerald-800 flex items-center justify-center font-bold text-sm">
            AV
          </div>
        </div>
      </div>
    </aside>
  );
}