import Link from "next/link";

export default function NotFound() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-white pt-20">
      <div className="text-center px-4">
        <h1 className="text-8xl font-bold font-[family-name:var(--font-playfair)] text-[#b8860b] mb-4">
          404
        </h1>
        <h2 className="text-3xl font-bold font-[family-name:var(--font-playfair)] text-[#1a1a2e] mb-4">
          Page Not Found
        </h2>
        <p className="text-gray-600 mb-8 max-w-md mx-auto">
          Sorry, the page you are looking for does not exist. Let us help you
          find your way back to a comfortable stay at Hotel Prime Nest, Kakinada.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link href="/" className="btn-primary">
            Go to Homepage
          </Link>
          <Link href="/rooms" className="btn-secondary">
            View Our Rooms
          </Link>
        </div>
      </div>
    </section>
  );
}
