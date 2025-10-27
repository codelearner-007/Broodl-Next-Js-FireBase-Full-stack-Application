import React from "react";
import Button from "./Button";
import Calendar from "./Calendar";
import { Fugaz_One } from "next/font/google";
import Link from "next/link";
import CallToAction from "./CallToAction";

const fugaz = Fugaz_One({
  weight: ["400"], // optional
  subsets: ["latin"],
});

export default function Hero() {
  return (
    <div className="py-5 md:py-10 flex flex-col gap-8 sm:gap-10 ">
      <h1
        className={
          "text-5xl sm:text-6xl md:text-7xl text-center " + fugaz.className
        }
      >
        <span className="textGradient">Broodl</span> helps you track you
        <span className="textGradient"> daily </span>mood!
      </h1>
      <p className="text-lg sm:text-xl md:text-2xl text-center w-full mx-auto sm:max-w-[400px] md:max-w-[600px]">
        Create yor mood record and see how you feel on{" "}
        <span className="font-semibold">everyday of every year</span>
      </p>
      <CallToAction />
      <Calendar demo />
    </div>
  );
}
