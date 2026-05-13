import { login } from "@/lib/auth";

export default function SigninPage() {
  return (
    <div className="min-h-[calc(100vh-10rem)] flex items-center justify-center ">
      <div className="max-w-md w-full space-y-8 bg-white p-8 rounded-xl shadow-lg mx-4">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-slate-900 mb-2 tracking-wider">
            Welcome to Durham Region
            <br />
            <span className="text-3xl">Garage Sale</span>
          </h2>
          <p className="text-slate-600 mt-10">
            Sign in to post items to sell or buy items
          </p>
        </div>
        <div className="mt-8">
          <button
            onClick={login}
            className="w-full flex items-center justify-center gap-3 px-4 py-3 border border-slate-300 rounded-lg text-slate-700 bg-white hover:bg-slate-50 transition-colors duration-200"
          >
            <svg
              fill="#000000"
              width="50px"
              height="50px"
              viewBox="-2 -2 24 24"
              xmlns="http://www.w3.org/2000/svg"
              preserveAspectRatio="xMinYMin"
            >
              <path d="M4.376 8.068A5.944 5.944 0 0 0 4.056 10c0 .734.132 1.437.376 2.086a5.946 5.946 0 0 0 8.57 3.045h.001a5.96 5.96 0 0 0 2.564-3.043H10.22V8.132h9.605a10.019 10.019 0 0 1-.044 3.956 9.998 9.998 0 0 1-3.52 5.71A9.958 9.958 0 0 1 10 20 9.998 9.998 0 0 1 1.118 5.401 9.998 9.998 0 0 1 10 0c2.426 0 4.651.864 6.383 2.302l-3.24 2.652a5.948 5.948 0 0 0-8.767 3.114z" />
            </svg>
            <span className="text-base font-medium">Continue with Google</span>
          </button>
        </div>
        <div className="mt-6 text-center text-sm text-slate-500">
          By signing in, you agree to our&nbsp;
          <a href="#" className="text-indigo-600 hover:text-indigo-500">
            Terms of Service&nbsp;
          </a>
          and&nbsp;
          <a href="#" className="text-indigo-600 hover:text-indigo-500">
            Privacy Policy
          </a>
        </div>
      </div>
    </div>
  );
}
