import React from "react";
import { useForm } from "react-hook-form";

export default function Signup() {
  const { register, handleSubmit, formState: { errors } } = useForm();

  const onSubmit = (data) => {
    console.log("Form Data:", data);
    alert("Sign-in Successful!");
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-gray-50 p-6">
      <div className="bg-white p-8 rounded-lg shadow-xl w-full max-w-md border border-gray-100">
        <h2 className="text-3xl font-bold mb-2 text-center text-[#151875]">
          Create An Account
        </h2>
        <p className="text-gray-400 text-sm text-center mb-6">
          Please create an account using account details below.
        </p>
        
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          
          {/* इमेल फिल्ड */}
          <div>
            <input
              type="text"
              {...register("email", { 
                required: "Email Address is required", 
                pattern: {
                  value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                  message: "Please enter a valid email address"
                }
              })}
              className="w-full p-3 border border-gray-300 rounded-md focus:border-[#fb2e86] outline-none text-sm text-gray-700"
              placeholder="Email Address"
            />
            {errors.email && (
              <p className="text-red-500 text-xs mt-1 font-medium">⚠️ {errors.email.message}</p>
            )}
          </div>

          {/* पासवर्ड फिल्ड */}
          <div>
            <input
              type="password"
              {...register("password", { 
                required: "Password is required",
                minLength: {
                  value: 6,
                  message: "Password must be at least 6 characters"
                }
              })}
              className="w-full p-3 border border-gray-300 rounded-md focus:border-[#fb2e86] outline-none text-sm text-gray-700"
              placeholder="Password"
            />
            {errors.password && (
              <p className="text-red-500 text-xs mt-1 font-medium">⚠️ {errors.password.message}</p>
            )}
          </div>

          <div className="text-left text-sm text-gray-400 hover:underline cursor-pointer">
            Forgot your password?
          </div>
          
            <button
  type="submit"
  className="w-full bg-blue-950 text-white p-3 rounded-md hover:bg-blue-800 transition-colors font-semibold mt-4 shadow-md cursor-pointer"
>
  Sign Up
</button>
        </form>
      </div>
    </div>
  );
}