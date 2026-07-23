export default function LoginPage(){
    return (
      <div className="flex justify-center items-center min-h-screen bg-slate-100 px-4">
        <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-xl">
          <div className="mb-8 text-center">
            <h1 className="text-3xl font-bold text-blue-600">
              Container Management
            </h1>

            <p className="mt-2 text-gray-500">
              Welcome back! Please login to continue.
            </p>
          </div>
          <div className="mb-5">
            <label
              htmlFor="email"
              className="mb-2 block text-sm font-medium text-gray-700"
            >
              Email Address
            </label>
            <input
              id="email"
              type="email"
              placeholder="Enter your email"
              className="w-full rounded-lg border text-gray-700 border-gray-300 px-4 py-3 outline-none transition focus:border-blue-500"
            ></input>
          </div>
          <div className="mb-5">
            <label
              htmlFor="password"
              className="mb-2 block text-sm font-medium text-gray-700"
            >
              Password
            </label>
            <input
              id="password"
              type="password"
              placeholder="Enter your password"
              className="w-full rounded-lg border text-gray-700 border-gray-300 px-4 py-3 outline-none transition focus:border-blue-500"
            ></input>
          </div>
          <div className="mb-6 flex items-center justify-between">
            <label className="flex items-center gap-2 text-sm text-gray-600">
              <input type="checkbox" className="h-4 w-4" />
              Remember Me
            </label>

            <button
              type="button"
              className="text-sm font-medium text-blue-600 hover:underline"
            >
              Forgot Password?
            </button>
          </div>
          {/* Login Button */}
          <button className="w-full rounded-lg bg-blue-600 py-3 font-semibold text-white transition hover:bg-blue-700">
            Login
          </button>
        </div>
      </div>
    );
}