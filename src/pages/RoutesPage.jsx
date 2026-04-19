import React from "react";
import {
  MapPin,
  Wifi,
  BatteryCharging,
  Snowflake,
  Coffee,
  Music,
} from "lucide-react";

const RoutesPage = () => {
  return (
    <div className="flex flex-col min-h-screen bg-gray-50 pt-24 pb-20">
      {/* Header */}
      <div className="container mx-auto px-4 mb-16 text-center">
        <span className="text-accent font-bold tracking-widest uppercase text-sm">
          Discover the City
        </span>
        <h1 className="text-4xl md:text-5xl font-serif font-bold text-primary mt-2">
          Curated Routes for Every Traveler
        </h1>
        <p className="text-lg text-gray-600 mt-4 max-w-2xl mx-auto">
          Whether you're a daily commuter or a weekend explorer, our routes are
          designed to offer the most scenic and efficient travel experience.
        </p>
      </div>

      {/* Popular Routes */}
      <div className="container mx-auto px-4 mb-24">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Route 1 */}
          <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all group">
            <div className="h-64 overflow-hidden relative">
              <img
                src="/story-image.png"
                alt="Heritage Route"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute top-4 right-4 bg-accent text-white px-3 py-1 rounded-full text-sm font-semibold">
                Best Seller
              </div>
            </div>
            <div className="p-8">
              <h3 className="text-2xl font-serif font-bold text-primary mb-2">
                The Heritage Route
              </h3>
              <p className="text-gray-500 text-sm mb-4 flex items-center">
                <MapPin className="w-4 h-4 mr-1" /> Old Fort • City Palace •
                Museum District
              </p>
              <p className="text-gray-600 mb-6">
                A scenic ride through the heart of the city's history.
                Experience the architectural marvels and chaotic charm of the
                old quarters from the comfort of our panoramic windows.
              </p>
              <div className="flex justify-between items-center border-t pt-4 text-sm text-gray-500">
                <span>1h 45m Duration</span>
                <span>Every 30 mins</span>
              </div>
            </div>
          </div>

          {/* Route 2 */}
          <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all group">
            <div className="h-64 overflow-hidden relative">
              <img
                src="https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?q=80&w=2070&auto=format&fit=crop"
                alt="Tech Corridor"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute top-4 right-4 bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                Express
              </div>
            </div>
            <div className="p-8">
              <h3 className="text-2xl font-serif font-bold text-primary mb-2">
                The Tech Corridor
              </h3>
              <p className="text-gray-500 text-sm mb-4 flex items-center">
                <MapPin className="w-4 h-4 mr-1" /> Cyber Hub • Financial
                District • Smart City
              </p>
              <p className="text-gray-600 mb-6">
                The lifeline for professionals. High-speed connectivity, minimal
                stops, and silence zones designed for those who need to work on
                the go.
              </p>
              <div className="flex justify-between items-center border-t pt-4 text-sm text-gray-500">
                <span>55m Duration</span>
                <span>Every 15 mins</span>
              </div>
            </div>
          </div>

          {/* Route 3 */}
          <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all group">
            <div className="h-64 overflow-hidden relative">
              <img
                src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=2021&auto=format&fit=crop"
                alt="Coastal Breeze"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
            </div>
            <div className="p-8">
              <h3 className="text-2xl font-serif font-bold text-primary mb-2">
                The Coastal Breeze
              </h3>
              <p className="text-gray-500 text-sm mb-4 flex items-center">
                <MapPin className="w-4 h-4 mr-1" /> Marina Bay • Lighthouse
                Point • Beachside
              </p>
              <p className="text-gray-600 mb-6">
                Unwind with breathtaking ocean views. This route hugs the
                coastline, offering a tranquil escape from the urban hustle.
                perfect for evenings.
              </p>
              <div className="flex justify-between items-center border-t pt-4 text-sm text-gray-500">
                <span>1h 15m Duration</span>
                <span>Every 45 mins</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Amenities Section */}
      <div className="bg-primary text-white py-20">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row gap-12 items-center">
            <div className="md:w-1/2">
              <span className="text-accent font-bold tracking-widest uppercase text-sm">
                Onboard Experience
              </span>
              <h2 className="text-4xl font-serif font-bold mt-2 mb-6">
                Travel in Unmatched Comfort
              </h2>
              <p className="text-gray-300 text-lg mb-8 leading-relaxed">
                Our fleet isn't just a mode of transport; it's a mobile lounge.
                We've thoughtfully curated every detail to ensure you arrive
                refreshed.
              </p>

              <div className="grid grid-cols-2 gap-6">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-white/10 rounded-lg">
                    <Wifi className="w-5 h-5 text-accent" />
                  </div>
                  <span>High-Speed Wi-Fi</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-white/10 rounded-lg">
                    <BatteryCharging className="w-5 h-5 text-accent" />
                  </div>
                  <span>USB Charging Ports</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-white/10 rounded-lg">
                    <Snowflake className="w-5 h-5 text-accent" />
                  </div>
                  <span>Climate Control</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-white/10 rounded-lg">
                    <Coffee className="w-5 h-5 text-accent" />
                  </div>
                  <span>Beverage Service</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-white/10 rounded-lg">
                    <Music className="w-5 h-5 text-accent" />
                  </div>
                  <span>Quiet Zones</span>
                </div>
              </div>
            </div>
            <div className="md:w-1/2 relative">
              <div className="absolute inset-0 bg-accent rounded-2xl transform rotate-3 translate-x-2 translate-y-2 opacity-50"></div>
              <img
                src="/inside-image.png"
                alt="Amenities"
                className="rounded-2xl shadow-2xl relative z-10 w-full"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RoutesPage;
