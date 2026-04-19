import React, { useState } from "react";
import {
  CreditCard,
  ShieldCheck,
  Lock,
  Bus,
  Calendar,
  MapPin,
  CheckCircle,
} from "lucide-react";

const BookingPage = () => {
  const [step, setStep] = useState(1);

  return (
    <div className="flex flex-col min-h-screen bg-gray-50 pt-24 pb-20">
      <div className="container mx-auto px-4 text-center mb-12">
        <h1 className="text-4xl font-serif font-bold text-primary mb-4">
          Book Your Exclusive Ride
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Seamless, secure, and instant. Your next luxury experience is just a
          click away.
        </p>
      </div>

      <div className="container mx-auto px-4 max-w-4xl">
        {/* Progress Indicators */}
        <div className="flex justify-between mb-12 relative">
          <div className="absolute top-1/2 left-0 w-full h-1 bg-gray-200 -z-10 transform -translate-y-1/2"></div>
          <div
            className={`flex flex-col items-center gap-2 ${step >= 1 ? "text-accent" : "text-gray-400"}`}
          >
            <div
              className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-white transition-colors ${step >= 1 ? "bg-accent" : "bg-gray-300"}`}
            >
              1
            </div>
            <span className="text-sm font-semibold">Select Route</span>
          </div>
          <div
            className={`flex flex-col items-center gap-2 ${step >= 2 ? "text-accent" : "text-gray-400"}`}
          >
            <div
              className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-white transition-colors ${step >= 2 ? "bg-accent" : "bg-gray-300"}`}
            >
              2
            </div>
            <span className="text-sm font-semibold">Choose Seat</span>
          </div>
          <div
            className={`flex flex-col items-center gap-2 ${step >= 3 ? "text-accent" : "text-gray-400"}`}
          >
            <div
              className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-white transition-colors ${step >= 3 ? "bg-accent" : "bg-gray-300"}`}
            >
              3
            </div>
            <span className="text-sm font-semibold">Payment</span>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-xl overflow-hidden flex flex-col md:flex-row">
          {/* Booking Form (Mock) */}
          <div className="p-8 md:w-2/3 border-r border-gray-100">
            {step === 1 && (
              <div className="space-y-6 animate-fade-in">
                <h3 className="text-2xl font-bold text-primary mb-6">
                  Plan Your Trip
                </h3>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    From
                  </label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input
                      type="text"
                      className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-accent outline-none"
                      placeholder="Enter pickup location"
                      defaultValue="City Center"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    To
                  </label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input
                      type="text"
                      className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-accent outline-none"
                      placeholder="Enter destination"
                      defaultValue="Tech Park, Sector 5"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Date
                    </label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                      <input
                        type="date"
                        className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-accent outline-none"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Passengers
                    </label>
                    <select className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-accent outline-none">
                      <option>1 Adult</option>
                      <option>2 Adults</option>
                    </select>
                  </div>
                </div>
                <button
                  onClick={() => setStep(2)}
                  className="w-full bg-primary text-white py-4 rounded-lg font-bold hover:bg-primary-light transition-colors shadow-lg"
                >
                  Search Buses
                </button>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-6 animate-fade-in">
                <h3 className="text-2xl font-bold text-primary mb-6">
                  Select a Seat
                </h3>
                <div className="bg-gray-100 p-8 rounded-xl flex justify-center">
                  {/* Mock Bus Layout */}
                  <div className="grid grid-cols-4 gap-4">
                    {[...Array(8)].map((_, i) => (
                      <React.Fragment key={i}>
                        <div
                          className={`w-10 h-10 rounded border-2 flex items-center justify-center cursor-pointer ${i === 2 ? "bg-accent text-white border-accent" : i === 5 ? "bg-gray-300 border-gray-300 cursor-not-allowed" : "bg-white border-gray-300 hover:border-accent"}`}
                        >
                          {i + 1}
                        </div>
                        {i % 2 !== 0 && i % 4 !== 3 && (
                          <div className="w-4"></div>
                        )}{" "}
                        {/* Aisle */}
                      </React.Fragment>
                    ))}
                  </div>
                </div>
                <div className="flex justify-between items-center text-sm text-gray-600">
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-white border border-gray-300 rounded"></div>{" "}
                    Available
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-accent rounded"></div> Selected
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-gray-300 rounded"></div> Booked
                  </div>
                </div>
                <button
                  onClick={() => setStep(3)}
                  className="w-full bg-primary text-white py-4 rounded-lg font-bold hover:bg-primary-light transition-colors shadow-lg"
                >
                  Proceed to Pay
                </button>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-6 animate-fade-in">
                <h3 className="text-2xl font-bold text-primary mb-6">
                  Secure Checkout
                </h3>

                <div className="bg-green-50 border border-green-200 p-4 rounded-lg flex items-start gap-3">
                  <ShieldCheck className="w-6 h-6 text-green-600 shrink-0" />
                  <div>
                    <h4 className="font-bold text-green-800 text-sm">
                      Bank-Grade Security
                    </h4>
                    <p className="text-green-700 text-xs mt-1">
                      We use 256-bit encryption to protect your financial data.
                      Your peace of mind is our priority.
                    </p>
                  </div>
                </div>

                <div className="space-y-4">
                  <button className="w-full flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:border-accent transition-colors bg-white">
                    <div className="flex items-center gap-3">
                      <CreditCard className="w-5 h-5 text-gray-500" />
                      <span className="font-medium">Credit / Debit Card</span>
                    </div>
                    <div className="flex gap-2">
                      <div className="w-8 h-5 bg-gray-200 rounded"></div>
                      <div className="w-8 h-5 bg-gray-200 rounded"></div>
                    </div>
                  </button>
                  <button className="w-full flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:border-accent transition-colors bg-white">
                    <div className="flex items-center gap-3">
                      <Lock className="w-5 h-5 text-gray-500" />
                      <span className="font-medium">UPI / Wallets</span>
                    </div>
                    <span className="text-xs bg-accent/10 text-accent px-2 py-1 rounded">
                      Fastest
                    </span>
                  </button>
                </div>

                <button
                  onClick={() => alert("Booking Confirmed! (Mock)")}
                  className="w-full bg-green-600 text-white py-4 rounded-lg font-bold hover:bg-green-700 transition-colors shadow-lg flex items-center justify-center gap-2"
                >
                  <Lock className="w-4 h-4" /> Pay ₹299 Securely
                </button>
              </div>
            )}
          </div>

          {/* Summary */}
          <div className="p-8 md:w-1/3 bg-gray-50 flex flex-col justify-between">
            <div>
              <h4 className="text-lg font-bold text-gray-800 mb-6">
                Trip Summary
              </h4>
              <div className="space-y-4 relative">
                {/* Connector line */}
                <div className="absolute left-[7px] top-2 bottom-6 w-0.5 bg-gray-300"></div>

                <div className="flex items-start gap-4 relative z-10">
                  <div className="w-4 h-4 rounded-full bg-accent border-2 border-white shadow-sm mt-1"></div>
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wide">
                      Pickup
                    </p>
                    <p className="font-semibold text-gray-800">City Center</p>
                    <p className="text-sm text-gray-500">09:00 AM</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 relative z-10">
                  <div className="w-4 h-4 rounded-full bg-primary border-2 border-white shadow-sm mt-1"></div>
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wide">
                      Dropoff
                    </p>
                    <p className="font-semibold text-gray-800">Tech Park</p>
                    <p className="text-sm text-gray-500">09:55 AM</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-8 border-t border-gray-200">
                <div className="flex justify-between mb-2 text-gray-600">
                  <span>Ticket (1x Adult)</span>
                  <span>₹250</span>
                </div>
                <div className="flex justify-between mb-2 text-gray-600">
                  <span>Taxes & Fees</span>
                  <span>₹49</span>
                </div>
                <div className="flex justify-between mt-4 text-lg font-bold text-primary">
                  <span>Total</span>
                  <span>₹299</span>
                </div>
              </div>
            </div>

            <div className="mt-8 bg-blue-50 p-4 rounded-lg flex items-center gap-3">
              <CheckCircle className="w-5 h-5 text-blue-600 shrink-0" />
              <p className="text-xs text-blue-800">
                Free cancellation up to 4 hours before departure.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingPage;
