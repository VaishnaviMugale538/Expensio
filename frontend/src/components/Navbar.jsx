import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav
      className="
        bg-gradient-to-r from-slate-900 to-slate-950
        border-b border-slate-800
        px-6 py-4
        sticky top-0 z-50
        shadow-md shadow-black/30
      "
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        {/* Brand */}
        <h1 className="text-xl font-semibold text-green-400">
          Expensio
        </h1>

        {/* Navigation */}
        <div className="flex items-center gap-6 text-sm">
          <Link
            to="/"
            className="text-gray-300 hover:text-white transition-colors"
          >
            Dashboard
          </Link>

          <Link
            to="/reports"
            className="text-gray-300 hover:text-white transition-colors"
          >
            Reports
          </Link>

          <button className="text-red-400 hover:text-red-300 transition-colors">
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
}
