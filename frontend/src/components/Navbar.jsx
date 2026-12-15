import { Link } from "react-router-dom";
import { FileText } from "lucide-react";

function Navbar() {
  return (
    <nav className="bg-white border-b border-slate-200 px-6 md:px-10 py-4">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2">
          <div className="bg-indigo-600 text-white p-2 rounded-lg">
            <FileText size={22} />
          </div>
          <span className="text-xl font-bold text-slate-900">
            Resume<span className="text-indigo-600">AI</span>
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          <Link to="/" className="text-slate-600 hover:text-indigo-600">
            Home
          </Link>
          <Link to="/dashboard" className="text-slate-600 hover:text-indigo-600">
            Dashboard
          </Link>
          <Link to="/upload" className="text-slate-600 hover:text-indigo-600">
            Analyze Resume
          </Link>
        </div>

        <div className="flex gap-3">
          <Link to="/login" className="px-4 py-2 text-slate-700 font-medium">
            Login
          </Link>
          <Link to="/register" className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700">
            Get Started
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
