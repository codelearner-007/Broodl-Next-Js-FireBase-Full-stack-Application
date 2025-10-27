"use client";

import React, { useState } from "react";
import Button from "./Button";
import { useAuth } from "@/context/AuthContext";
import { Fugaz_One } from "next/font/google";

const fugaz = Fugaz_One({
  weight: ["400"], // optional
  subsets: ["latin"],
});

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isregister, setIsRegister] = useState(false);
  const [authenticating, setAuthenticating] = useState(false);
  const { signup, login } = useAuth();

  async function handleSubmit() {
    if (!email || !password || password.length < 6) {
      return;
    }
    setAuthenticating(true);
    try {
      if (isregister) {
        console.log("Signing New User");
        await signup(email, password);
      } else {
        console.log("Logged IN in Existing User");
        await login(email, password);
      }
    } catch (error) {
      console.log(error.message);
    } finally {
      setAuthenticating(false);
    }
  }

  return (
    <div className="flex flex-col flex-1 items-center justify-center gap-4">
      <h3 className={"text-4xl sm:text-5xl md:text-6xl " + fugaz.className}>
        {isregister ? "Register" : "Log In"}
      </h3>
      <p>You&#39;re one Step away!</p>
      <input
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="w-full max-w-[420px] mx-auto px-4 py-3 sm:py-3.5 rounded-full border border-indigo-400/70 bg-white/70 text-slate-800 placeholder:text-slate-400 shadow-sm transition-all duration-300 ease-in-out hover:border-indigo-500 hover:shadow-md focus:border-indigo-600 focus:ring-2 focus:ring-indigo-300 focus:shadow-lg outline-none backdrop-blur-sm"
        placeholder="Enter your email"
        type="email"
      />

      <input
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        className="w-full max-w-[420px] mx-auto px-4 py-3 sm:py-3.5 rounded-full border border-indigo-400/70 bg-white/70 text-slate-800 placeholder:text-slate-400 shadow-sm transition-all duration-300 ease-in-out hover:border-indigo-500 hover:shadow-md focus:border-indigo-600 focus:ring-2 focus:ring-indigo-300 focus:shadow-lg outline-none backdrop-blur-sm"
        placeholder="Password"
        type="password"
      />
      <div className="max-w-[400px] w-full mx-auto">
        <Button
          clickHandler={handleSubmit}
          text={authenticating ? "submitting" : "Submit"}
          full
        />
      </div>
      <p className="text-center">
        {isregister ? "Already have an account" : "Don''t have an account? "}
        <button
          onClick={() => setIsRegister(!isregister)}
          className="text-indigo-600"
        >
          {isregister ? "Sign In" : "Sign Up"}
        </button>
      </p>
    </div>
  );
}
