import React, { useContext } from "react";
import { AuthStore } from "../context/AuthContext";
import { useNavigate } from "react-router";
import { useForm } from "react-hook-form";
import { PencilLine } from "lucide-react";
const Register = () => {
  const { signup } = useContext(AuthStore);
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    watch,
    setError,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
      accountType: "reader",
    },
  });

    const password = watch("password");

  const onSubmit = async (data) => {
    const result = signup(data.name, data.email, data.password, data.accountType);
    if (result.success) {
      if (data.accountType === "author") {
        navigate("/dashboard");
      } else {
        navigate("/");
      }
    } else {
      setError("root", {
        message: result.message,
      });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl overflow-hidden">
        <div className="px-8 pt-8 pb-6 text-center border-b border-slate-100">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#0056a4]">
            <PencilLine className="text-white" />
          </div>
          <h1 className="text-2xl font-semibold bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent">
            Create an Account
          </h1>
          <p className="text-slate-500 mt-2 text-sm">
            Join Inkwell to start reading or writing
          </p>
        </div>
        <form onSubmit={handleSubmit(onSubmit)} className="p-8 space-y-5">
          <div>
            <label
              htmlFor="name"
              className="block text-sm font-medium text-slate-700 mb-1"
            >
              Name
            </label>
            <input
              id="name"
              type="text"
              placeholder="John Doe"
              className={`w-full px-4 py-2.5 rounded-xl border ${
                errors.name
                  ? "border-red-400 focus:ring-red-400"
                  : "border-slate-200 focus:ring-indigo-400"
              } bg-slate-50/50 focus:bg-white transition-all duration-200 outline-none focus:ring-2 focus:border-transparent`}
              {...register("name", { required: "Name is required" })}
            />
            {errors.name && (
              <p className="mt-1 text-sm text-red-500">{errors.name.message}</p>
            )}
          </div>

          {/* Email Field */}
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-slate-700 mb-1"
            >
              Email
            </label>
            <input
              id="email"
              type="email"
              placeholder="you@example.com"
              className={`w-full px-4 py-2.5 rounded-xl border ${
                errors.email
                  ? "border-red-400 focus:ring-red-400"
                  : "border-slate-200 focus:ring-indigo-400"
              } bg-slate-50/50 focus:bg-white transition-all duration-200 outline-none focus:ring-2 focus:border-transparent`}
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                  message: "Invalid email address",
                },
              })}
            />
            {errors.email && (
              <p className="mt-1 text-sm text-red-500">
                {errors.email.message}
              </p>
            )}
          </div>

          {/* Password Field */}
          <div>
            <label
              htmlFor="password"
              className="block text-sm font-medium text-slate-700 mb-1"
            >
              Password
            </label>
            <input
              id="password"
              type="password"
              placeholder="Create a password"
              className={`w-full px-4 py-2.5 rounded-xl border ${
                errors.password
                  ? "border-red-400 focus:ring-red-400"
                  : "border-slate-200 focus:ring-indigo-400"
              } bg-slate-50/50 focus:bg-white transition-all duration-200 outline-none focus:ring-2 focus:border-transparent`}
              {...register("password", {
                required: "Password is required",
                minLength: {
                  value: 6,
                  message: "Password must be at least 6 characters",
                },
              })}
            />
            {errors.password && (
              <p className="mt-1 text-sm text-red-500">
                {errors.password.message}
              </p>
            )}
          </div>

          {/* Confirm Password Field */}
          <div>
            <label
              htmlFor="confirmPassword"
              className="block text-sm font-medium text-slate-700 mb-1"
            >
              Confirm Password
            </label>
            <input
              id="confirmPassword"
              type="password"
              placeholder="Confirm your password"
              className={`w-full px-4 py-2.5 rounded-xl border ${
                errors.confirmPassword
                  ? "border-red-400 focus:ring-red-400"
                  : "border-slate-200 focus:ring-indigo-400"
              } bg-slate-50/50 focus:bg-white transition-all duration-200 outline-none focus:ring-2 focus:border-transparent`}
              {...register("confirmPassword", {
                required: "Please confirm your password",
                validate: (value) =>
                  value === password || "Passwords do not match",
              })}
            />
            {errors.confirmPassword && (
              <p className="mt-1 text-sm text-red-500">
                {errors.confirmPassword.message}
              </p>
            )}
          </div>

          {/* Account Type */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Account Type
            </label>
            <div className="grid grid-cols-2 gap-3">
              <label
                className={`flex flex-col items-center p-3 rounded-xl border-2 cursor-pointer transition-all duration-200 ${
                  watch("accountType") === "reader"
                    ? "border-[#0056a4] bg-indigo-50/50"
                    : "border-slate-200 hover:border-slate-300 bg-white"
                }`}
              >
                <input
                  type="radio"
                  value="reader"
                  className="sr-only"
                  {...register("accountType")}
                />
                <span className="font-semibold text-slate-700">Reader</span>
                <span className="text-xs text-slate-500 mt-1">
                  Read articles
                </span>
              </label>

              <label
                className={`flex flex-col items-center p-3 rounded-xl border-2 cursor-pointer transition-all duration-200 ${
                  watch("accountType") === "author"
                    ? "border-[#0056a4] bg-indigo-50/50"
                    : "border-slate-200 hover:border-slate-300 bg-white"
                }`}
              >
                <input
                  type="radio"
                  value="author"
                  className="sr-only"
                  {...register("accountType")}
                />
                <span className="font-semibold text-slate-700">Author</span>
                <span className="text-xs text-slate-500 mt-1">
                  Write & publish
                </span>
              </label>
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full mt-2 py-3 px-4 bg-[#0056a4] text-white font-semibold rounded-xl shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200 disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:translate-y-0"
          >
            {isSubmitting ? (
              <span className="flex items-center justify-center gap-2">
                <svg
                  className="animate-spin h-5 w-5 text-white"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  ></circle>
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  ></path>
                </svg>
                Creating Account...
              </span>
            ) : (
              "Create Account"
            )}
          </button>

          {/* Sign In Link */}
          <p className="text-center text-sm text-slate-500 mt-4">
            Already have an account?{" "}
            <a
              onClick={() => navigate('/login')}
              className="font-medium text-indigo-600 hover:text-indigo-500 transition-colors duration-200"
            >
              Sign in
            </a>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Register;
