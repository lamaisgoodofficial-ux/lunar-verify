export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-black/40 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 via-purple-500 to-cyan-400 text-lg font-bold text-white shadow-lg shadow-indigo-500/30">
            L
          </div>

          <div>
            <h1 className="text-lg font-bold text-white">
              Lunar Verify
            </h1>

            <p className="text-xs text-zinc-400">
              Roblox Verification
            </p>
          </div>
        </div>

        {/* Navigation */}
        <nav className="hidden gap-8 text-sm text-zinc-300 md:flex">
          <a href="#" className="transition hover:text-white">
            Features
          </a>

          <a href="#" className="transition hover:text-white">
            Docs
          </a>

          <a href="#" className="transition hover:text-white">
            Dashboard
          </a>

          <a href="#" className="transition hover:text-white">
            Support
          </a>
        </nav>

        {/* Button */}
        <button className="rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 px-5 py-2 text-sm font-semibold text-white transition hover:scale-105">
          Login
        </button>
      </div>
    </header>
  );
}