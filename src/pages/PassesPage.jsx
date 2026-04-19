import React from "react";
import { Check, Star, Crown, CreditCard, Gift } from "lucide-react";

const PassesPage = () => {
  return (
    <div className="flex flex-col min-h-screen bg-gray-50 pt-24 pb-20">
      {/* Header */}
      <div className="container mx-auto px-4 mb-16 text-center">
        <span className="text-accent font-bold tracking-widest uppercase text-sm">
          Join the Elite
        </span>
        <h1 className="text-4xl md:text-5xl font-serif font-bold text-primary mt-2">
          Choose Your Travel Companion
        </h1>
        <p className="text-lg text-gray-600 mt-4 max-w-2xl mx-auto">
          Flexible options designed for your lifestyle. Whether you ride daily
          or occasionally, we have a plan that rewards you.
        </p>
      </div>

      {/* Pass Options */}
      <div className="container mx-auto px-4 mb-24">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Daily Pass */}
          <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all border border-gray-100 flex flex-col">
            <div className="mb-4">
              <h3 className="text-xl font-bold text-gray-800">Day Pass</h3>
              <p className="text-gray-500 text-sm">Perfect for tourists</p>
            </div>
            <div className="mb-6">
              <span className="text-4xl font-serif font-bold text-primary">
                ₹299
              </span>
              <span className="text-gray-500">/day</span>
            </div>
            <ul className="space-y-3 mb-8 grow">
              <li className="flex items-center text-sm text-gray-600">
                <Check className="w-4 h-4 text-green-500 mr-2" /> Unlimited
                Rides (24h)
              </li>
              <li className="flex items-center text-sm text-gray-600">
                <Check className="w-4 h-4 text-green-500 mr-2" /> All Routes
                Included
              </li>
              <li className="flex items-center text-sm text-gray-600">
                <Check className="w-4 h-4 text-green-500 mr-2" /> Complimentary
                Water
              </li>
            </ul>
            <button className="w-full py-3 border-2 border-primary text-primary font-bold rounded-lg hover:bg-primary hover:text-white transition-colors">
              Select Plan
            </button>
          </div>

          {/* Weekly Pass */}
          <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all border border-gray-100 flex flex-col">
            <div className="mb-4">
              <h3 className="text-xl font-bold text-gray-800">Weekly Flex</h3>
              <p className="text-gray-500 text-sm">For short stays</p>
            </div>
            <div className="mb-6">
              <span className="text-4xl font-serif font-bold text-primary">
                ₹1,499
              </span>
              <span className="text-gray-500">/week</span>
            </div>
            <ul className="space-y-3 mb-8 grow">
              <li className="flex items-center text-sm text-gray-600">
                <Check className="w-4 h-4 text-green-500 mr-2" /> Unlimited
                Rides (7 Days)
              </li>
              <li className="flex items-center text-sm text-gray-600">
                <Check className="w-4 h-4 text-green-500 mr-2" /> Priority
                Boarding
              </li>
              <li className="flex items-center text-sm text-gray-600">
                <Check className="w-4 h-4 text-green-500 mr-2" /> Free Wi-Fi
                Access
              </li>
            </ul>
            <button className="w-full py-3 border-2 border-primary text-primary font-bold rounded-lg hover:bg-primary hover:text-white transition-colors">
              Select Plan
            </button>
          </div>

          {/* Monthly Pass - Highlighted */}
          <div className="bg-primary text-white rounded-2xl p-8 shadow-2xl hover:shadow-2xl transition-all transform md:-translate-y-4 flex flex-col relative overflow-hidden">
            <div className="absolute top-0 right-0 bg-accent text-white text-xs font-bold px-3 py-1 rounded-bl-lg uppercase tracking-wider">
              Most Popular
            </div>
            <div className="mb-4 relative z-10">
              <h3 className="text-xl font-bold">Monthly Elite</h3>
              <p className="text-white/70 text-sm">The commuter's choice</p>
            </div>
            <div className="mb-6 relative z-10">
              <span className="text-4xl font-serif font-bold">₹4,999</span>
              <span className="text-white/70">/mo</span>
            </div>
            <ul className="space-y-3 mb-8 grow relative z-10">
              <li className="flex items-center text-sm">
                <Check className="w-4 h-4 text-accent mr-2" /> Unlimited Rides
              </li>
              <li className="flex items-center text-sm">
                <Check className="w-4 h-4 text-accent mr-2" /> Seat Reservation
              </li>
              <li className="flex items-center text-sm">
                <Check className="w-4 h-4 text-accent mr-2" /> Guest Pass
                (2/month)
              </li>
              <li className="flex items-center text-sm">
                <Check className="w-4 h-4 text-accent mr-2" /> 2x Loyalty Points
              </li>
            </ul>
            <button className="w-full py-3 bg-accent hover:bg-accent-hover text-white font-bold rounded-lg transition-colors relative z-10 shadow-lg">
              Subscribe Now
            </button>
          </div>

          {/* Annual Pass */}
          <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all border border-gray-100 flex flex-col">
            <div className="mb-4">
              <h3 className="text-xl font-bold text-gray-800">Annual Club</h3>
              <p className="text-gray-500 text-sm">Ultimate prestige</p>
            </div>
            <div className="mb-6">
              <span className="text-4xl font-serif font-bold text-primary">
                ₹49,999
              </span>
              <span className="text-gray-500">/year</span>
            </div>
            <ul className="space-y-3 mb-8 grow">
              <li className="flex items-center text-sm text-gray-600">
                <Check className="w-4 h-4 text-green-500 mr-2" /> All Monthly
                Perks
              </li>
              <li className="flex items-center text-sm text-gray-600">
                <Check className="w-4 h-4 text-green-500 mr-2" /> Airport
                Transfer (4/yr)
              </li>
              <li className="flex items-center text-sm text-gray-600">
                <Check className="w-4 h-4 text-green-500 mr-2" /> Dedicated
                Concierge
              </li>
              <li className="flex items-center text-sm text-gray-600">
                <Check className="w-4 h-4 text-green-500 mr-2" /> Exclusive
                Merchandise
              </li>
            </ul>
            <button className="w-full py-3 border-2 border-primary text-primary font-bold rounded-lg hover:bg-primary hover:text-white transition-colors">
              Select Plan
            </button>
          </div>
        </div>
      </div>

      {/* Subscription Management & Perks */}
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12">
          {/* Management */}
          <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600">
                <CreditCard className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bold text-primary">
                Easy Management
              </h3>
            </div>
            <p className="text-gray-600 mb-6">
              Control your subscription with a single tap. Pause during
              vacations, upgrade instantly, or cancel anytime with no hidden
              fees.
            </p>
            <div className="bg-gray-50 rounded-xl p-4 border border-gray-200">
              <h4 className="font-semibold text-gray-800 mb-2">
                How it works:
              </h4>
              <ol className="list-decimal list-inside space-y-2 text-sm text-gray-600">
                <li>Select your preferred pass.</li>
                <li>Link your payment method for auto-renewal.</li>
                <li>Manage everything from your User Dashboard.</li>
              </ol>
            </div>
          </div>

          {/* Perks */}
          <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center text-purple-600">
                <Gift className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bold text-primary">
                Exclusive Perks
              </h3>
            </div>
            <p className="text-gray-600 mb-6">
              Being a member is more than just riding. Earn points with every
              trip and redeem them for rewards.
            </p>
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center gap-2">
                <Star className="w-5 h-5 text-yellow-400" />
                <span className="text-sm font-semibold text-gray-700">
                  Loyalty Points
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Crown className="w-5 h-5 text-yellow-400" />
                <span className="text-sm font-semibold text-gray-700">
                  Lounge Access
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Gift className="w-5 h-5 text-yellow-400" />
                <span className="text-sm font-semibold text-gray-700">
                  Referral Bonus
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Star className="w-5 h-5 text-yellow-400" />
                <span className="text-sm font-semibold text-gray-700">
                  Partner Discounts
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PassesPage;
