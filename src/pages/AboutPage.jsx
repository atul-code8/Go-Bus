import {
  Award,
  Heart,
  Share2,
  MessageCircle,
  Instagram,
  Twitter,
  Facebook,
} from "lucide-react";

const AboutPage = () => {
  return (
    <div className="flex flex-col min-h-screen bg-white pt-24 pb-20">
      {/* Hero / Story */}
      <div className="container mx-auto px-4 mb-20">
        <div className="flex flex-col md:flex-row items-center gap-12">
          <div className="md:w-1/2">
            <span className="text-accent font-bold tracking-widest uppercase text-sm">
              About Us
            </span>
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-primary mt-2 mb-6">
              More Than Just a Ride. It's a Movement.
            </h1>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              Founded in 2020, LuxuryCityRide began with a simple observation:
              urban commuting was efficient but exhausting. We set out to change
              that. By combining the reliability of public transport with the
              luxury of a private chauffeur service, we created a new category
              of travel.
            </p>
            <div className="flex gap-4">
              <div className="text-center px-6 py-4 bg-gray-50 rounded-lg">
                <span className="block text-3xl font-bold text-primary">
                  5M+
                </span>
                <span className="text-gray-500 text-sm">Happy Riders</span>
              </div>
              <div className="text-center px-6 py-4 bg-gray-50 rounded-lg">
                <span className="block text-3xl font-bold text-primary">
                  50+
                </span>
                <span className="text-gray-500 text-sm">Luxury Buses</span>
              </div>
            </div>
          </div>
          <div className="md:w-1/2">
            <img
              src="https://images.unsplash.com/photo-1557223562-6c77ef16210f?q=80&w=2070&auto=format&fit=crop"
              alt="Our Team"
              className="rounded-2xl shadow-xl"
            />
          </div>
        </div>
      </div>

      {/* Community Blog */}
      <div className="bg-gray-50 py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-serif font-bold text-center text-primary mb-12">
            Community & News
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Blog 1 */}
            <div className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all">
              <img
                src="https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=2070&auto=format&fit=crop"
                alt="Commute Tips"
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <span className="text-accent text-xs font-bold uppercase">
                  Tips & Tricks
                </span>
                <h3 className="text-xl font-bold text-gray-800 mt-2 mb-3">
                  Top 5 Tips for a Stress-Free Commute
                </h3>
                <p className="text-gray-600 text-sm mb-4">
                  Discover how to reclaim your morning hours with simple
                  mindfulness exercises you can do on the bus.
                </p>
                <a
                  href="#"
                  className="text-primary font-semibold hover:text-accent"
                >
                  Read More →
                </a>
              </div>
            </div>

            {/* Blog 2 */}
            <div className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all">
              <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1887&auto=format&fit=crop"
                alt="Driver Profile"
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <span className="text-accent text-xs font-bold uppercase">
                  Community Spotlight
                </span>
                <h3 className="text-xl font-bold text-gray-800 mt-2 mb-3">
                  Meet Rajesh: The Hero Behind the Wheel
                </h3>
                <p className="text-gray-600 text-sm mb-4">
                  "Driving isn't just a job for me; it's about ensuring every
                  passenger starts their day with a smile."
                </p>
                <a
                  href="#"
                  className="text-primary font-semibold hover:text-accent"
                >
                  Read More →
                </a>
              </div>
            </div>

            {/* Blog 3 */}
            <div className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all">
              <img
                src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=2070&auto=format&fit=crop"
                alt="Sustainability"
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <span className="text-green-600 text-xs font-bold uppercase">
                  Sustainability
                </span>
                <h3 className="text-xl font-bold text-gray-800 mt-2 mb-3">
                  Going Green: Our Electric Future
                </h3>
                <p className="text-gray-600 text-sm mb-4">
                  We're committing to a 100% electric fleet by 2030. Here's what
                  that means for you and our city.
                </p>
                <a
                  href="#"
                  className="text-primary font-semibold hover:text-accent"
                >
                  Read More →
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Engagement */}
      <div className="container mx-auto px-4 py-20">
        <div className="grid md:grid-cols-2 gap-12">
          {/* Social Media */}
          <div className="bg-linear-to-r from-purple-600 to-indigo-600 rounded-2xl p-8 text-white text-center">
            <Share2 className="w-12 h-12 mx-auto mb-4 opacity-80" />
            <h3 className="text-2xl font-bold mb-4">Join the Conversation</h3>
            <p className="mb-6 opacity-90">
              Share your ride with #LuxuryCityRide and tag a friend for a chance
              to win a free Month Pass!
            </p>
            <div className="flex justify-center gap-6">
              <a href="#" className="hover:text-accent transition-colors">
                <Instagram className="w-8 h-8" />
              </a>
              <a href="#" className="hover:text-accent transition-colors">
                <Twitter className="w-8 h-8" />
              </a>
              <a href="#" className="hover:text-accent transition-colors">
                <Facebook className="w-8 h-8" />
              </a>
            </div>
          </div>

          {/* Feedback */}
          <div className="bg-white border border-gray-200 rounded-2xl p-8 shadow-lg text-center">
            <MessageCircle className="w-12 h-12 mx-auto mb-4 text-accent" />
            <h3 className="text-2xl font-bold text-gray-800 mb-4">
              We Value Your Voice
            </h3>
            <p className="text-gray-600 mb-6">
              Your feedback helps us serve you better. Share your experience
              today.
            </p>
            <button className="bg-white border-2 border-primary text-primary px-8 py-3 rounded-full font-bold hover:bg-primary hover:text-white transition-all">
              Leave a Review
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
