"use client";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { motion } from "framer-motion";
import LogoHeading from "@/app/_shared/logo";
import axios from "axios";
import { toast } from "sonner";
import Image from "next/image";
import { useRouter } from "next/navigation";

type SignupFormInputs = {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  avatarUrl: string;
  bio: string;
  location: string;
};

const SignupForm: React.FC = () => {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<SignupFormInputs>();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const router = useRouter();

  const onSubmit = async (data: SignupFormInputs) => {
    try {
      const res = await axios.post(`/api/signup`, { ...data });
      if (res.data.success) {
        toast.success(res.data.message);
        router.push("/")
      }
    } catch (error) {
      if (axios.isAxiosError(error) && error.response) {
        toast.error(error.response.data.message);
      } else {
        toast.error("An unexpected error occurred.");
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-black relative overflow-hidden px-4">
      {/* Gradient background glows */}
      <div className="absolute inset-0">
        <div className="absolute -top-32 -left-32 w-96 h-96 bg-blue-600/30 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl"></div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="relative z-10 bg-gray-900/70 backdrop-blur-xl border border-gray-700/50 p-8 rounded-2xl shadow-2xl w-full max-w-xl my-8 space-y-6"
      >
        <div className="text-center">
          <LogoHeading />
          <p className="mt-2 text-sm text-gray-400">Sign up to get started</p>
        </div>

        <form
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className="space-y-5"
        >
          {/* Name */}
          <div>
            <label className="block text-sm font-medium text-gray-300">
              Full Name
            </label>
            <input
              type="text"
              placeholder="John Doe"
              {...register("name", { required: "Name is required" })}
              className={`mt-1 w-full px-4 py-2 bg-gray-800/60 text-gray-100 border ${
                errors.name ? "border-red-500" : "border-gray-600"
              } rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500`}
            />
            {errors.name && (
              <p className="mt-1 text-sm text-red-500">{errors.name.message}</p>
            )}
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-gray-300">
              Email address
            </label>
            <input
              type="email"
              placeholder="you@example.com"
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: "Enter a valid email",
                },
              })}
              className={`mt-1 w-full px-4 py-2 bg-gray-800/60 text-gray-100 border ${
                errors.email ? "border-red-500" : "border-gray-600"
              } rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500`}
            />
            {errors.email && (
              <p className="mt-1 text-sm text-red-500">
                {errors.email.message}
              </p>
            )}
          </div>

          {/* Avatar URL + Preview */}
          <div className="flex items-center gap-4">
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-300">
                Avatar URL
              </label>
              <input
                type="url"
                placeholder="https://example.com/avatar.jpg"
                {...register("avatarUrl", {
                  required: "Avatar URL is required",
                })}
                className={`mt-1 w-full px-4 py-2 bg-gray-800/60 text-gray-100 border ${
                  errors.avatarUrl ? "border-red-500" : "border-gray-600"
                } rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500`}
              />
              {errors.avatarUrl && (
                <p className="mt-1 text-sm text-red-500">
                  {errors.avatarUrl.message}
                </p>
              )}
            </div>
            <Image
              src={
                watch("avatarUrl") ||
                "https://images.pexels.com/photos/3761264/pexels-photo-3761264.jpeg"
              }
              alt="Avatar preview"
              width={100}
              height={100}
              className="w-16 h-16 rounded-xl object-cover border border-gray-600 mt-6"
            />
          </div>

          {/* Bio */}
          <div>
            <label className="block text-sm font-medium text-gray-300">
              Bio
            </label>
            <textarea
              placeholder="Tell us a bit about yourself..."
              {...register("bio", {
                maxLength: {
                  value: 160,
                  message: "Bio must be under 160 characters",
                },
              })}
              className={`mt-1 w-full px-4 py-2 bg-gray-800/60 text-gray-100 border ${
                errors.bio ? "border-red-500" : "border-gray-600"
              } rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500`}
              rows={3}
            />
            {errors.bio && (
              <p className="mt-1 text-sm text-red-500">{errors.bio.message}</p>
            )}
          </div>

          {/* Location */}
          <div>
            <label className="block text-sm font-medium text-gray-300">
              Location
            </label>
            <input
              type="text"
              placeholder="e.g., New York, USA"
              {...register("location")}
              className={`mt-1 w-full px-4 py-2 bg-gray-800/60 text-gray-100 border ${
                errors.location ? "border-red-500" : "border-gray-600"
              } rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500`}
            />
          </div>

          {/* Password */}
          <div className="relative">
            <label className="block text-sm font-medium text-gray-300">
              Password
            </label>
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              {...register("password", {
                required: "Password is required",
                minLength: {
                  value: 6,
                  message: "Password must be at least 6 characters",
                },
              })}
              className={`mt-1 w-full px-4 py-2 bg-gray-800/60 text-gray-100 border ${
                errors.password ? "border-red-500" : "border-gray-600"
              } rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500`}
            />
            <span
              className="absolute right-4 top-9 text-gray-400 hover:text-gray-200 transition cursor-pointer"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </span>
            {errors.password && (
              <p className="mt-1 text-sm text-red-500">
                {errors.password.message}
              </p>
            )}
          </div>

          {/* Confirm Password */}
          <div className="relative">
            <label className="block text-sm font-medium text-gray-300">
              Confirm Password
            </label>
            <input
              type={showConfirmPassword ? "text" : "password"}
              placeholder="Re-enter your password"
              {...register("confirmPassword", {
                required: "Confirm your password",
                validate: (value) =>
                  value === watch("password") || "Passwords do not match",
              })}
              className={`mt-1 w-full px-4 py-2 bg-gray-800/60 text-gray-100 border ${
                errors.confirmPassword ? "border-red-500" : "border-gray-600"
              } rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500`}
            />
            <span
              className="absolute right-4 top-9 text-gray-400 hover:text-gray-200 transition cursor-pointer"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            >
              {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
            </span>
            {errors.confirmPassword && (
              <p className="mt-1 text-sm text-red-500">
                {errors.confirmPassword.message}
              </p>
            )}
          </div>

          {/* Submit */}
          <motion.button
            type="submit"
            disabled={isSubmitting}
            whileTap={{ scale: 0.95 }}
            className="w-full flex justify-center items-center gap-2 px-4 py-2 text-white bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 rounded-lg font-medium transition duration-200 shadow-lg disabled:opacity-50"
          >
            {isSubmitting ? (
              <>
                <span className="loader"></span>
                Creating account...
              </>
            ) : (
              "Sign Up"
            )}
          </motion.button>
        </form>

        {/* Already have account */}
        <div className="text-center text-sm text-gray-400">
          Already have an account?{" "}
          <a
            href="/login"
            className="text-blue-400 hover:underline hover:text-blue-300 font-medium"
          >
            Log in here
          </a>
        </div>
      </motion.div>
    </div>
  );
};

export default SignupForm;
