import Link from "next/link";
import RoomCard from "@/components/RoomCard";
import SectionHeading from "@/components/SectionHeading";
import TestimonialCard from "@/components/TestimonialCard";

const featuredRooms = [
  {
    title: "Luxury AC Suite",
    description:
      "Spacious suite with king-size bed, premium furnishing, LCD TV, mini fridge, and a stunning city view. Perfect for couples and business travelers.",
    price: "₹2,999",
    image: "/images/rooms/luxury-ac-suite.jpg",
    isAC: true,
    features: ["King Bed", "City View", "Mini Fridge", "Free WiFi", "LCD TV"],
    slug: "luxury-ac-suite",
  },
  {
    title: "Deluxe AC Room",
    description:
      "Comfortable air-conditioned room with modern amenities, plush bedding, and elegant interiors. Ideal for families visiting Kakinada.",
    price: "₹1,999",
    image: "/images/rooms/deluxe-ac-room.jpg",
    isAC: true,
    features: ["Queen Bed", "Room Service", "Free WiFi", "Hot Water", "TV"],
    slug: "deluxe-ac-room",
  },
  {
    title: "Premium Non-AC Room",
    description:
      "Well-ventilated spacious room with ceiling fan, attached bathroom, and all essential amenities at an affordable price.",
    price: "₹999",
    image: "/images/rooms/premium-non-ac.jpg",
    isAC: false,
    features: ["Double Bed", "Ceiling Fan", "Attached Bath", "Free WiFi", "TV"],
    slug: "premium-non-ac",
  },
];

const amenities = [
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.141 0M1.394 9.393c5.857-5.857 15.355-5.857 21.213 0" />
      </svg>
    ),
    title: "Free High-Speed WiFi",
    description: "Stay connected with complimentary high-speed internet throughout the hotel.",
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: "24/7 Room Service",
    description: "Round-the-clock room service with delicious local and multi-cuisine options.",
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
      </svg>
    ),
    title: "Housekeeping",
    description: "Daily professional housekeeping to ensure a spotless and fresh room every day.",
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0" />
      </svg>
    ),
    title: "Free Parking",
    description: "Complimentary secure parking facility available for all guests.",
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    title: "24/7 Security",
    description: "CCTV surveillance and trained security staff ensuring your safety round the clock.",
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
      </svg>
    ),
    title: "Laundry Service",
    description: "Quick and affordable laundry and dry-cleaning services for all guests.",
  },
];

const testimonials = [
  {
    name: "Rajesh Kumar",
    location: "Hyderabad",
    rating: 5,
    text: "Excellent stay at Hotel Prime Nest! The AC room was spotless, spacious, and well-maintained. The staff was very courteous and helpful. Best hotel experience in Kakinada!",
  },
  {
    name: "Priya Sharma",
    location: "Visakhapatnam",
    rating: 5,
    text: "We stayed for a family event and booked multiple rooms. Every room was clean and comfortable. The food quality was amazing. Highly recommend for families!",
  },
  {
    name: "Suresh Reddy",
    location: "Rajahmundry",
    rating: 4,
    text: "Great value for money. The non-AC rooms are well-ventilated and clean. Location is very convenient, close to the main market and bus stand. Will definitely visit again.",
  },
  {
    name: "Anita Devi",
    location: "Chennai",
    rating: 5,
    text: "The luxury suite exceeded our expectations. Beautiful interiors, comfortable king-size bed, and the city view was wonderful. Perfect for our anniversary trip!",
  },
  {
    name: "Mohammed Irfan",
    location: "Bengaluru",
    rating: 5,
    text: "I visit Kakinada frequently for business and always choose Hotel Prime Nest. Professional staff, clean rooms, fast WiFi. It feels like home away from home.",
  },
  {
    name: "Lakshmi Narayana",
    location: "Kakinada",
    rating: 4,
    text: "Booked rooms for relatives visiting from abroad. They loved the hospitality and cleanliness. The 24/7 room service is a big plus point. Great hotel in Kakinada!",
  },
];

