import { Metadata } from "next";
import Link from "next/link";
import SectionHeading from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "About Us - Best Hotel in Kakinada Since 2014",
  description:
    "Learn about Hotel Prime Nest, Kakinada's premier hotel offering luxury AC and Non-AC rooms. Over 10 years of excellence in hospitality, serving guests from across India with world-class facilities.",
  keywords: [
    "about hotel prime nest",
    "best hotel kakinada",
    "kakinada hotel history",
    "luxury hotel east godavari",
    "hospitality kakinada",
  ],
  openGraph: {
    title: "About Us | Hotel Prime Nest Kakinada",
    description:
      "Over 10 years of excellence in hospitality. Discover the story behind Kakinada's premier hotel.",
    images: ["/images/hotel-lobby.jpg"],
  },
  alternates: {
    canonical: "https://hotelprimenest.in/about",
  },
};

const milestones = [
  { year: "2014", title: "Grand Opening", desc: "Hotel Prime Nest opened its doors with 20 rooms in the heart of Kakinada." },
  { year: "2016", title: "Expansion", desc: "Added 15 more rooms including our first luxury AC suites to meet growing demand." },
  { year: "2018", title: "Renovation", desc: "Complete renovation with modern interiors, new furnishing, and upgraded amenities." },
  { year: "2020", title: "Digital Transformation", desc: "Launched online booking, digital check-in, and enhanced safety protocols." },
  { year: "2022", title: "50+ Rooms Milestone", desc: "Expanded to over 50 rooms with diverse categories to suit every budget." },
  { year: "2024", title: "Award-Winning", desc: "Recognized as one of the top-rated hotels in Kakinada by leading travel platforms." },
];

const values = [
  {
    title: "Guest First",
    desc: "Every decision we make revolves around our guests' comfort and satisfaction. Your happiness is our top priority.",
    icon: "❤️",
  },
  {
    title: "Excellence",
    desc: "We strive for excellence in every aspect — from room cleanliness to food quality to staff behavior.",
    icon: "⭐",
  },
  {
    title: "Integrity",
    desc: "Transparent pricing, honest communication, and genuine care for every guest who walks through our doors.",
    icon: "🤝",
  },
  {
    title: "Innovation",
    desc: "Continuously improving our services, upgrading facilities, and adopting new technologies for a better experience.",
    icon: "💡",
  },
];

const team = [
  { name: "Management Team", role: "Ensuring smooth operations and premium guest experience", icon: "👨‍💼" },
  { name: "Front Desk Staff", role: "24/7 reception with warm smiles and swift check-in/check-out", icon: "🛎️" },
  { name: "Housekeeping Team", role: "Maintaining spotless rooms and common areas round the clock", icon: "🧹" },
  { name: "Kitchen & F&B", role: "Serving delicious multi-cuisine meals and room service", icon: "👨‍🍳" },
  { name: "Maintenance Crew", role: "Keeping all facilities in perfect working condition", icon: "🔧" },
  { name: "Security Team", role: "Ensuring safety and peace of mind for all our guests", icon: "🛡️" },
];

