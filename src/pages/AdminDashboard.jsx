import {
  Users,
  BarChart3,
  Settings,
  HelpCircle,
  LogOut,
  TrendingUp,
  DollarSign,
} from "lucide-react";

const AdminDashboard = () => {
  return (
    <div className="flex min-h-screen bg-gray-100 pt-24 pb-10">
      {/* Sidebar (Mock) */}
      <div className="w-64 bg-white border-r border-gray-200 hidden md:flex flex-col fixed left-0 top-24 bottom-0 z-10">
        <div className="p-6">
          <h2 className="text-xl font-bold text-primary">Admin Panel</h2>
        </div>
        <nav className="flex-1 px-4 space-y-2">
          <a
            href="#"
            className="flex items-center px-4 py-3 bg-accent/10 text-accent rounded-lg font-medium"
          >
            <BarChart3 className="w-5 h-5 mr-3" /> Dashboard
          </a>
          <a
            href="#"
            className="flex items-center px-4 py-3 text-gray-600 hover:bg-gray-50 rounded-lg font-medium transition-colors"
          >
            <Users className="w-5 h-5 mr-3" /> Users & Rides
          </a>
          <a
            href="#"
            className="flex items-center px-4 py-3 text-gray-600 hover:bg-gray-50 rounded-lg font-medium transition-colors"
          >
            <Settings className="w-5 h-5 mr-3" /> Settings
          </a>
          <a
            href="#"
            className="flex items-center px-4 py-3 text-gray-600 hover:bg-gray-50 rounded-lg font-medium transition-colors"
          >
            <HelpCircle className="w-5 h-5 mr-3" /> Support Tickets
          </a>
        </nav>
        <div className="p-4 border-t border-gray-200">
          <button className="flex items-center px-4 py-2 text-red-500 hover:bg-red-50 rounded-lg w-full transition-colors">
            <LogOut className="w-5 h-5 mr-3" /> Logout
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 md:ml-64 p-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Overview</h1>
            <p className="text-gray-500">Welcome back, Administrator.</p>
          </div>
          <button className="bg-primary text-white px-4 py-2 rounded-lg font-medium shadow-sm">
            Download Report
          </button>
        </div>

        {/* Analytics Cards */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <div className="flex justify-between items-start mb-4">
              <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center">
                <Users className="w-5 h-5" />
              </div>
              <span className="text-green-500 text-sm font-semibold flex items-center">
                <TrendingUp className="w-3 h-3 mr-1" /> +12%
              </span>
            </div>
            <h3 className="text-2xl font-bold text-gray-800">2,450</h3>
            <p className="text-gray-500 text-sm">Active Users</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <div className="flex justify-between items-start mb-4">
              <div className="w-10 h-10 bg-green-100 text-green-600 rounded-lg flex items-center justify-center">
                <DollarSign className="w-5 h-5" />
              </div>
              <span className="text-green-500 text-sm font-semibold flex items-center">
                <TrendingUp className="w-3 h-3 mr-1" /> +8%
              </span>
            </div>
            <h3 className="text-2xl font-bold text-gray-800">₹4.2L</h3>
            <p className="text-gray-500 text-sm">Monthly Revenue</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <div className="flex justify-between items-start mb-4">
              <div className="w-10 h-10 bg-purple-100 text-purple-600 rounded-lg flex items-center justify-center">
                <BarChart3 className="w-5 h-5" />
              </div>
              <span className="text-red-500 text-sm font-semibold flex items-center">
                <TrendingUp className="w-3 h-3 mr-1" /> -2%
              </span>
            </div>
            <h3 className="text-2xl font-bold text-gray-800">85%</h3>
            <p className="text-gray-500 text-sm">Occupancy Rate</p>
          </div>
        </div>

        {/* User/Ticket Management Table */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="p-6 border-b border-gray-200 flex justify-between items-center">
            <h3 className="font-bold text-gray-800">Recent Support Tickets</h3>
            <a
              href="#"
              className="text-accent text-sm font-medium hover:underline"
            >
              View All
            </a>
          </div>
          <table className="w-full text-left text-sm z-0">
            <thead className="bg-gray-50 text-gray-500 uppercase tracking-wider">
              <tr>
                <th className="px-6 py-4 font-semibold">User</th>
                <th className="px-6 py-4 font-semibold">Subject</th>
                <th className="px-6 py-4 font-semibold">Status</th>
                <th className="px-6 py-4 font-semibold text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {[1, 2, 3].map((i) => (
                <tr key={i} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 font-medium text-gray-800">
                    User #{1000 + i}
                  </td>
                  <td className="px-6 py-4 text-gray-600">
                    Payment Issue regarding...
                  </td>
                  <td className="px-6 py-4">
                    <span className="bg-yellow-100 text-yellow-700 px-2 py-1 rounded text-xs font-semibold">
                      Pending
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-primary hover:text-accent transition-colors font-medium">
                      Resolve
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
