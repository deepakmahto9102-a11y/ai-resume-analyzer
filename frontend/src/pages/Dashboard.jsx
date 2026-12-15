import { Link } from "react-router-dom";
import { FileText, UploadCloud, LayoutDashboard, History, Sparkles } from "lucide-react";
import Navbar from "../components/Navbar";

function Dashboard() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      <main className="max-w-7xl mx-auto px-6 py-10">
        <div className="flex flex-col md:flex-row justify-between gap-5 mb-10">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">
              Dashboard
            </h1>
            <p className="text-slate-500 mt-2">
              Welcome to your AI Resume Analyzer.
            </p>
          </div>

          <Link to="/upload" className="bg-indigo-600 text-white px-5 py-3 rounded-xl flex items-center justify-center gap-2">
            <UploadCloud size={20} />
            Analyze New Resume
          </Link>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <StatCard icon={<FileText />} title="Total Resumes" value="0" />
          <StatCard icon={<Sparkles />} title="Analyses Completed" value="0" />
          <StatCard icon={<History />} title="Recent Reports" value="0" />
        </div>

        {/* History */}
        <div className="bg-white border rounded-2xl p-8 mt-10">
          <div className="flex items-center gap-3 mb-6">
            <LayoutDashboard className="text-indigo-600" />
            <h2 className="text-xl font-bold">
              Recent Analysis
            </h2>
          </div>

          <div className="text-center py-12">
            <FileText size={48} className="mx-auto text-slate-300 mb-4" />
            <h3 className="font-semibold text-slate-700">
              No analysis available
            </h3>
            <p className="text-slate-500 text-sm mt-2">
              Upload your first resume to get started.
            </p>
            <Link to="/upload" className="inline-block mt-5 text-indigo-600 font-semibold">
              Upload Resume →
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}

function StatCard({ icon, title, value }) {
  return (
    <div className="bg-white border rounded-xl p-6">
      <div className="text-indigo-600 mb-4">
        {icon}
      </div>
      <p className="text-slate-500 text-sm">
        {title}
      </p>
      <h2 className="text-3xl font-bold mt-2">
        {value}
      </h2>
    </div>
  );
}

export default Dashboard;
