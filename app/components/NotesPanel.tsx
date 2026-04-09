"use client";

import { useState, useEffect } from "react";
import { format } from "date-fns";

export default function NotesPanel({ currentDate }: any) {
  const [note, setNote] = useState("");

  const key = `notes-${format(currentDate, "yyyy-MM")}`;

  useEffect(() => {
    const saved = localStorage.getItem(key);
    setNote(saved || "");
  }, [key]);

  useEffect(() => {
    localStorage.setItem(key, note);
  }, [note, key]);

  return (
    <div className="bg-white/10 border border-white/20 rounded-2xl p-4 backdrop-blur-lg">
      <h3 className="font-semibold mb-2 text-sm opacity-80">
        Notes for {format(currentDate, "MMMM yyyy")}
      </h3>

      <textarea
        value={note}
        onChange={(e) => setNote(e.target.value)}
        placeholder="Write your notes..."
        className="w-full h-24 p-2 rounded-lg bg-white/20 outline-none text-black placeholder-gray-300"
      />

      <p className="text-xs mt-1 text-green-300">Auto-saved</p>
    </div>
  );
}