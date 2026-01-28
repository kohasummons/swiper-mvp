"use client";

import { motion } from "motion/react";
import { Mentor } from "./types";

interface MentorDirectoryProps {
  mentors: Mentor[];
  onSelectMentor: (mentor: Mentor) => void;
}

export default function MentorDirectory({ mentors, onSelectMentor }: MentorDirectoryProps) {
  return (
    <div className="bg-gray-50">
      {/* Filter chips */}
      <div className="border-b border-gray-100 bg-white px-4 py-3">
        <div className="flex gap-2 overflow-x-auto no-scrollbar">
          <button className="shrink-0 rounded-full bg-gray-900 px-4 py-1.5 text-sm font-medium text-white">
            All
          </button>
          <button className="shrink-0 rounded-full bg-gray-100 px-4 py-1.5 text-sm font-medium text-gray-600 hover:bg-gray-200">
            STEM
          </button>
          <button className="shrink-0 rounded-full bg-gray-100 px-4 py-1.5 text-sm font-medium text-gray-600 hover:bg-gray-200">
            Business
          </button>
          <button className="shrink-0 rounded-full bg-gray-100 px-4 py-1.5 text-sm font-medium text-gray-600 hover:bg-gray-200">
            Arts
          </button>
          <button className="shrink-0 rounded-full bg-gray-100 px-4 py-1.5 text-sm font-medium text-gray-600 hover:bg-gray-200">
            Graduate
          </button>
        </div>
      </div>

      {/* Mentor list */}
      <div className="p-4 space-y-3">
        {mentors.map((mentor, index) => (
          <motion.button
            key={mentor.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            onClick={() => onSelectMentor(mentor)}
            className="w-full rounded-2xl bg-white p-4 shadow-sm border border-gray-100 text-left hover:border-gray-200 transition-colors"
          >
            <div className="flex gap-4">
              {/* Avatar */}
              <div className="h-16 w-16 shrink-0 rounded-full bg-gray-200 flex items-center justify-center text-2xl">
                {mentor.avatar}
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-bold text-gray-900">{mentor.name}</h3>
                    <p className="text-sm text-gray-500">{mentor.title}</p>
                  </div>
                  <div className="flex items-center gap-1 text-sm">
                    <span className="text-yellow-500">★</span>
                    <span className="font-medium text-gray-900">{mentor.rating}</span>
                    <span className="text-gray-400">({mentor.reviews})</span>
                  </div>
                </div>
                
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {mentor.expertise.slice(0, 3).map((exp) => (
                    <span
                      key={exp}
                      className="rounded-full bg-gray-100 px-2 py-0.5 text-xs text-gray-600"
                    >
                      {exp}
                    </span>
                  ))}
                </div>

                <div className="mt-3 flex items-center justify-between">
                  <div className="text-sm">
                    <span className="font-bold text-emerald-600">${mentor.hourlyRate}</span>
                    <span className="text-gray-400">/session</span>
                  </div>
                  <div className="text-xs text-gray-400">
                    {mentor.scholarshipsWon} scholarships won
                  </div>
                </div>
              </div>
            </div>
          </motion.button>
        ))}
      </div>
    </div>
  );
}
