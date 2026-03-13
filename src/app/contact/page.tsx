"use client";

import { useState, FormEvent } from "react";
import SectionHeading from "@/components/SectionHeading";

const contactInfo = [
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    title: "Address",
    details: ["Bangudi, Kakinada", "East Godavari, Andhra Pradesh", "Pin: 533001"],
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
      </svg>
    ),
    title: "Phone",
    details: ["+91 96669 63799"],
    links: ["tel:+919666963799"],
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    title: "Email",
    details: ["support@hotelprimenest.in"],
    links: ["mailto:support@hotelprimenest.in"],
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: "Working Hours",
    details: ["Check-in: 12:00 PM", "Check-out: 11:00 AM", "Reception: 24/7"],
  },
];

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    roomType: "",
    checkIn: "",
    checkOut: "",
    guests: "1",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    // In production, this would send to an API endpoint
    console.log("Booking inquiry:", formData);
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  return (
    <>
      {/* Hero */}
      <section className="relative pt-36 pb-20 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundColor: "#1a1a2e" }}
        />
        <div className="hero-overlay absolute inset-0" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold font-[family-name:var(--font-playfair)] text-white mb-4">
            Contact <span className="text-gradient-gold">Us</span>
          </h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Get in touch with Hotel Prime Nest for bookings, inquiries, or any assistance.
            We&apos;re here to help 24/7.
          </p>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
            {contactInfo.map((info) => (
              <div
                key={info.title}
                className="bg-white rounded-2xl overflow-hidden shadow-lg border border-gray-100 card-hover"
              >
                <div className="flex flex-col items-center text-center p-6 md:p-8">
                  <div className="w-14 h-14 bg-[#f5e6c8] rounded-2xl flex items-center justify-center mb-5 text-[#b8860b] shrink-0">
                    {info.icon}
                  </div>
                  <h3 className="text-lg font-bold font-[family-name:var(--font-playfair)] text-[#1a1a2e] mb-4">
                    {info.title}
                  </h3>
                  <div className="space-y-1">
                  {info.details.map((detail, i) => (
                    <p key={detail}>
                      {info.links?.[i] ? (
                        <a
                          href={info.links[i]}
                          className="text-gray-600 hover:text-[#b8860b] transition-colors text-sm"
                        >
                          {detail}
                        </a>
                      ) : (
                        <span className="text-gray-600 text-sm">{detail}</span>
                      )}
                    </p>
                  ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Booking Form & Map */}
      <section id="booking" className="section-padding bg-gradient-gold">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            subtitle="Book Now"
            title="Make a Reservation"
            description="Fill in the form below and our team will get back to you within 30 minutes with confirmation and best available rates."
          />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14">
            {/* Form */}
            <div className="bg-white rounded-2xl p-7 md:p-10 shadow-xl">
              {isSubmitted ? (
                <div className="text-center py-12">
                  <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-10 h-10 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold font-[family-name:var(--font-playfair)] text-[#1a1a2e] mb-2">
                    Inquiry Received!
                  </h3>
                  <p className="text-gray-600">
                    Thank you for choosing Hotel Prime Nest. Our team will contact you shortly
                    to confirm your booking.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-[#1a1a2e] mb-1">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[#b8860b] focus:ring-2 focus:ring-[#b8860b]/20 outline-none transition-all text-sm"
                        placeholder="Enter your name"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-[#1a1a2e] mb-1">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        id="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[#b8860b] focus:ring-2 focus:ring-[#b8860b]/20 outline-none transition-all text-sm"
                        placeholder="your@email.com"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-[#1a1a2e] mb-1">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[#b8860b] focus:ring-2 focus:ring-[#b8860b]/20 outline-none transition-all text-sm"
                        placeholder="+91 XXXXX XXXXX"
                      />
                    </div>
                    <div>
                      <label htmlFor="roomType" className="block text-sm font-medium text-[#1a1a2e] mb-1">
                        Room Type *
                      </label>
                      <select
                        id="roomType"
                        required
                        value={formData.roomType}
                        onChange={(e) => setFormData({ ...formData, roomType: e.target.value })}
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[#b8860b] focus:ring-2 focus:ring-[#b8860b]/20 outline-none transition-all text-sm bg-white"
                      >
                        <option value="">Select Room Type</option>
                        <option value="luxury-ac-suite">Luxury AC Suite - ₹2,999/night</option>
                        <option value="deluxe-ac">Deluxe AC Room - ₹1,999/night</option>
                        <option value="standard-ac">Standard AC Room - ₹1,499/night</option>
                        <option value="premium-non-ac">Premium Non-AC Room - ₹999/night</option>
                        <option value="standard-non-ac">Standard Non-AC Room - ₹699/night</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                    <div>
                      <label htmlFor="checkIn" className="block text-sm font-medium text-[#1a1a2e] mb-1">
                        Check-in Date *
                      </label>
                      <input
                        type="date"
                        id="checkIn"
                        required
                        value={formData.checkIn}
                        onChange={(e) => setFormData({ ...formData, checkIn: e.target.value })}
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[#b8860b] focus:ring-2 focus:ring-[#b8860b]/20 outline-none transition-all text-sm"
                      />
                    </div>
                    <div>
                      <label htmlFor="checkOut" className="block text-sm font-medium text-[#1a1a2e] mb-1">
                        Check-out Date *
                      </label>
                      <input
                        type="date"
                        id="checkOut"
                        required
                        value={formData.checkOut}
                        onChange={(e) => setFormData({ ...formData, checkOut: e.target.value })}
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[#b8860b] focus:ring-2 focus:ring-[#b8860b]/20 outline-none transition-all text-sm"
                      />
                    </div>
                    <div>
                      <label htmlFor="guests" className="block text-sm font-medium text-[#1a1a2e] mb-1">
                        Guests
                      </label>
                      <select
                        id="guests"
                        value={formData.guests}
                        onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[#b8860b] focus:ring-2 focus:ring-[#b8860b]/20 outline-none transition-all text-sm bg-white"
                      >
                        <option value="1">1 Guest</option>
                        <option value="2">2 Guests</option>
                        <option value="3">3 Guests</option>
                        <option value="4">4 Guests</option>
                        <option value="5+">5+ Guests</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-[#1a1a2e] mb-1">
                      Special Requests
                    </label>
                    <textarea
                      id="message"
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[#b8860b] focus:ring-2 focus:ring-[#b8860b]/20 outline-none transition-all text-sm resize-none"
                      placeholder="Any special requests or requirements..."
                    />
                  </div>

                  <button type="submit" className="btn-primary w-full text-center text-base py-3">
                    Send Booking Inquiry
                  </button>
                  <p className="text-gray-500 text-xs text-center">
                    We&apos;ll confirm your booking within 30 minutes via phone/email.
                  </p>
                </form>
              )}
            </div>

            {/* Map */}
            <div className="space-y-6">
              <div className="rounded-2xl overflow-hidden shadow-xl h-[400px] bg-gray-200">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d61184.37440734!2d82.20!3d16.98!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a37a0a9a1ebae03%3A0x4ad4e1f5c5fa4cd7!2sKakinada%2C%20Andhra%20Pradesh!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Hotel Prime Nest Kakinada Location Map"
                />
              </div>

              {/* Quick Contact */}
              <div className="bg-white rounded-2xl p-6 shadow-lg">
                <h3 className="text-xl font-bold font-[family-name:var(--font-playfair)] text-[#1a1a2e] mb-4">
                  Quick Contact
                </h3>
                <div className="space-y-3">
                  <a
                    href="tel:+919666963799"
                    className="flex items-center gap-3 p-3 rounded-lg bg-[#f5e6c8]/50 hover:bg-[#f5e6c8] transition-colors"
                  >
                    <span className="text-2xl">📞</span>
                    <div>
                      <p className="font-semibold text-[#1a1a2e] text-sm">Call Us</p>
                      <p className="text-[#b8860b] text-sm">+91 96669 63799</p>
                    </div>
                  </a>
                  <a
                    href="https://wa.me/919666963799?text=Hi%2C%20I%20would%20like%20to%20book%20a%20room%20at%20Hotel%20Prime%20Nest%20Kakinada"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-3 rounded-lg bg-green-50 hover:bg-green-100 transition-colors"
                  >
                    <span className="text-2xl">💬</span>
                    <div>
                      <p className="font-semibold text-[#1a1a2e] text-sm">WhatsApp</p>
                      <p className="text-green-600 text-sm">Chat with us instantly</p>
                    </div>
                  </a>
                  <a
                    href="mailto:support@hotelprimenest.in"
                    className="flex items-center gap-3 p-3 rounded-lg bg-blue-50 hover:bg-blue-100 transition-colors"
                  >
                    <span className="text-2xl">✉️</span>
                    <div>
                      <p className="font-semibold text-[#1a1a2e] text-sm">Email</p>
                      <p className="text-blue-600 text-sm">support@hotelprimenest.in</p>
                    </div>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-padding">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            subtitle="FAQ"
            title="Frequently Asked Questions"
            description="Find answers to common questions about Hotel Prime Nest Kakinada."
          />
          <div className="space-y-5">
            {[
              {
                q: "What are the check-in and check-out times?",
                a: "Check-in time is 12:00 PM (noon) and check-out time is 11:00 AM. Early check-in and late check-out are subject to availability and may incur additional charges.",
              },
              {
                q: "Do you offer free parking?",
                a: "Yes, we provide complimentary secure parking for all our guests. Two-wheeler and four-wheeler parking is available.",
              },
              {
                q: "Is WiFi available in all rooms?",
                a: "Yes, complimentary high-speed WiFi is available in all rooms and common areas of the hotel.",
              },
              {
                q: "Do you serve food in the hotel?",
                a: "Yes, we offer 24/7 room service with a variety of local Andhra cuisine and multi-cuisine options. We can also arrange special meals on request.",
              },
              {
                q: "How far is the hotel from Kakinada Railway Station?",
                a: "Hotel Prime Nest is located just 1 km from Kakinada Town Railway Station, making it one of the most conveniently located hotels in Kakinada.",
              },
              {
                q: "Can I cancel my booking?",
                a: "Yes, free cancellation is available up to 24 hours before check-in. Please contact our reception for cancellation and refund policies.",
              },
              {
                q: "Do you accept online payments?",
                a: "Yes, we accept all major credit/debit cards, UPI payments (GPay, PhonePe, Paytm), net banking, and cash payments.",
              },
              {
                q: "Is the hotel suitable for families with children?",
                a: "Absolutely! Hotel Prime Nest is very family-friendly. We offer spacious family rooms and can arrange extra beds/cribs for children. Children below 5 years stay free.",
              },
            ].map((faq) => (
              <div
                key={faq.q}
                className="bg-white rounded-xl p-6 md:p-7 shadow-sm border border-gray-100"
              >
                <h3 className="font-bold text-[#1a1a2e] mb-3 flex items-start gap-2">
                  <span className="text-[#b8860b] shrink-0">Q:</span>
                  {faq.q}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed pl-6">
                  <span className="text-[#b8860b] font-semibold">A:</span> {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
