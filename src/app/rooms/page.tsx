import { Metadata } from "next";
import Link from "next/link";
import RoomCard from "@/components/RoomCard";
import SectionHeading from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "Rooms & Suites - Luxury AC & Non-AC Rooms in Kakinada",
  description:
    "Explore our range of luxury AC suites, deluxe AC rooms, standard AC rooms, and affordable Non-AC rooms at Hotel Prime Nest, Kakinada. Best prices guaranteed with modern amenities.",
  keywords: [
    "AC rooms kakinada",
    "non AC rooms kakinada",
    "luxury suite kakinada",
    "hotel rooms kakinada",
    "budget rooms kakinada",
    "deluxe rooms kakinada",
    "family rooms kakinada hotel",
  ],
  openGraph: {
    title: "Rooms & Suites | Hotel Prime Nest Kakinada",
    description:
      "Luxury AC & Non-AC rooms with modern amenities. Best rates for hotel rooms in Kakinada.",
    images: ["/images/rooms/luxury-ac-suite.jpg"],
  },
  alternates: {
    canonical: "https://hotelprimenest.in/rooms",
  },
};

const acRooms = [
  {
    title: "Luxury AC Suite",
    description:
      "Our finest accommodation featuring a spacious king-size bed, premium furnishing, 42-inch LCD TV, mini fridge, work desk, and a breathtaking city view. The en-suite bathroom includes rain shower and premium toiletries. Perfect for couples, honeymooners, and executive travelers seeking the best hotel experience in Kakinada.",
    price: "₹2,999",
    image: "/images/rooms/luxury-ac-suite.jpg",
    isAC: true,
    features: ["King Bed", "City View", "Mini Fridge", "Free WiFi", "LCD TV", "Rain Shower", "Work Desk", "Room Service"],
    slug: "luxury-ac-suite",
  },
  {
    title: "Deluxe AC Room",
    description:
      "Elegantly designed air-conditioned room with queen-size bed, modern interiors, 32-inch LED TV, tea/coffee maker, and attached bathroom with hot water. Ideal for families and couples visiting Kakinada for vacations or events.",
    price: "₹1,999",
    image: "/images/rooms/deluxe-ac-room.jpg",
    isAC: true,
    features: ["Queen Bed", "LED TV", "Tea/Coffee Maker", "Free WiFi", "Hot Water", "Room Service"],
    slug: "deluxe-ac-room",
  },
  {
    title: "Standard AC Room",
    description:
      "Comfortable and affordable air-conditioned room with double bed, TV, attached bathroom, and all essential amenities. A great choice for budget-conscious travelers who want AC comfort during their Kakinada stay.",
    price: "₹1,499",
    image: "/images/rooms/standard-ac-room.jpg",
    isAC: true,
    features: ["Double Bed", "AC", "TV", "Free WiFi", "Attached Bath", "Hot Water"],
    slug: "standard-ac-room",
  },
];

const nonAcRooms = [
  {
    title: "Premium Non-AC Room",
    description:
      "Spacious and well-ventilated room with large windows, ceiling fan, comfortable double bed, TV, and attached bathroom. Perfect natural airflow makes this room comfortable throughout the year. Excellent value for money in Kakinada.",
    price: "₹999",
    image: "/images/rooms/premium-non-ac.jpg",
    isAC: false,
    features: ["Double Bed", "Ceiling Fan", "TV", "Free WiFi", "Attached Bath", "Hot Water", "Large Windows"],
    slug: "premium-non-ac",
  },
  {
    title: "Standard Non-AC Room",
    description:
      "Clean and comfortable non-AC room with single/double bed, ceiling fan, attached bathroom, and essential amenities. The most affordable option for solo travelers and budget stays in Kakinada area.",
    price: "₹699",
    image: "/images/rooms/standard-non-ac.jpg",
    isAC: false,
    features: ["Single/Double Bed", "Ceiling Fan", "Attached Bath", "Free WiFi", "TV"],
    slug: "standard-non-ac",
  },
];

const roomAmenities = [
  { icon: "🛏️", name: "Premium Bedding" },
  { icon: "📺", name: "LED/LCD Television" },
  { icon: "📶", name: "Free High-Speed WiFi" },
  { icon: "🚿", name: "Hot & Cold Water" },
  { icon: "🧴", name: "Toiletries Provided" },
  { icon: "🔒", name: "Electronic Safe" },
  { icon: "☎️", name: "Intercom Facility" },
  { icon: "🍽️", name: "Room Service" },
  { icon: "👔", name: "Ironing on Request" },
  { icon: "🧹", name: "Daily Housekeeping" },
  { icon: "💡", name: "24/7 Power Backup" },
  { icon: "🅿️", name: "Free Parking" },
];

