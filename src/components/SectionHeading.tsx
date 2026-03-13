interface SectionHeadingProps {
  subtitle?: string;
  title: string;
  description?: string;
  light?: boolean;
  centered?: boolean;
}

export default function SectionHeading({
  subtitle,
  title,
  description,
  light = false,
  centered = true,
}: SectionHeadingProps) {
  return (
    <div className={`mb-10 md:mb-12 ${centered ? "text-center" : ""}`}>
      {subtitle && (
        <span className="text-[#b8860b] font-semibold text-sm uppercase tracking-widest block mb-3">
          {subtitle}
        </span>
      )}
      <h2
        className={`text-3xl md:text-4xl lg:text-5xl font-bold font-[family-name:var(--font-playfair)] mb-4 ${
          light ? "text-white" : "text-[#1a1a2e]"
        }`}
      >
        {title}
      </h2>
      <div className={`flex items-center gap-2 mb-5 ${centered ? "justify-center" : "justify-start"}`}>
        <span className="w-12 h-0.5 bg-[#b8860b]" />
        <span className="w-2 h-2 bg-[#b8860b] rounded-full" />
        <span className="w-12 h-0.5 bg-[#b8860b]" />
      </div>
      {description && (
        <p
          className={`max-w-2xl text-base md:text-lg leading-relaxed ${
            centered ? "mx-auto" : ""
          } ${
            light ? "text-gray-300" : "text-gray-600"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
