import {
  User,
  Map,
  MessageSquare,
  Heart,
  Settings,
  Bell,
  Bus,
} from "lucide-react";

const UserDashboard = () => {
  return (
    <div className="flex flex-col min-h-screen bg-gray-50 pt-24 pb-20">
      <div className="container mx-auto px-4">
        {/* Welcome & Stats */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-12">
          <div>
            <h1 className="text-3xl font-serif font-bold text-primary">
              Hello, User
            </h1>
            <p className="text-gray-600">
              Welcome back to your personal command center.
            </p>
          </div>
          <div className="flex gap-4 mt-4 md:mt-0">
            <div className="bg-white px-6 py-3 rounded-xl shadow-sm border border-gray-100 text-center">
              <span className="block text-2xl font-bold text-accent">
                1,250
              </span>
              <span className="text-xs text-gray-500 uppercase tracking-wider">
                Points
              </span>
            </div>
            <div className="bg-white px-6 py-3 rounded-xl shadow-sm border border-gray-100 text-center">
              <span className="block text-2xl font-bold text-primary">
                Gold
              </span>
              <span className="text-xs text-gray-500 uppercase tracking-wider">
                Tier
              </span>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content - Left Column */}
          <div className="lg:col-span-2 space-y-8">
            {/* Real-Time Updates */}
            <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
              <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-primary text-white">
                <h3 className="font-bold flex items-center">
                  <Map className="mr-2 w-5 h-5" /> Live Journey Tracking
                </h3>
                <div className="flex items-center text-sm">
                  <span className="w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse"></span>
                  On Route
                </div>
              </div>
              <div className="h-64 bg-gray-200 relative">
                <img
                  src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=2074&auto=format&fit=crop"
                  alt="Map Placeholder"
                  className="w-full h-full object-cover opacity-80"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-black/10">
                  <div className="bg-white p-4 rounded-xl shadow-xl flex items-center gap-4">
                    <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center text-white">
                      <Bus className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="font-bold text-gray-800">
                        Arriving in 5 mins
                      </p>
                      <p className="text-xs text-gray-500">
                        Stop: Central Plaza
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="p-6">
                <p className="text-gray-600 text-sm">
                  <strong>Stay Informed, Stay Ahead:</strong> Your bus is
                  currently moving through traffic at normal speed. Estimated
                  arrival time remains unchanged.
                </p>
              </div>
            </div>

            {/* Recent Trips / Favorites */}
            <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
              <h3 className="font-bold text-xl text-primary mb-6 flex items-center">
                <Heart className="mr-2 w-5 h-5 text-accent" /> Your Favorite
                Routes
              </h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center p-4 hover:bg-gray-50 rounded-xl transition-colors cursor-pointer border border-transparent hover:border-gray-200">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-bold">
                      H
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-800">
                        Home to Office
                      </h4>
                      <p className="text-sm text-gray-500">
                        The Heritage Route • 8:30 AM
                      </p>
                    </div>
                  </div>
                  <button className="text-sm font-semibold text-accent">
                    Book Again
                  </button>
                </div>
                <div className="flex justify-between items-center p-4 hover:bg-gray-50 rounded-xl transition-colors cursor-pointer border border-transparent hover:border-gray-200">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center font-bold">
                      G
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-800">
                        Weekend Getaway
                      </h4>
                      <p className="text-sm text-gray-500">
                        The Coastal Breeze • Sat 10:00 AM
                      </p>
                    </div>
                  </div>
                  <button className="text-sm font-semibold text-accent">
                    Book Again
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar - Right Column */}
          <div className="space-y-8">
            {/* Concierge */}
            <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden flex flex-col h-[400px]">
              <div className="p-4 bg-accent text-white flex items-center justify-between">
                <h3 className="font-bold flex items-center">
                  <MessageSquare className="mr-2 w-5 h-5" /> Concierge
                </h3>
                <span className="text-xs bg-white/20 px-2 py-1 rounded">
                  Online
                </span>
              </div>
              <div className="grow p-4 bg-gray-50 overflow-y-auto space-y-4">
                <div className="flex gap-3">
                  <div className="w-8 h-8 bg-accent rounded-full shrink-0 flex items-center justify-center text-white text-xs">
                    C
                  </div>
                  <div className="bg-white p-3 rounded-r-xl rounded-bl-xl shadow-sm text-sm text-gray-700 max-w-[80%]">
                    Good morning, Priya! How can I assist you with your journey
                    today?
                  </div>
                </div>
                <div className="flex gap-3 flex-row-reverse">
                  <div className="w-8 h-8 bg-gray-300 rounded-full shrink-0"></div>
                  <div className="bg-blue-600 text-white p-3 rounded-l-xl rounded-br-xl shadow-sm text-sm max-w-[80%]">
                    Is the 9 AM bus on time?
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="w-8 h-8 bg-accent rounded-full shrink-0 flex items-center justify-center text-white text-xs">
                    C
                  </div>
                  <div className="bg-white p-3 rounded-r-xl rounded-bl-xl shadow-sm text-sm text-gray-700 max-w-[80%]">
                    Yes, the 9:00 AM Heritage Route is running on schedule.
                    Would you like me to reserve a seat?
                  </div>
                </div>
              </div>
              <div className="p-4 border-t border-gray-100 bg-white">
                <input
                  type="text"
                  placeholder="Type your message..."
                  className="w-full bg-gray-100 border-none rounded-full px-4 py-2 text-sm focus:ring-2 focus:ring-accent"
                />
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
              <h3 className="font-bold text-gray-800 mb-4">Quick Actions</h3>
              <div className="grid grid-cols-2 gap-4">
                <button className="p-3 rounded-xl bg-gray-50 hover:bg-accent/10 hover:text-accent transition-colors flex flex-col items-center justify-center gap-2 text-sm font-medium text-gray-600">
                  <User className="w-5 h-5" /> Profile
                </button>
                <button className="p-3 rounded-xl bg-gray-50 hover:bg-accent/10 hover:text-accent transition-colors flex flex-col items-center justify-center gap-2 text-sm font-medium text-gray-600">
                  <Settings className="w-5 h-5" /> Settings
                </button>
                <button className="p-3 rounded-xl bg-gray-50 hover:bg-accent/10 hover:text-accent transition-colors flex flex-col items-center justify-center gap-2 text-sm font-medium text-gray-600">
                  <Bell className="w-5 h-5" /> Alerts
                </button>
                <button className="p-3 rounded-xl bg-gray-50 hover:bg-accent/10 hover:text-accent transition-colors flex flex-col items-center justify-center gap-2 text-sm font-medium text-gray-600">
                  <Heart className="w-5 h-5" /> Refer
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;