export default function AboutPage() {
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
            About <span className="text-gradient-gold">Hotel Prime Nest</span>
          </h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            A decade of luxury, comfort, and warm hospitality in the heart of Kakinada,
            Andhra Pradesh.
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <SectionHeading
                subtitle="Our Story"
                title="A Journey of Hospitality Excellence"
                centered={false}
              />
              <div className="space-y-5 text-gray-600 leading-relaxed">
                <p>
                  <strong>Hotel Prime Nest</strong> was founded in 2014 with a simple yet powerful
                  vision: to provide world-class hospitality at affordable prices in Kakinada.
                  What started as a modest 20-room hotel has grown into the city&apos;s most trusted
                  and preferred accommodation.
                </p>
                <p>
                  Located in the bustling heart of Kakinada, East Godavari district, our hotel
                  has been serving business travelers, families, tourists, and pilgrims from
                  across India and abroad. Our commitment to cleanliness, comfort, and customer
                  satisfaction has earned us a loyal base of returning guests.
                </p>
                <p>
                  Today, Hotel Prime Nest boasts over 50 meticulously maintained rooms — from
                  opulent AC suites with city views to comfortable budget-friendly Non-AC rooms.
                  Every room reflects our dedication to providing the finest stay experience in
                  Kakinada.
                </p>
                <p>
                  Whether you&apos;re here for the serene Kakinada beach, a spiritual visit to local
                  temples, a business meeting, or simply passing through, Hotel Prime Nest
                  welcomes you with open arms and warm hearts.
                </p>
              </div>
            </div>
            <div className="relative">
              <div
                className="w-full h-[500px] rounded-2xl bg-cover bg-center shadow-2xl"
                style={{ backgroundImage: "url('/images/hotel-exterior.jpg')", backgroundColor: "#e8d5b7" }}
              />
              <div className="absolute -bottom-4 -left-4 bg-white p-5 rounded-2xl shadow-xl hidden md:block">
                <p className="text-3xl font-bold font-[family-name:var(--font-playfair)] text-[#b8860b]">Since</p>
                <p className="text-4xl font-bold font-[family-name:var(--font-playfair)] text-[#1a1a2e]">2014</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-gradient-gold">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            subtitle="Our Values"
            title="What We Stand For"
            description="The core values that drive every aspect of our service at Hotel Prime Nest."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {values.map((value) => (
              <div
                key={value.title}
                className="bg-white rounded-2xl overflow-hidden shadow-md card-hover"
              >
                <div className="flex flex-col items-center text-center p-8 md:p-10">
                  <span className="text-4xl mb-5">{value.icon}</span>
                  <h3 className="text-xl font-bold font-[family-name:var(--font-playfair)] text-[#1a1a2e] mb-3">
                    {value.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{value.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            subtitle="Our Journey"
            title="Milestones"
            description="Key moments in Hotel Prime Nest's journey from a small establishment to Kakinada's premier hotel."
          />
          <div className="max-w-3xl mx-auto">
            {milestones.map((milestone, index) => (
              <div key={milestone.year} className="flex gap-6 md:gap-8 mb-8 last:mb-0">
                <div className="flex flex-col items-center">
                  <div className="w-14 h-14 bg-[#b8860b] rounded-full flex items-center justify-center text-white font-bold text-sm shrink-0">
                    {milestone.year}
                  </div>
                  {index < milestones.length - 1 && (
                    <div className="w-0.5 flex-1 bg-[#d4af37]/30 mt-2" />
                  )}
                </div>
                <div className="pb-8">
                  <h3 className="text-lg font-bold font-[family-name:var(--font-playfair)] text-[#1a1a2e] mb-1">
                    {milestone.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{milestone.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section-padding bg-gradient-dark text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            subtitle="Our Team"
            title="People Behind the Experience"
            description="Our dedicated team works tirelessly to ensure every guest has an exceptional stay at Hotel Prime Nest."
            light
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {team.map((member) => (
              <div
                key={member.name}
                className="bg-white/5 backdrop-blur-sm rounded-2xl overflow-hidden border border-white/10 hover:border-[#b8860b]/50 transition-all"
              >
                <div className="flex flex-col items-center text-center p-7 md:p-8">
                  <span className="text-4xl mb-5">{member.icon}</span>
                  <h3 className="text-lg font-bold font-[family-name:var(--font-playfair)] text-[#d4af37] mb-2">
                    {member.name}
                  </h3>
                  <p className="text-gray-400 text-sm">{member.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-[#b8860b]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold font-[family-name:var(--font-playfair)] text-white mb-6">
            Experience Our Hospitality
          </h2>
          <p className="text-white/80 text-lg mb-10">
            Come visit Hotel Prime Nest and discover why we are Kakinada&apos;s most loved hotel.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/rooms"
              className="bg-white text-[#b8860b] px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              View Our Rooms
            </Link>
            <Link
              href="/contact"
              className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-[#b8860b] transition-colors"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
