import React from "react";

function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black/20 px-6 py-5 text-white backdrop-blur-xl">

      <div className="mx-auto flex max-w-7xl items-center justify-between">

        {/* Left */}
        <div>
          <p className="text-sm font-medium text-white/80">
            © 2026 AdminPanel
          </p>

          <p className="mt-1 text-xs text-white/40">
            Admin Management System
          </p>
        </div>

        {/* Center */}
        <div className="hidden items-center gap-2 md:flex">
          <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.8)]"></span>

          <span className="text-xs text-white/50">
            All systems operational
          </span>
        </div>

        {/* Right */}
        <div className="flex items-center gap-5">

          <button className="text-xs text-white/50 transition hover:text-white">
            Privacy
          </button>

          <button className="text-xs text-white/50 transition hover:text-white">
            Terms
          </button>

          <button className="text-xs text-white/50 transition hover:text-white">
            Help
          </button>

        </div>

      </div>

    </footer>
  );
}

export default Footer;