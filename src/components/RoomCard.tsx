import Link from "next/link";

interface RoomCardProps {
  title: string;
  description: string;
  price: string;
  features: string[];
  image: string;
  isAC: boolean;
  slug?: string;
}

export default function RoomCard({
  title,
  description,
  price,
  features,
  image,
  isAC,
  slug,
}: RoomCardProps) {
  return (
    <div className="card-hover bg-white rounded-2xl overflow-hidden shadow-lg border border-gray-100 flex flex-col">
      {/* Image */}
      <div className="relative h-64 overflow-hidden shrink-0">
        <div
          className="w-full h-full bg-cover bg-center transition-transform duration-500 hover:scale-110"
          style={{
            backgroundImage: `url('${image}')`,
            backgroundColor: isAC ? "#e8d5b7" : "#d4c5a9",
          }}
        />
        <div className="absolute top-4 left-4">
          <span
            className={`px-3 py-1 rounded-full text-xs font-semibold ${
              isAC
                ? "bg-blue-500 text-white"
                : "bg-green-500 text-white"
            }`}
          >
            {isAC ? "❄️ AC" : "🌿 Non-AC"}
          </span>
        </div>
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full">
          <span className="text-[#b8860b] font-bold text-sm">{price}</span>
          <span className="text-gray-500 text-xs">/night</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 md:p-7">
        <h3 className="text-xl font-bold font-[family-name:var(--font-playfair)] text-[#1a1a2e] mb-3">
          {title}
        </h3>
        <p className="text-gray-600 text-sm leading-relaxed mb-5">
          {description}
        </p>

        {/* Features */}
        <div className="flex flex-wrap gap-2 mb-6">
          {features.map((feature) => (
            <span
              key={feature}
              className="px-3 py-1 bg-[#f5e6c8]/50 text-[#8b6914] text-xs rounded-full font-medium"
            >
              {feature}
            </span>
          ))}
        </div>

        {/* CTA */}
        <div className="flex items-center gap-3">
          <Link
            href="https://wa.me/919666963799?text=Hi%2C%20I%20would%20like%20to%20book%20a%20room%20at%20Hotel%20Prime%20Nest%20Kakinada"
            className="btn-primary text-sm !py-2.5 flex-1 text-center"
          >
            Book Now
          </Link>
          <Link
            href="/rooms"
            className="btn-secondary text-sm !py-2.5 flex-1 text-center"
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
}
