import { Metadata } from "next";
import SectionHeading from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "Photo Gallery - Hotel Prime Nest Kakinada",
  description:
    "Browse photos of Hotel Prime Nest's luxury AC rooms, Non-AC rooms, lobby, dining area, and facilities. See why we are the best hotel in Kakinada, Andhra Pradesh.",
  keywords: [
    "hotel prime nest photos",
    "kakinada hotel images",
    "hotel rooms kakinada photos",
    "luxury hotel gallery kakinada",
  ],
  openGraph: {
    title: "Photo Gallery | Hotel Prime Nest Kakinada",
    description:
      "Browse our gallery showcasing luxury rooms, modern amenities, and beautiful facilities.",
    images: ["/images/rooms/luxury-ac-suite.jpg"],
  },
  alternates: {
    canonical: "https://hotelprimenest.in/gallery",
  },
};

const galleryCategories = [
  {
    title: "Rooms & Suites",
    images: [
      { src: "/images/rooms/luxury-ac-suite.jpg", alt: "Luxury AC Suite at Hotel Prime Nest Kakinada", label: "Luxury AC Suite" },
      { src: "/images/rooms/deluxe-ac-room.jpg", alt: "Deluxe AC Room at Hotel Prime Nest Kakinada", label: "Deluxe AC Room" },
      { src: "/images/rooms/standard-ac-room.jpg", alt: "Standard AC Room at Hotel Prime Nest Kakinada", label: "Standard AC Room" },
      { src: "/images/rooms/premium-non-ac.jpg", alt: "Premium Non-AC Room at Hotel Prime Nest Kakinada", label: "Premium Non-AC Room" },
      { src: "/images/rooms/standard-non-ac.jpg", alt: "Standard Non-AC Room at Hotel Prime Nest Kakinada", label: "Standard Non-AC Room" },
      { src: "/images/rooms/room-bathroom.jpg", alt: "Modern bathroom at Hotel Prime Nest Kakinada", label: "Modern Bathroom" },
    ],
  },
  {
    title: "Hotel Facilities",
    images: [
      { src: "/images/hotel-lobby.jpg", alt: "Hotel Prime Nest Kakinada Lobby", label: "Reception & Lobby" },
      { src: "/images/hotel-exterior.jpg", alt: "Hotel Prime Nest Kakinada Exterior View", label: "Hotel Exterior" },
      { src: "/images/gallery/dining-area.jpg", alt: "Dining area at Hotel Prime Nest Kakinada", label: "Dining Area" },
      { src: "/images/gallery/conference-room.jpg", alt: "Conference room at Hotel Prime Nest Kakinada", label: "Conference Room" },
      { src: "/images/gallery/parking.jpg", alt: "Parking facility at Hotel Prime Nest Kakinada", label: "Parking Area" },
      { src: "/images/gallery/corridor.jpg", alt: "Hotel corridor at Hotel Prime Nest Kakinada", label: "Hotel Corridor" },
    ],
  },
  {
    title: "Kakinada Attractions",
    images: [
      { src: "/images/gallery/kakinada-beach.jpg", alt: "Kakinada Beach near Hotel Prime Nest", label: "Kakinada Beach" },
      { src: "/images/gallery/hope-island.jpg", alt: "Hope Island near Kakinada", label: "Hope Island" },
      { src: "/images/gallery/coringa.jpg", alt: "Coringa Wildlife Sanctuary Kakinada", label: "Coringa Sanctuary" },
      { src: "/images/gallery/uppada-beach.jpg", alt: "Uppada Beach near Kakinada", label: "Uppada Beach" },
    ],
  },
];

export default function GalleryPage() {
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
            Photo <span className="text-gradient-gold">Gallery</span>
          </h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Take a virtual tour of Hotel Prime Nest and see our beautiful rooms,
            facilities, and the stunning Kakinada surroundings.
          </p>
        </div>
      </section>

      {/* Gallery Sections */}
      {galleryCategories.map((category) => (
        <section
          key={category.title}
          className={`section-padding ${
            category.title === "Hotel Facilities" ? "bg-gradient-gold" : ""
          }`}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeading subtitle="Gallery" title={category.title} />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-8">
              {category.images.map((image) => (
                <div
                  key={image.label}
                  className="group relative rounded-2xl overflow-hidden shadow-lg card-hover aspect-[4/3]"
                >
                  <div
                    className="w-full h-full bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                    style={{
                      backgroundImage: `url('${image.src}')`,
                      backgroundColor: "#d4c5a9",
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute bottom-0 left-0 right-0 p-4 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    <p className="text-white font-semibold text-sm">{image.label}</p>
                    <p className="text-white/70 text-xs mt-1">{image.alt}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      ))}

      {/* Virtual Tour CTA */}
      <section className="section-padding bg-gradient-dark text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <SectionHeading
            subtitle="Visit Us"
            title="See It in Person"
            description="Photos can only show so much. Visit Hotel Prime Nest in Kakinada and experience our luxury and hospitality firsthand."
            light
          />
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="https://wa.me/919666963799?text=Hi%2C%20I%20would%20like%20to%20book%20a%20room%20at%20Hotel%20Prime%20Nest%20Kakinada"
              className="btn-primary text-base px-8 py-3"
            >
              Book a Room
            </a>
            <a
              href="tel:+919666963799"
              className="btn-secondary !border-white !text-white hover:!bg-white hover:!text-[#1a1a2e] text-base px-8 py-3"
            >
              📞 Call Us
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
