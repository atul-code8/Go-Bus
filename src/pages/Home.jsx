import { Link } from "react-router";
import { Wifi, Clock, Shield, Award, Users, MapPin } from "lucide-react";

const Home = () => {
  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative h-screen min-h-[600px] flex items-center justify-center bg-[url('/bg-image.png')] bg-cover bg-center text-white">
        <div className="absolute inset-0 bg-black/40" />
        <div className="container mx-auto px-4 z-10 text-center">
          <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6 tracking-tight">
            Elevate Your Journey
          </h1>
          <p className="text-xl md:text-2xl mb-10 font-light max-w-3xl mx-auto text-gray-100">
            Where Every Ride Feels Like First Class. Experience the perfect
            blend of luxury, convenience, and community on your daily commute.
          </p>
          <div className="flex flex-col md:flex-row gap-6 justify-center items-center">
            <Link
              to="/routes"
              className="bg-accent hover:bg-accent-hover text-white px-8 py-4 rounded-full font-semibold text-lg transition-all transform hover:scale-105 shadow-xl hover:shadow-2xl"
            >
              Explore Routes
            </Link>
            <Link
              to="/passes"
              className="bg-white/10 backdrop-blur-md hover:bg-white/20 border border-white/30 text-white px-8 py-4 rounded-full font-semibold text-lg transition-all hover:scale-105"
            >
              Book a Pass
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us? - Narrative Features */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <span className="text-accent font-bold tracking-widest uppercase text-sm">
              The Experience
            </span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mt-2">
              Why Choose LuxuryCityRide?
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-12 max-w-6xl mx-auto">
            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow border-b-4 border-accent group">
              <div className="w-14 h-14 bg-accent/10 rounded-full flex items-center justify-center mb-6 group-hover:bg-accent group-hover:text-white transition-colors text-accent">
                <Wifi className="w-7 h-7" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-800">
                Connected & Productive
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Turn travel time into productive time with our high-speed
                complimentary Wi-Fi and individual charging ports at every seat.
                Whether you're catching up on work or streaming your favorite
                show, stay connected throughout your journey.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow border-b-4 border-accent group">
              <div className="w-14 h-14 bg-accent/10 rounded-full flex items-center justify-center mb-6 group-hover:bg-accent group-hover:text-white transition-colors text-accent">
                <Shield className="w-7 h-7" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-800">
                Safety First, Always
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Your safety is our obsession. With real-time GPS tracking, 24/7
                CCTV monitoring, and strictly verified professional drivers, you
                can relax knowing you are in safe hands every mile of the way.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow border-b-4 border-accent group">
              <div className="w-14 h-14 bg-accent/10 rounded-full flex items-center justify-center mb-6 group-hover:bg-accent group-hover:text-white transition-colors text-accent">
                <Clock className="w-7 h-7" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-800">
                Reliably On Time
              </h3>
              <p className="text-gray-600 leading-relaxed">
                We respect your time. Our optimized route planning and live
                traffic integration ensure punctual departures and arrivals. Say
                goodbye to uncertainty and hello to a schedule you can trust.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Journey So Far */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center gap-16">
            <div className="md:w-1/2">
              <img
                src="https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?q=80&w=2069&auto=format&fit=crop"
                alt="Luxury Bus Interior"
                className="rounded-2xl shadow-2xl transform -rotate-2 hover:rotate-0 transition-transform duration-500"
              />
            </div>
            <div className="md:w-1/2">
              <span className="text-accent font-bold tracking-widest uppercase text-sm">
                Our Story
              </span>
              <h2 className="text-4xl font-serif font-bold text-primary mt-2 mb-6">
                Redefining Urban Mobility Since 2020
              </h2>
              <div className="space-y-6 text-lg text-gray-600 leading-relaxed">
                <p>
                  It started with a simple idea:{" "}
                  <strong>
                    Why can't daily commuting be something to look forward to?
                  </strong>
                </p>
                <p>
                  LuxuryCityRide was born out of a desire to bridge the gap
                  between private comfort and public convenience. From a single
                  route in 2020 to a network connecting the entire city today,
                  our journey has been fueled by the trust of thousands of daily
                  commuters.
                </p>
                <p>
                  Our mission remains unchanged—to provide a travel experience
                  that is safe, sustainable, and undeniably sophisticated. We
                  aren't just moving people; we're moving the city forward.
                </p>
                <Link
                  to="/about"
                  className="inline-flex items-center text-accent font-semibold hover:text-accent-hover mt-4"
                >
                  Read Full Story <Award className="ml-2 w-5 h-5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Customer Stories */}
      <section className="py-24 bg-primary text-white relative">
        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-10 pointer-events-none">
          <div className="absolute top-10 left-10 w-64 h-64 rounded-full bg-accent blur-3xl"></div>
          <div className="absolute bottom-10 right-10 w-96 h-96 rounded-full bg-blue-500 blur-3xl"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold">
              Stories from Our Community
            </h2>
            <p className="text-gray-300 mt-4 text-lg">
              Don't just take our word for it.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white/10 backdrop-blur-md p-8 rounded-2xl border border-white/10">
              <div className="flex text-yellow-400 mb-4">
                {[...Array(5)].map((_, i) => (
                  <span key={i}>★</span>
                ))}
              </div>
              <p className="text-gray-200 text-lg italic mb-6">
                "I used to dread my morning commute. Now, I use the time to read
                and relax. The Wi-Fi is faster than my home network!"
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gray-300 rounded-full overflow-hidden">
                  <img
                    src="https://randomuser.me/api/portraits/women/44.jpg"
                    alt="Priya S."
                  />
                </div>
                <div>
                  <h4 className="font-bold">Priya Sharma</h4>
                  <span className="text-sm text-gray-400">
                    Software Engineer
                  </span>
                </div>
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-md p-8 rounded-2xl border border-white/10">
              <div className="flex text-yellow-400 mb-4">
                {[...Array(5)].map((_, i) => (
                  <span key={i}>★</span>
                ))}
              </div>
              <p className="text-gray-200 text-lg italic mb-6">
                "The Monthly Pass is a game changer. Unlimited comfort for less
                than what I was paying for cabs. Highly simplified my
                budgeting."
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gray-300 rounded-full overflow-hidden">
                  <img
                    src="https://randomuser.me/api/portraits/men/32.jpg"
                    alt="Rahul K."
                  />
                </div>
                <div>
                  <h4 className="font-bold">Rahul Khanna</h4>
                  <span className="text-sm text-gray-400">
                    Financial Analyst
                  </span>
                </div>
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-md p-8 rounded-2xl border border-white/10">
              <div className="flex text-yellow-400 mb-4">
                {[...Array(5)].map((_, i) => (
                  <span key={i}>★</span>
                ))}
              </div>
              <p className="text-gray-200 text-lg italic mb-6">
                "Safe, clean, and always on time. As a woman traveling alone
                often, I feel completely secure with their tracking and verified
                staff."
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gray-300 rounded-full overflow-hidden">
                  <img
                    src="https://randomuser.me/api/portraits/women/68.jpg"
                    alt="Anjali D."
                  />
                </div>
                <div>
                  <h4 className="font-bold">Anjali Desai</h4>
                  <span className="text-sm text-gray-400">Student</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