export default function RoomsPage() {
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
            Our <span className="text-gradient-gold">Rooms & Suites</span>
          </h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Choose from our carefully designed AC and Non-AC rooms, each crafted to provide
            maximum comfort during your stay in Kakinada.
          </p>
        </div>
      </section>

      {/* AC Rooms */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            subtitle="Air Conditioned"
            title="Luxury AC Rooms"
            description="Experience premium comfort with our air-conditioned rooms featuring modern amenities, elegant interiors, and the finest hospitality in Kakinada."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
            {acRooms.map((room) => (
              <RoomCard key={room.slug} {...room} />
            ))}
          </div>
        </div>
      </section>

      {/* Non-AC Rooms */}
      <section className="section-padding bg-gradient-gold">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            subtitle="Budget Friendly"
            title="Comfortable Non-AC Rooms"
            description="Well-ventilated and spacious non-AC rooms that offer excellent value for money without compromising on cleanliness and comfort."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10 max-w-4xl mx-auto">
            {nonAcRooms.map((room) => (
              <RoomCard key={room.slug} {...room} />
            ))}
          </div>
        </div>
      </section>

      {/* Room Amenities */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            subtitle="In Every Room"
            title="Room Amenities"
            description="All rooms at Hotel Prime Nest come equipped with essential amenities for a comfortable and hassle-free stay."
          />
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {roomAmenities.map((amenity) => (
              <div
                key={amenity.name}
                className="flex items-center gap-3 bg-white rounded-xl p-4 md:p-5 shadow-sm border border-gray-100"
              >
                <span className="text-2xl">{amenity.icon}</span>
                <span className="text-sm font-medium text-[#1a1a2e]">
                  {amenity.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Table */}
      <section className="section-padding bg-gradient-dark text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            subtitle="Tariff"
            title="Room Rates"
            description="Transparent pricing with no hidden charges. All rates include complimentary WiFi, parking, and breakfast."
            light
          />
          <div className="overflow-x-auto">
            <table className="w-full max-w-4xl mx-auto">
              <thead>
                <tr className="border-b border-white/20">
                  <th className="py-4 px-6 text-left text-[#d4af37] font-[family-name:var(--font-playfair)]">Room Type</th>
                  <th className="py-4 px-6 text-center text-[#d4af37] font-[family-name:var(--font-playfair)]">Single Occupancy</th>
                  <th className="py-4 px-6 text-center text-[#d4af37] font-[family-name:var(--font-playfair)]">Double Occupancy</th>
                  <th className="py-4 px-6 text-center text-[#d4af37] font-[family-name:var(--font-playfair)]">Extra Person</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { room: "Luxury AC Suite", single: "₹2,999", double: "₹3,499", extra: "₹500" },
                  { room: "Deluxe AC Room", single: "₹1,999", double: "₹2,299", extra: "₹400" },
                  { room: "Standard AC Room", single: "₹1,499", double: "₹1,799", extra: "₹300" },
                  { room: "Premium Non-AC Room", single: "₹999", double: "₹1,199", extra: "₹200" },
                  { room: "Standard Non-AC Room", single: "₹699", double: "₹899", extra: "₹200" },
                ].map((row) => (
                  <tr key={row.room} className="border-b border-white/10 hover:bg-white/5 transition-colors">
                    <td className="py-4 px-6 font-medium">{row.room}</td>
                    <td className="py-4 px-6 text-center">{row.single}</td>
                    <td className="py-4 px-6 text-center">{row.double}</td>
                    <td className="py-4 px-6 text-center">{row.extra}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-center text-gray-400 text-sm mt-8">
            * All rates are per night. Taxes extra as applicable. Check-in: 12:00 PM | Check-out: 11:00 AM
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-[#b8860b]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold font-[family-name:var(--font-playfair)] text-white mb-6">
            Book Your Perfect Room Today
          </h2>
          <p className="text-white/80 text-lg mb-10">
            Call us directly for instant booking confirmation and special rates.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="https://wa.me/919666963799?text=Hi%2C%20I%20would%20like%20to%20book%20a%20room%20at%20Hotel%20Prime%20Nest%20Kakinada"
              className="bg-white text-[#b8860b] px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              Book Online
            </Link>
            <a
              href="tel:+919666963799"
              className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-[#b8860b] transition-colors"
            >
              📞 +91 96669 63799
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
