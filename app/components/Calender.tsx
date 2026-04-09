"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import {
  addMonths,
  subMonths,
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  eachDayOfInterval,
  format,
} from "date-fns";
import { motion, AnimatePresence } from "framer-motion";

import Day from "./Day";
import NotesPanel from "./NotesPanel";
import January from "../assests/January.png";
import February from "../assests/February.png";
import March from "../assests/March.png";
import April from "../assests/April.png";
import May from "../assests/May.png";
import June from "../assests/June.png";
import July from "../assests/July.png";
import August from "../assests/August.png";
import September from "../assests/September.png";
import October from "../assests/October.png";
import November from "../assests/November.png";
import December from "../assests/December.png";

export default function Calendar() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [startDate, setStartDate] = useState<Date | null>(null);
  const [endDate, setEndDate] = useState<Date | null>(null);

  const monthImages = [
    January,
    February,
    March,
    April,
    May,
    June,
    July,
    August,
    September,
    October,
    November,
    December,
  ];

  const startMonth = startOfMonth(currentDate);
  const endMonth = endOfMonth(currentDate);

  const startGrid = startOfWeek(startMonth);
  const endGrid = endOfWeek(endMonth);

  const days = eachDayOfInterval({ start: startGrid, end: endGrid });

  useEffect(() => {
    setStartDate(null);
    setEndDate(null);
  }, [currentDate]);

  const handleDateClick = (date: Date) => {
    if (!startDate || (startDate && endDate)) {
      setStartDate(date);
      setEndDate(null);
    } else {
      if (date < startDate) {
        setEndDate(startDate);
        setStartDate(date);
      } else {
        setEndDate(date);
      }
    }
  };
  const monthIndex = currentDate.getMonth();

  const isStart = (d: Date) =>
    startDate && d.toDateString() === startDate.toDateString();

  const isEnd = (d: Date) =>
    endDate && d.toDateString() === endDate.toDateString();

  const isInRange = (d: Date) =>
    startDate && endDate && d > startDate && d < endDate;

  return (
    <div className="w-full max-w-4xl mx-auto bg-white rounded-3xl shadow-xl overflow-hidden">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <button
          onClick={() => setCurrentDate(subMonths(currentDate, 1))}
          className="px-3 py-1 rounded-lg bg-white/10 hover:bg-white/20"
        >
          ◀
        </button>

        <h2 className="text-xl md:text-2xl font-bold tracking-widest text-gray-800 uppercase">
          {format(currentDate, "MMMM yyyy")}
        </h2>

        <button
          onClick={() => setCurrentDate(addMonths(currentDate, 1))}
          className="px-3 py-1 rounded-lg bg-gray-200 hover:bg-gray-300 text-black"
        >
          ▶
        </button>
      </div>

      {/* Layout */}
      {/* <div className="flex flex-col md:flex-row gap-6"> */}
        {/* IMAGE */}
        <div className="relative w-full h-64 md:h-80">
      <AnimatePresence mode="wait">
        <motion.div
          key={monthIndex}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="relative h-full w-full"
        >
          <Image
            src={monthImages[monthIndex]}
            alt="calendar"
            fill
            className="object-cover"
          />
        </motion.div>
      </AnimatePresence>
    </div>

        {/* RIGHT */}
        <div className="md:w-2/3 flex flex-col gap-4 md:mt-8 ">
          {/* DAYS */}
          <div className="grid grid-cols-7 text-center text-sm opacity-70">
            {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => (
              <div
                key={i}
                className="text-xs md:text-sm text-gray-400 font-medium text-center"
              >
                {d}
              </div>
            ))}
          </div>

          {/* GRID */}
          <AnimatePresence mode="wait">
            <motion.div
              key={currentDate.toString()}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.25 }}
              className="grid grid-cols-7 gap-2"
            >
              {days.map((day) => (
                <Day
                  key={day.toString()}
                  day={day}
                  isCurrentMonth={day.getMonth() === currentDate.getMonth()}
                  isStart={isStart(day)}
                  isEnd={isEnd(day)}
                  isInRange={isInRange(day)}
                  onClick={handleDateClick}
                />
              ))}
            </motion.div>
          </AnimatePresence>

          {/* Notes */}
          <NotesPanel currentDate={currentDate} />
        </div>
      </div>
    // </div>
  );
}