const stats = [
  { number: "500+", label: "Happy Guests Monthly" },
  { number: "50+", label: "Luxury Rooms" },
  { number: "4.5★", label: "Average Rating" },
  { number: "10+", label: "Years of Service" },
];

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundColor: "#1a1a2e",
          }}
        />
        <div className="hero-overlay absolute inset-0" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-[#f0d78c] text-sm font-medium mb-6 animate-fade-in">
            ★★★★ Premium Hotel in Kakinada
          </span>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold font-[family-name:var(--font-playfair)] text-white mb-8 animate-fade-in-up leading-tight">
            Welcome to <br />
            <span className="text-gradient-gold">Hotel Prime Nest</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto mb-10 animate-fade-in-up leading-relaxed">
            Experience luxury and comfort in the heart of Kakinada. Premium AC &amp;
            Non-AC rooms with world-class amenities at affordable prices.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up">
            <Link href="/rooms" className="btn-primary text-base px-8 py-3">
              Explore Our Rooms
            </Link>
            <Link
              href="https://wa.me/919666963799?text=Hi%2C%20I%20would%20like%20to%20book%20a%20room%20at%20Hotel%20Prime%20Nest%20Kakinada"
              className="btn-secondary text-base px-8 py-3 !border-white !text-white hover:!bg-white hover:!text-[#1a1a2e]"
            >
              Book Your Stay
            </Link>
          </div>

          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
            <svg className="w-6 h-6 text-white/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="bg-[#b8860b] py-10 md:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-3xl md:text-4xl font-bold text-white font-[family-name:var(--font-playfair)]">
                  {stat.number}
                </p>
                <p className="text-white/80 text-sm mt-2">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="relative">
              <div
                className="w-full h-[400px] rounded-2xl bg-cover bg-center shadow-2xl"
                style={{
                  backgroundImage: "url('/images/hotel-lobby.jpg')",
                  backgroundColor: "#e8d5b7",
                }}
              />
              <div className="absolute -bottom-4 -right-4 bg-[#b8860b] text-white p-5 rounded-2xl shadow-xl hidden md:block">
                <p className="text-3xl font-bold font-[family-name:var(--font-playfair)]">10+</p>
                <p className="text-sm">Years of Excellence</p>
              </div>
            </div>

            <div>
              <SectionHeading
                subtitle="About Us"
                title="A Legacy of Luxury in Kakinada"
                centered={false}
              />
              <p className="text-gray-600 leading-relaxed mb-5">
                Nestled in the heart of Kakinada, <strong>Hotel Prime Nest</strong> has been
                the preferred choice for discerning travelers seeking comfort,
                luxury, and exceptional hospitality in East Godavari district.
              </p>
              <p className="text-gray-600 leading-relaxed mb-8">
                Whether you&apos;re visiting for business, a family vacation, or a
                special occasion, our thoughtfully designed rooms and warm
                hospitality ensure a memorable stay. From luxurious AC suites to
                comfortable Non-AC rooms, we cater to every budget.
              </p>
              <div className="grid grid-cols-2 gap-4 md:gap-5 mb-8">
                {[
                  "Luxury AC Rooms",
                  "Affordable Non-AC Rooms",
                  "24/7 Room Service",
                  "Free WiFi & Parking",
                  "Central Location",
                  "Multi-Cuisine Food",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-[#b8860b] shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span className="text-gray-700 text-sm">{item}</span>
                  </div>
                ))}
              </div>
              <Link href="/about" className="btn-primary">
                Learn More About Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Rooms */}
      <section className="section-padding bg-gradient-gold">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            subtitle="Our Rooms"
            title="Comfort Crafted for Every Guest"
            description="Choose from our range of luxury AC suites, comfortable AC rooms, and budget-friendly Non-AC rooms — all designed to make your stay in Kakinada unforgettable."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
            {featuredRooms.map((room) => (
              <RoomCard key={room.slug} {...room} />
            ))}
          </div>
          <div className="text-center mt-12">
            <Link href="/rooms" className="btn-secondary">
              View All Rooms →
            </Link>
          </div>
        </div>
      </section>

      {/* Amenities */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            subtitle="Amenities"
            title="World-Class Facilities"
            description="Enjoy premium amenities that make Hotel Prime Nest the best hotel in Kakinada for business and leisure travelers."
          />
          <div className="mt-6 md:mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {amenities.map((amenity) => (
              <div
                key={amenity.title}
                className="card-hover bg-white rounded-2xl overflow-hidden shadow-md border border-gray-100"
              >
                <div className="flex flex-col items-center text-center px-6 md:px-7 pt-8 md:pt-9 pb-7 md:pb-8">
                  <div className="mt-2 w-14 h-14 md:w-16 md:h-16 bg-[#f5e6c8] rounded-2xl flex items-center justify-center text-[#b8860b] mb-4">
                    {amenity.icon}
                  </div>
                  <h3 className="w-full text-center text-lg md:text-xl font-bold font-[family-name:var(--font-playfair)] text-[#1a1a2e] mb-2 leading-tight">
                    {amenity.title}
                  </h3>
                  <p className="text-gray-600 text-sm md:text-base leading-relaxed">
                    {amenity.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section-padding bg-gradient-dark text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            subtitle="Why Choose Us"
            title="The Prime Nest Advantage"
            description="Discover why Hotel Prime Nest is the most trusted and preferred hotel in Kakinada, Andhra Pradesh."
            light
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {[
              { title: "Prime Location", desc: "Centrally located in Kakinada, near the bus stand, railway station, and Kakinada beach. Easy access to all major attractions.", icon: "📍" },
              { title: "Best Price Guarantee", desc: "Premium quality rooms at competitive prices. We offer the best value for money among all hotels in Kakinada.", icon: "💰" },
              { title: "Warm Hospitality", desc: "Our trained staff goes above and beyond to ensure your comfort and satisfaction during your entire stay.", icon: "🤝" },
              { title: "Spotless Cleanliness", desc: "We maintain the highest standards of hygiene and cleanliness across all rooms and common areas.", icon: "✨" },
              { title: "Business Friendly", desc: "High-speed WiFi, workspace in rooms, and meeting facilities for business travelers visiting Kakinada.", icon: "💼" },
              { title: "Family Friendly", desc: "Spacious family rooms, child-friendly services, and safe environment for the perfect family getaway.", icon: "👨‍👩‍👧‍👦" },
            ].map((item) => (
              <div key={item.title} className="bg-white/5 backdrop-blur-sm rounded-2xl overflow-hidden border border-white/10 hover:border-[#b8860b]/50 transition-all">
                <div className="p-7 md:p-8">
                  <span className="text-3xl mb-5 block">{item.icon}</span>
                  <h3 className="text-lg font-bold font-[family-name:var(--font-playfair)] mb-3 text-[#d4af37]">
                    {item.title}
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            subtitle="Testimonials"
            title="What Our Guests Say"
            description="Read genuine reviews from our valued guests who have experienced the warmth and luxury of Hotel Prime Nest, Kakinada."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {testimonials.map((testimonial) => (
              <TestimonialCard key={testimonial.name} {...testimonial} />
            ))}
          </div>
        </div>
      </section>

      {/* Nearby Attractions */}
      <section className="section-padding bg-gradient-gold">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            subtitle="Explore Kakinada"
            title="Nearby Attractions"
            description="Hotel Prime Nest is perfectly located to explore the best attractions Kakinada and East Godavari have to offer."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
            {[
              { name: "Kakinada Beach", distance: "3 km", desc: "Beautiful sunrise point and popular beach destination." },
              { name: "Hope Island", distance: "10 km", desc: "Serene island getaway accessible by boat from Kakinada." },
              { name: "Coringa Wildlife Sanctuary", distance: "15 km", desc: "Home to rare mangroves and diverse wildlife species." },
              { name: "Uppada Beach", distance: "12 km", desc: "Famous for Uppada Jamdani sarees and pristine sands." },
              { name: "Kakinada Port", distance: "5 km", desc: "One of the deepest ports on the East Coast of India." },
              { name: "Sri Venkateswara Temple", distance: "2 km", desc: "Historic temple and important spiritual landmark." },
              { name: "Rajahmundry (via road)", distance: "65 km", desc: "Gateway to the Godavari river and Papikondalu hills." },
              { name: "Kakinada Railway Station", distance: "1 km", desc: "Major railway junction with connections to all cities." },
            ].map((place) => (
              <div key={place.name} className="bg-white rounded-xl p-5 md:p-6 shadow-md card-hover">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-bold text-[#1a1a2e] text-sm">{place.name}</h4>
                  <span className="text-xs bg-[#f5e6c8] text-[#8b6914] px-2 py-1 rounded-full font-medium">{place.distance}</span>
                </div>
                <p className="text-gray-600 text-xs leading-relaxed">{place.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-28 md:py-32 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-fixed"
          style={{ backgroundImage: "url('/images/cta-bg.jpg')", backgroundColor: "#1a1a2e" }}
        />
        <div className="hero-overlay absolute inset-0" />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-5xl font-bold font-[family-name:var(--font-playfair)] text-white mb-8">
            Ready for a <span className="text-gradient-gold">Luxurious Stay</span> in Kakinada?
          </h2>
          <p className="text-gray-300 text-lg mb-10 max-w-2xl mx-auto">
            Book your room now and experience the finest hospitality at Hotel
            Prime Nest. Special rates available for early bookings!
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="https://wa.me/919666963799?text=Hi%2C%20I%20would%20like%20to%20book%20a%20room%20at%20Hotel%20Prime%20Nest%20Kakinada" className="btn-primary text-lg px-10 py-4">
              Book Your Room Now
            </Link>
            <a href="tel:+919666963799" className="btn-secondary !border-white !text-white hover:!bg-white hover:!text-[#1a1a2e] text-lg px-10 py-4">
              📞 Call: +91 96669 63799
            </a>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            subtitle="Find Us"
            title="Our Location in Kakinada"
            description="Conveniently located in the heart of Kakinada city, easily accessible from the bus stand and railway station."
          />
          <div className="rounded-2xl overflow-hidden shadow-xl h-[400px] bg-gray-200">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d61184.37440734!2d82.20!3d16.98!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a37a0a9a1ebae03%3A0x4ad4e1f5c5fa4cd7!2sKakinada%2C%20Andhra%20Pradesh!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Hotel Prime Nest Kakinada Location"
            />
          </div>
        </div>
      </section>
    </>
  );
}
