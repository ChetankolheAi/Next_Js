export default function Loading() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-black text-white">
      
      {/* Glow Circle */}
      <div className="relative flex items-center justify-center">
        <div className="h-24 w-24 rounded-full border-4 border-white/20 border-t-blue-500 animate-spin"></div>

        {/* glow effect */}
        <div className="absolute h-24 w-24 rounded-full blur-2xl bg-blue-500 opacity-30"></div>
      </div>

      {/* Text */}
      <p className="mt-6 text-lg font-semibold tracking-widest animate-pulse">
        Loading...
      </p>

      <p className="text-sm text-white/50 mt-1">
        Please wait a moment ✨
      </p>
    </div>
  );
}
