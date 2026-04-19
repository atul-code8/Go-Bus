import { useState } from "react";
import { Clock, AlertCircle, ArrowRight } from "lucide-react";

const SchedulePage = () => {
  const [selectedRoute, setSelectedRoute] = useState("heritage");
  const [selectedDay, setSelectedDay] = useState("weekday");

  const schedules = {
    heritage: {
      name: "The Heritage Route",
      weekday: [
        { time: "06:00 AM", status: "On Time" },
        { time: "06:30 AM", status: "On Time" },
        { time: "07:00 AM", status: "Busy" },
        { time: "07:30 AM", status: "Busy" },
        { time: "08:00 AM", status: "Peak" },
        { time: "08:30 AM", status: "Peak" },
      ],
      weekend: [
        { time: "08:00 AM", status: "On Time" },
        { time: "09:00 AM", status: "On Time" },
        { time: "10:00 AM", status: "Busy" },
      ],
    },
    tech: {
      name: "The Tech Corridor",
      weekday: [
        { time: "07:00 AM", status: "Peak" },
        { time: "07:15 AM", status: "Peak" },
        { time: "07:30 AM", status: "Peak" },
      ],
      weekend: [{ time: "09:00 AM", status: "On Time" }],
    },
  };

  const currentSchedule =
    schedules[selectedRoute][selectedDay] ||
    schedules[selectedRoute]["weekday"];

  return (
    <div className="flex flex-col min-h-screen bg-gray-50 pt-24 pb-20">
      <div className="container mx-auto px-4 text-center mb-12">
        <h1 className="text-4xl font-serif font-bold text-primary mb-4">
          Live Schedule & Timetable
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Plan your journey with precision. View real-time departures and
          typical crowding levels to ensure a smooth ride.
        </p>
      </div>

      <div className="container mx-auto px-4 max-w-5xl">
        {/* Controls */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8 flex flex-col md:flex-row gap-6 justify-between items-center">
          <div className="flex gap-4 w-full md:w-auto">
            <select
              value={selectedRoute}
              onChange={(e) => setSelectedRoute(e.target.value)}
              className="bg-gray-100 border-none rounded-lg px-4 py-3 font-semibold text-gray-700 focus:ring-2 focus:ring-accent w-full md:w-64"
            >
              <option value="heritage">The Heritage Route</option>
              <option value="tech">The Tech Corridor</option>
              <option value="coastal">The Coastal Breeze</option>
            </select>
            <select
              value={selectedDay}
              onChange={(e) => setSelectedDay(e.target.value)}
              className="bg-gray-100 border-none rounded-lg px-4 py-3 font-semibold text-gray-700 focus:ring-2 focus:ring-accent w-full md:w-48"
            >
              <option value="weekday">Weekday (Mon-Fri)</option>
              <option value="weekend">Weekend (Sat-Sun)</option>
            </select>
          </div>
          <div className="text-sm text-gray-500 flex items-center">
            <span className="w-3 h-3 bg-green-500 rounded-full mr-2"></span> On
            Time
            <span className="w-3 h-3 bg-yellow-500 rounded-full mr-2 ml-4"></span>{" "}
            Busy
            <span className="w-3 h-3 bg-red-500 rounded-full mr-2 ml-4"></span>{" "}
            Peak
          </div>
        </div>

        {/* Schedule Table */}
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100">
          <div className="bg-primary text-white p-6 flex justify-between items-center">
            <h3 className="text-xl font-bold flex items-center">
              <Clock className="mr-2" /> Departures from City Center
            </h3>
            <span className="text-white/70 text-sm">Updated 2 mins ago</span>
          </div>
          <div className="divide-y divide-gray-100">
            {currentSchedule.map((slot, index) => (
              <div
                key={index}
                className="p-6 flex justify-between items-center hover:bg-gray-50 transition-colors"
              >
                <div>
                  <span className="text-2xl font-bold text-gray-800">
                    {slot.time}
                  </span>
                  <span className="ml-4 text-sm text-gray-500">
                    Bus #LCR-{200 + index}
                  </span>
                </div>
                <div className="flex items-center">
                  <span
                    className={`px-4 py-1 rounded-full text-sm font-semibold 
                                        ${
                                          slot.status === "Peak"
                                            ? "bg-red-100 text-red-600"
                                            : slot.status === "Busy"
                                              ? "bg-yellow-100 text-yellow-700"
                                              : "bg-green-100 text-green-700"
                                        }`}
                  >
                    {slot.status}
                  </span>
                  <button className="ml-6 text-accent hover:text-accent-hover">
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Tips Section */}
        <div className="mt-12 bg-accent/5 border border-accent/20 rounded-2xl p-8 flex items-start gap-4">
          <AlertCircle className="w-8 h-8 text-accent shrink-0 mt-1" />
          <div>
            <h4 className="text-lg font-bold text-primary mb-2">
              Beat the Rush: Pro Tips
            </h4>
            <ul className="text-gray-700 space-y-2 list-disc list-inside">
              <li>
                Travel between <strong>10:00 AM - 4:00 PM</strong> for the most
                relaxed experience.
              </li>
              <li>
                Use the "Live Tracking" feature on the dashboard to see
                real-time bus locations.
              </li>
              <li>
                Fridays evenings are exceptionally busy on the Tech Corridor;
                pre-booking is recommended.
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SchedulePage;
