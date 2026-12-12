import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";

import { loginUser } from "../api/authAPI";
import useAuthStore from "../store/authStore";
import TextInput from "../components/common/textInput";
import LoadingButton from "../components/common/loadingButton";
import { ToastContainer, useToast } from "../components/common/toast";

import { FiMail, FiLock } from "react-icons/fi";
import { BsEye, BsEyeSlash } from "react-icons/bs";

const Login = () => {
  const navigate = useNavigate();
  const setAuth = useAuthStore((state) => state.setAuth);
  const { toasts, addToast, removeToast } = useToast();

  const [showPassword, setShowPassword] = useState(false);
  const [serverError, setServerError] = useState("");
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();

  const handleLogin = async (data) => {
    try {
      setLoading(true);
      setServerError("");

      const response = await loginUser(data);
      setAuth(response.user, response.token);
      reset();
      navigate("/");
    } catch (error) {
      addToast("Login failed. Please try again", "error");
      setServerError(error.response?.data?.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="flex h-screen justify-center items-center bg-sky-50">
        <div className="grid w-full h-screen md:grid-cols-2">
          <div className="h-screen hidden md:block">
            <img
              src="/login.webp"
              alt="Split Easy Login"
              className="h-full w-full object-cover"
              loading="lazy"
              decoding="async"
            />
          </div>
          <div className="flex justify-center py-15 px-5 md:px-7 h-full">
            <div className="w-full max-w-md">
              <div className="mb-3 md:mb-4">
                <h1 className="font-syne text-3xl md:text-4xl text-center font-bold text-cyan-700">
                  SplitEasy
                </h1>
              </div>
              <h2 className="font-syne text-3xl font-bold text-center text-slate-800">
                Welcome back!
              </h2>
              <p className="mt-2 font-roboto text-sm text-center text-slate-500">
                Sign in to continue managing your expenses
              </p>
              {serverError && (
                <div className="mt-6 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
                  {serverError}
                </div>
              )}

              <form
                onSubmit={handleSubmit(handleLogin)}
                className="mt-5 space-y-4"
              >
                <TextInput
                  label="Email"
                  name="email"
                  placeholder="Enter your email"
                  type="email"
                  register={register}
                  icon={FiMail}
                  rules={{
                    required: "Email is required",
                    pattern: {
                      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                      message: "Enter a valid email address",
                    },
                  }}
                  error={errors.email}
                  inputClass="py-4 sm:py-3.5 rounded-xl"
                />
                <div className="relative">
                  <TextInput
                    label="Password"
                    name="password"
                    placeholder="Enter your password"
                    type={showPassword ? "text" : "password"}
                    register={register}
                    rules={{
                      required: "Password is required",
                    }}
                    error={errors.password}
                    icon={FiLock}
                    inputClass="py-4 sm:py-3.5 rounded-xl pr-12"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-[1px] bg-slate-100 rounded-r-xl top-6 sm:top-7 outline-none cursor-pointer text-slate-400 transition py-4 sm:py-3.5 pl-3 pr-4 hover:text-cyan-700"
                  >
                    {showPassword ? (
                      <BsEyeSlash size={18} />
                    ) : (
                      <BsEye size={18} />
                    )}
                  </button>
                </div>

                <LoadingButton
                  loading={loading}
                  loadingText="Signing in..."
                  type="submit"
                  className="w-full rounded-xl bg-cyan-600 py-3 mb-5 mt-7.5 md:mt-8 md:mb-5.5 font-medium font-roboto text-white transition hover:bg-cyan-700"
                >
                  Sign In
                </LoadingButton>
                <p className="mt-3 text-center font-syne text-sm text-slate-500">
                  Don't have an account?{" "}
                  <Link
                    to="/register"
                    className="ml-1 font-semibold text-cyan-700 hover:text-cyan-800"
                  >
                    Create account
                  </Link>
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
      <ToastContainer toasts={toasts} onClose={removeToast} />
    </>
  );
};

export default Login;
