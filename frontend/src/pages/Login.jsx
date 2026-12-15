import { Link } from "react-router-dom";

function Login() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-6">
      <div className="bg-white border rounded-2xl shadow-sm p-8 w-full max-w-md">
        <h1 className="text-2xl font-bold text-center">
          Welcome Back
        </h1>
        <p className="text-slate-500 text-center mt-2">
          Login to your ResumeAI account
        </p>

        <form className="mt-8 space-y-5">
          <input type="email" placeholder="Email address" className="w-full border rounded-lg p-3" />
          <input type="password" placeholder="Password" className="w-full border rounded-lg p-3" />
          <button type="button" className="w-full bg-indigo-600 text-white p-3 rounded-lg font-semibold">
            Login
          </button>
        </form>

        <p className="text-center text-sm mt-6 text-slate-500">
          Don't have an account?{" "}
          <Link to="/register" className="text-indigo-600 font-semibold">
            Register
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Login;
