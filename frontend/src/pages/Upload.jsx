import { useState } from "react";
import { Link } from "react-router-dom";
import { UploadCloud, FileText, X, Sparkles, ArrowLeft } from "lucide-react";
import Navbar from "../components/Navbar";

function Upload() {
  const [file, setFile] = useState(null);
  const [jobTitle, setJobTitle] = useState("");
  const [jobDescription, setJobDescription] = useState("");
  const [error, setError] = useState("");
  const [dragging, setDragging] = useState(false);

  const handleFile = (selectedFile) => {
    setError("");
    if (!selectedFile) return;

    const allowedTypes = [
      "application/pdf",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
    ];
    const extensionValid = /\.(pdf|docx)$/i.test(selectedFile.name);

    if (!extensionValid || !allowedTypes.includes(selectedFile.type)) {
      setError("Only PDF and DOCX files are allowed.");
      setFile(null);
      return;
    }

    if (selectedFile.size > 5 * 1024 * 1024) {
      setError("File size must be less than 5 MB.");
      setFile(null);
      return;
    }

    setFile(selectedFile);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setError("");

    if (!file) {
      setError("Please upload your resume.");
      return;
    }

    if (!jobTitle.trim() || !jobDescription.trim()) {
      setError("Please enter job title and job description.");
      return;
    }

    // API integration will be added in a later phase.
    setError("Upload form validated successfully. Backend integration is coming next.");
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      <main className="max-w-3xl mx-auto px-6 py-14">
        <Link to="/" className="flex items-center gap-2 text-slate-500 mb-8 hover:text-indigo-600">
          <ArrowLeft size={18} />
          Back to Home
        </Link>

        <div className="text-center mb-10">
          <div className="inline-flex bg-indigo-100 text-indigo-600 p-3 rounded-xl mb-4">
            <Sparkles size={28} />
          </div>
          <h1 className="text-3xl font-bold text-slate-900">
            Analyze Your Resume
          </h1>
          <p className="text-slate-500 mt-3">
            Upload your resume and enter the target job details.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="bg-white border rounded-2xl shadow-sm p-6 md:p-8">
          {/* File upload */}
          <label className="block font-semibold mb-3">
            Upload Resume
          </label>

          <div
            onDragOver={(event) => {
              event.preventDefault();
              setDragging(true);
            }}
            onDragLeave={() => setDragging(false)}
            onDrop={(event) => {
              event.preventDefault();
              setDragging(false);
              handleFile(event.dataTransfer.files[0]);
            }}
            className={`border-2 border-dashed rounded-xl p-10 text-center transition ${
              dragging ? "border-indigo-600 bg-indigo-50" : "border-slate-300 hover:bg-indigo-50"
            }`}
          >
            <input
              id="resume"
              type="file"
              accept=".pdf,.docx"
              className="hidden"
              onChange={(event) => handleFile(event.target.files[0])}
            />

            <label htmlFor="resume" className="cursor-pointer flex flex-col items-center">
              <UploadCloud size={42} className="text-indigo-600 mb-4" />
              <p className="font-semibold text-slate-700">
                Drag and drop your resume here
              </p>
              <p className="text-sm text-slate-400 mt-2">
                or click to browse files
              </p>
              <p className="text-xs text-slate-400 mt-3">
                PDF or DOCX • Maximum 5 MB
              </p>
            </label>
          </div>

          {file && (
            <div className="mt-4 flex justify-between items-center bg-green-50 border border-green-200 rounded-lg p-4">
              <div className="flex items-center gap-3">
                <FileText className="text-green-600" />
                <div>
                  <p className="text-sm font-medium text-slate-700">
                    {file.name}
                  </p>
                  <p className="text-xs text-slate-500">
                    {(file.size / 1024).toFixed(1)} KB
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setFile(null)}
                className="text-slate-500 hover:text-red-600"
                aria-label="Remove resume"
              >
                <X size={20} />
              </button>
            </div>
          )}

          {/* Job details */}
          <div className="mt-8">
            <label className="block font-semibold mb-2">
              Target Job Title
            </label>
            <input
              type="text"
              value={jobTitle}
              onChange={(event) => setJobTitle(event.target.value)}
              placeholder="e.g. Java Full Stack Developer"
              className="w-full border border-slate-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div className="mt-6">
            <label className="block font-semibold mb-2">
              Job Description
            </label>
            <textarea
              value={jobDescription}
              onChange={(event) => setJobDescription(event.target.value)}
              placeholder="Paste the complete job description here..."
              rows={7}
              className="w-full border border-slate-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-indigo-500 resize-y"
            />
          </div>

          {error && (
            <div role="status" className="mt-5 bg-amber-50 border border-amber-200 text-amber-800 rounded-lg p-3 text-sm">
              {error}
            </div>
          )}

          <button
            type="submit"
            className="w-full mt-7 bg-indigo-600 text-white rounded-xl py-4 font-semibold hover:bg-indigo-700 transition flex justify-center items-center gap-2"
          >
            <Sparkles size={19} />
            Analyze Resume
          </button>
        </form>
      </main>
    </div>
  );
}

export default Upload;
