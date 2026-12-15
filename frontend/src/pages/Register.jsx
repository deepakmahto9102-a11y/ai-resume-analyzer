import { Link } from "react-router-dom";

function Register() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-6">
      <div className="bg-white border rounded-2xl shadow-sm p-8 w-full max-w-md">
        <h1 className="text-2xl font-bold text-center">
          Create Account
        </h1>
        <p className="text-slate-500 text-center mt-2">
          Start improving your resume with AI.
        </p>

        <form className="mt-8 space-y-5">
          <input type="text" placeholder="Full Name" className="w-full border rounded-lg p-3" />
          <input type="email" placeholder="Email address" className="w-full border rounded-lg p-3" />
          <input type="password" placeholder="Create Password" className="w-full border rounded-lg p-3" />
          <button type="button" className="w-full bg-indigo-600 text-white p-3 rounded-lg font-semibold">
            Create Account
          </button>
        </form>

        <p className="text-center text-sm mt-6 text-slate-500">
          Already have an account?{" "}
          <Link to="/login" className="text-indigo-600 font-semibold">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Register;
