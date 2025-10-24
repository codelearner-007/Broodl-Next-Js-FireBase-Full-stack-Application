import React from "react";
import { Fugaz_One } from "next/font/google";
import Calendar from "./Calendar";

const fugaz = Fugaz_One({
  weight: ["400"], // optional
  subsets: ["latin"],
});

export default function Dashboard() {
  const statuses = {
    num_days: 14,
    time_remaining: "13:14:26",
    date: new Date().toDateString(),
  };

  const moods = {
    "&*@#$": "😭",
    Sad: "🥲",
    Existing: "😶",
    Good: "😊",
    Elated: "😍",
    // hello: "😍",
  };

  return (
    <div className="flex flex-col flex-1 gap-8 sm:gap-12 md:gap-16">
      <div className="grid grid-cols-3 p-4 gap-4 bg-indigo-50 text-indigo-500 rounded-lg">
        {Object.keys(statuses).map((status, statusIndex) => {
          return (
            <div key={statusIndex} className="flex flex-col gap-1 sm:gap-2">
              <p className="font-medium uppercase text-xs sm:text-sm truncate">
                {status.replaceAll("_", " ")}
              </p>
              <p className={"text-base sm:text-lg truncate " + fugaz.className}>
                {statuses[status]}
              </p>
            </div>
          );
        })}
      </div>
      <h4
        className={
          "text-5xl sm:text-6xl md:text-7xl text-center " + fugaz.className
        }
      >
        How do you <span className="textGradient">feel</span> today?
      </h4>
      <div className="flex items-stretch flex-wrap gap-4">
        {Object.keys(moods).map((mood, moodIndex) => {
          return (
            <button
              className={
                "p-4 px-5 rounded-2xl purpleShadow duration-200 bg-indigo-50 hover:bg-indigo-100 flex flex-col gap-2 flex-1 "
              }
              key={moodIndex}
            >
              <p className="text-4xl sm:text-5xl md:text-6xl">{moods[mood]}</p>
              <p
                className={
                  "text-indigo-500 text-xs sm:text-sm md:text-base " +
                  fugaz.className
                }
              >
                {mood}
              </p>
            </button>
            // <button
            //   key={moodIndex}
            //   className={`relative group p-6 sm:p-8 flex flex-col items-center justify-center rounded-full
            //               bg-gradient-to-br from-indigo-50 via-indigo-100 to-indigo-200
            //               border border-indigo-200 shadow-md transition-all duration-300
            //               hover:scale-105 hover:shadow-xl hover:from-indigo-100 hover:to-indigo-300
            //               active:scale-95
            //               ${moodIndex === 4 ? "col-span-2 sm:col-span-1" : ""}`}
            // >
            //   <p className="text-6xl sm:text-7xl md:text-8xl group-hover:rotate-3 transition-transform duration-300">
            //     {moods[mood]}
            //   </p>

            //   {/* Mood label */}
            //   <p
            //     className={`mt-3 text-indigo-600 tracking-wider text-lg sm:text-xl font-bold
            //               drop-shadow-md ${fugaz.className}`}
            //   >
            //     {mood}
            //   </p>

            //   {/* Soft glow effect */}
            //   <span
            //     className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100
            //               transition-opacity duration-500 blur-2xl bg-indigo-300/30 pointer-events-none"
            //   ></span>
            // </button>
          );
        })}
      </div>
      <Calendar />
    </div>
  );
}
