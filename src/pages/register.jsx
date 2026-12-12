import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";

import { registerUser } from "../api/authAPI";
import useAuthStore from "../store/authStore";
import TextInput from "../components/common/textInput";
import LoadingButton from "../components/common/loadingButton";
import { ToastContainer, useToast } from "../components/common/toast";

import { FiUser, FiMail, FiLock } from "react-icons/fi";
import { BsEye, BsEyeSlash } from "react-icons/bs";

const Register = () => {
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

  const handleRegister = async (data) => {
    try {
      setLoading(true);
      setServerError("");

      const response = await registerUser(data);
      setAuth(response.user, response.token);
      reset();
      navigate("/");
    } catch (error) {
      addToast("Account creation failed. Please try again", "error");
      setServerError(error.response?.data?.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="h-screen bg-sky-50 md:overflow-hidden">
        <div className="grid w-full h-screen md:grid-cols-2">
          <div className="hidden md:block h-screen">
            <img
              src="/register-large.webp"
              alt="Split Easy Register"
              loading="lazy"
              decoding="async"
              className="hidden md:block w-full h-full object-cover"
            />
          </div>

          <div className="flex justify-center md:items-center py-10 px-5 md:px-7 md:py-3">
            <div className="w-full max-w-md">
              <div className="mb-3">
                <h1 className="font-syne text-3xl md:text-4xl text-center font-bold text-cyan-700">
                  SplitEasy
                </h1>
              </div>
              <h2 className="font-syne text-2xl md:text-3xl font-bold text-slate-800 text-center">
                Create an account
              </h2>
              <p className="mt-1 text-sm text-slate-500 text-center font-roboto">
                Join SplitEasy and start managing your group expenses
              </p>
              {serverError && (
                <div className="mt-4 rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-600">
                  {serverError}
                </div>
              )}

              <form
                onSubmit={handleSubmit(handleRegister)}
                className="mt-4 space-y-5"
              >
                <TextInput
                  label="Full name"
                  name="name"
                  type="text"
                  placeholder="Enter your name"
                  icon={FiUser}
                  register={register}
                  rules={{
                    required: "Name is required",
                    minLength: {
                      value: 2,
                      message: "Name must contain at least 2 characters",
                    },
                  }}
                  error={errors.name}
                  inputClass="py-4 sm:py-3.5 rounded-xl"
                />
                <TextInput
                  label="Email address"
                  name="email"
                  type="email"
                  placeholder="Enter your email"
                  icon={FiMail}
                  register={register}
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
                    type={showPassword ? "text" : "password"}
                    placeholder="Create a password"
                    icon={FiLock}
                    register={register}
                    rules={{
                      required: "Password is required",
                      minLength: {
                        value: 6,
                        message: "Password must contain at least 6 characters",
                      },
                    }}
                    error={errors.password}
                    inputClass="py-4 sm:py-3.5 rounded-xl"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="absolute right-[1px] bg-slate-100 rounded-r-xl top-6 sm:top-7 outline-none text-slate-400 cursor-pointer transition-colors py-4 sm:py-3.5 pl-3 pr-4 hover:text-cyan-600"
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                  >
                    {showPassword ? (
                      <BsEyeSlash size={18} />
                    ) : (
                      <BsEye size={18} />
                    )}
                  </button>
                </div>

                <LoadingButton
                  type="submit"
                  loading={loading}
                  loadingText="Creating account..."
                  className="w-full rounded-xl bg-cyan-600 py-3 mb-5 mt-7.5 md:mt-8 md:mb-5.5 font-medium font-roboto text-white transition outline-none hover:bg-cyan-700"
                >
                  Create Account
                </LoadingButton>

                <p className="text-center font-syne text-sm text-slate-500">
                  Already have an account?{" "}
                  <Link
                    to="/login"
                    className="ml-1 font-semibold outline-none text-cyan-700 hover:text-cyan-800"
                  >
                    Sign in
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

export default Register;
