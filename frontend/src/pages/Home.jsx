import { Link } from "react-router-dom";
import { Sparkles, Target, FileCheck, ArrowRight, BrainCircuit } from "lucide-react";
import Navbar from "../components/Navbar";
import FeatureCard from "../components/FeatureCard";

function Home() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 py-24 text-center">
        <div className="inline-flex items-center gap-2 bg-indigo-100 text-indigo-700 px-4 py-2 rounded-full text-sm mb-7">
          <Sparkles size={16} />
          AI Powered Resume Analyzer
        </div>

        <h1 className="text-4xl md:text-6xl font-bold text-slate-900 leading-tight">
          Make Your Resume
          <span className="text-indigo-600">{" "}Stand Out</span>
        </h1>

        <p className="max-w-2xl mx-auto text-slate-500 text-lg mt-6 leading-8">
          Analyze your resume with AI, discover missing skills, improve ATS compatibility and prepare yourself for your dream job.
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-4 mt-9">
          <Link to="/upload" className="inline-flex items-center justify-center gap-2 bg-indigo-600 text-white px-7 py-4 rounded-xl font-semibold hover:bg-indigo-700">
            Analyze My Resume
            <ArrowRight size={19} />
          </Link>
          <Link to="/dashboard" className="border border-slate-300 bg-white px-7 py-4 rounded-xl font-semibold text-slate-700">
            View Dashboard
          </Link>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-6 pb-24">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-slate-900">
            Everything You Need to Improve Your Resume
          </h2>
          <p className="text-slate-500 mt-3">
            Smart analysis to help you become job-ready.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <FeatureCard
            icon={<Target size={25} />}
            title="ATS Compatibility"
            description="Evaluate your resume against job requirements using a transparent compatibility scoring system."
          />
          <FeatureCard
            icon={<BrainCircuit size={25} />}
            title="AI Recommendations"
            description="Get intelligent suggestions to improve your resume content and presentation."
          />
          <FeatureCard
            icon={<FileCheck size={25} />}
            title="Skill Gap Analysis"
            description="Identify matching and missing skills based on your target job description."
          />
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-white py-8 text-center">
        <p className="text-sm text-slate-500">
          © 2026 ResumeAI. Built with React and AI.
        </p>
      </footer>
    </div>
  );
}

export default Home;
