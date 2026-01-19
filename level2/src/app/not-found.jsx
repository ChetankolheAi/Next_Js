import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-gray-900 to-black px-6">
      <div className="text-center">

        <h1 className="text-8xl font-black text-white drop-shadow-lg">
          404
        </h1>

        <p className="mt-4 text-2xl font-semibold text-white">
          Page Not Found 😢
        </p>

        <p className="mt-2 text-white/60">
          The page you are looking for doesn’t exist or has been moved.
        </p>

        <div className="mt-8 flex justify-center gap-4">
          <Link
            href="/"
            className="px-6 py-3 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 transition"
          >
            Go Home
          </Link>

          <Link
            href="/about"
            className="px-6 py-3 rounded-xl border border-white/20 text-white font-semibold hover:bg-white/10 transition"
          >
            About
          </Link>
        </div>
      </div>
    </div>
  );
}
