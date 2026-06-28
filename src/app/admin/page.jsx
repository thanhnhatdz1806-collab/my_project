export default function AdminDashboard() {
  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
        <div className="flex gap-4">
          <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600 shrink-0">
            <i className="fa-solid fa-gauge text-xl"></i>
          </div>
          <div>
            <p className="text-xs font-bold text-blue-600 tracking-wider uppercase mb-1">Overview</p>
            <h2 className="text-3xl font-extrabold text-slate-800 mb-2">Showroom Dashboard</h2>
            <p className="text-sm text-slate-500 font-medium">
              Monitor car sales, test drives, revenue, and service appointments.
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-bold text-slate-700 hover:bg-slate-50 shadow-sm transition-all">
            <i className="fa-solid fa-download"></i>
            Export
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 rounded-lg text-sm font-bold text-white hover:bg-blue-700 shadow-md shadow-blue-500/20 transition-all">
            <i className="fa-solid fa-plus"></i>
            Create Report
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Revenue Card */}
        <div className="bg-white rounded-xl p-6 shadow-sm border-t-4 border-t-blue-500 relative overflow-hidden">
          <div className="flex justify-between items-start mb-4">
            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Total Revenue</p>
            <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center text-blue-500">
              <i className="fa-solid fa-dollar-sign text-sm"></i>
            </div>
          </div>
          <h3 className="text-3xl font-extrabold text-slate-800 mb-2">$4,850,240</h3>
          <p className="text-xs font-medium text-slate-500">
            <span className="text-emerald-500 font-bold">+15.2%</span> from last month
          </p>
        </div>

        {/* Cars Sold Card */}
        <div className="bg-white rounded-xl p-6 shadow-sm border-t-4 border-t-emerald-500 relative overflow-hidden">
          <div className="flex justify-between items-start mb-4">
            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Cars Sold</p>
            <div className="w-8 h-8 rounded-lg bg-emerald-50 flex items-center justify-center text-emerald-500">
              <i className="fa-solid fa-car text-sm"></i>
            </div>
          </div>
          <h3 className="text-3xl font-extrabold text-slate-800 mb-2">124</h3>
          <p className="text-xs font-medium text-slate-500">
            <span className="text-emerald-500 font-bold">+8.5%</span> new deliveries
          </p>
        </div>

        {/* Test Drives Card */}
        <div className="bg-white rounded-xl p-6 shadow-sm border-t-4 border-t-orange-400 relative overflow-hidden">
          <div className="flex justify-between items-start mb-4">
            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Test Drives</p>
            <div className="w-8 h-8 rounded-lg bg-orange-50 flex items-center justify-center text-orange-400">
              <i className="fa-solid fa-key text-sm"></i>
            </div>
          </div>
          <h3 className="text-3xl font-extrabold text-slate-800 mb-2">842</h3>
          <p className="text-xs font-medium text-slate-500">
            <span className="text-emerald-500 font-bold">+12.1%</span> scheduled drives
          </p>
        </div>

        {/* Service Card */}
        <div className="bg-white rounded-xl p-6 shadow-sm border-t-4 border-t-red-500 relative overflow-hidden">
          <div className="flex justify-between items-start mb-4">
            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Service Appts</p>
            <div className="w-8 h-8 rounded-lg bg-red-50 flex items-center justify-center text-red-500">
              <i className="fa-solid fa-wrench text-sm"></i>
            </div>
          </div>
          <h3 className="text-3xl font-extrabold text-slate-800 mb-2">36</h3>
          <p className="text-xs font-medium text-slate-500">
            <span className="text-red-500 font-bold">5 urgent</span> maintenance
          </p>
        </div>
      </div>

      {/* Main Charts Area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Sales Performance */}
        <div className="bg-white rounded-xl p-6 shadow-sm lg:col-span-2 flex flex-col">
          <div className="flex justify-between items-start mb-6">
            <div className="flex gap-3">
              <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center text-blue-500">
                <i className="fa-solid fa-chart-line text-sm"></i>
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-800">Sales & Revenue</h3>
                <p className="text-xs text-slate-500 mt-1">Monthly car sales compared with dealership targets.</p>
              </div>
            </div>
            <button className="px-3 py-1.5 text-xs font-bold text-slate-700 bg-slate-50 border border-slate-200 rounded-lg hover:bg-slate-100 transition-colors">
              View Details
            </button>
          </div>

          <div className="flex-1 mt-4 relative h-64 flex items-end justify-between px-2 gap-4 md:gap-8">
            {/* Mock Chart Bars */}
            {[
              { label: "Jan", height: "40%" },
              { label: "Feb", height: "55%" },
              { label: "Mar", height: "45%" },
              { label: "Apr", height: "70%" },
              { label: "May", height: "65%" },
              { label: "Jun", height: "85%" },
            ].map((bar, idx) => (
              <div key={idx} className="flex flex-col items-center flex-1 group">
                <div 
                  className="w-full bg-gradient-to-t from-teal-600 to-blue-500 rounded-t-lg transition-all duration-300 group-hover:opacity-90 group-hover:shadow-lg group-hover:-translate-y-1"
                  style={{ height: bar.height }}
                ></div>
                <span className="text-xs font-bold text-slate-500 mt-3">{bar.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Team Activity */}
        <div className="bg-white rounded-xl p-6 shadow-sm flex flex-col">
          <div className="flex gap-3 mb-6">
            <div className="w-8 h-8 rounded-lg bg-slate-50 flex items-center justify-center text-slate-400">
              <i className="fa-solid fa-bolt text-sm"></i>
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-800">Showroom Activity</h3>
              <p className="text-xs text-slate-500 mt-1">Recent updates from the dealership floor.</p>
            </div>
          </div>

          <div className="space-y-6 mt-2 relative before:absolute before:inset-0 before:ml-2.5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-200 before:to-transparent">
            {/* Activity 1 */}
            <div className="relative flex items-start gap-4">
              <div className="w-5 h-5 rounded-full bg-white border-2 border-blue-500 z-10 shrink-0 mt-0.5"></div>
              <div>
                <p className="text-sm font-bold text-slate-800">New Porsche 911 Arrived</p>
                <p className="text-xs text-slate-500 mt-1">The new GT3 RS has been placed in the main display area.</p>
              </div>
            </div>
            
            {/* Activity 2 */}
            <div className="relative flex items-start gap-4">
              <div className="w-5 h-5 rounded-full bg-white border-2 border-emerald-500 z-10 shrink-0 mt-0.5"></div>
              <div>
                <p className="text-sm font-bold text-slate-800">Financing Approved</p>
                <p className="text-xs text-slate-500 mt-1">12 customer auto loans were processed today.</p>
              </div>
            </div>

            {/* Activity 3 */}
            <div className="relative flex items-start gap-4">
              <div className="w-5 h-5 rounded-full bg-white border-2 border-yellow-400 z-10 shrink-0 mt-0.5"></div>
              <div>
                <p className="text-sm font-bold text-slate-800">Service Bay Full</p>
                <p className="text-xs text-slate-500 mt-1">Routine maintenance schedule is fully booked for the weekend.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Users */}
      <div className="bg-white rounded-xl p-6 shadow-sm">
        <div className="flex justify-between items-start">
          <div className="flex gap-3">
            <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center text-blue-500">
              <i className="fa-solid fa-address-book text-sm"></i>
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-800">Recent Leads</h3>
              <p className="text-xs text-slate-500 mt-1">Latest customer inquiries and test drive requests.</p>
            </div>
          </div>
          <button className="px-3 py-1.5 text-xs font-bold text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors">
            Manage Leads
          </button>
        </div>
        {/* Placeholder for table since the image cuts off here */}
      </div>
    </div>
  );
}