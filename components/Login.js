import React from "react";
import { Fugaz_One } from "next/font/google";
import Button from "./Button";

const fugaz = Fugaz_One({
  weight: ["400"], // optional
  subsets: ["latin"],
});

export default function Login() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center gap-4">
      <h3 className={"text-4xl sm:text-5xl md:text-6xl " + fugaz.className}>
        Log In / Register
      </h3>
      <p>You&#39;re one Step away!</p>
      <input
        className="w-full max-w-[420px] mx-auto px-4 py-3 sm:py-3.5 rounded-full border border-indigo-400/70 bg-white/70 text-slate-800 placeholder:text-slate-400 shadow-sm transition-all duration-300 ease-in-out hover:border-indigo-500 hover:shadow-md focus:border-indigo-600 focus:ring-2 focus:ring-indigo-300 focus:shadow-lg outline-none backdrop-blur-sm"
        placeholder="Enter your email"
        type="email"
      />

      <input
        className="w-full max-w-[420px] mx-auto px-4 py-3 sm:py-3.5 rounded-full border border-indigo-400/70 bg-white/70 text-slate-800 placeholder:text-slate-400 shadow-sm transition-all duration-300 ease-in-out hover:border-indigo-500 hover:shadow-md focus:border-indigo-600 focus:ring-2 focus:ring-indigo-300 focus:shadow-lg outline-none backdrop-blur-sm"
        placeholder="Password"
        type="password"
      />
      <div className="max-w-[400px] w-full mx-auto">
        <Button text="Submit" full />
      </div>
      <p className="text-center">
        Don&#39;t have an account?{" "}
        <span className="text-indigo-600">Sign Up</span>
      </p>
    </div>
  );
}
