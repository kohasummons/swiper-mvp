"use client";

import { motion, AnimatePresence } from "motion/react";
import { Scholarship } from "./ScholarshipCard";

interface CatalogueProps {
  savedScholarships: Scholarship[];
  onRemove: (id: number) => void;
}

export default function Catalogue({
  savedScholarships,
  onRemove,
}: CatalogueProps) {
  const getMatchBadgeStyle = (category: string) => {
    switch (category) {
      case "Perfect Fit":
        return "bg-emerald-500 text-white";
      case "Great Fit":
        return "bg-emerald-400 text-white";
      case "Good Fit":
        return "bg-gray-400 text-white";
      default:
        return "bg-gray-500 text-white";
    }
  };

  const formatDeadline = (deadline: string) => {
    const date = new Date(deadline);
    const now = new Date();
    const diffTime = date.getTime() - now.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays < 0) return "Expired";
    if (diffDays === 0) return "Today";
    if (diffDays === 1) return "Tomorrow";
    if (diffDays < 7) return `${diffDays} days`;
    if (diffDays < 30) return `${Math.ceil(diffDays / 7)} weeks`;
    return `${Math.ceil(diffDays / 30)} months`;
  };

  return (
    <div className="bg-gray-50">
      {/* List */}
      <div className="p-4">
        <AnimatePresence mode="popLayout">
          {savedScholarships.length === 0 ? (
            <div className="flex h-[60vh] items-center justify-center">
              <div className="text-center">
                <div className="mb-4 text-6xl">📚</div>
                <p className="text-lg text-gray-600">No saved scholarships yet</p>
                <p className="mt-2 text-sm text-gray-400">
                  Save scholarships to view them here
                </p>
              </div>
            </div>
          ) : (
            savedScholarships.map((scholarship) => (
              <motion.div
                key={scholarship.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="mb-3 rounded-2xl bg-white p-4 shadow-sm border border-gray-100"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <div className="mb-2 flex items-center gap-2 flex-wrap">
                      <h3 className="text-base font-bold text-gray-900 truncate">
                        {scholarship.name}
                      </h3>
                      <div className={`rounded-full ${getMatchBadgeStyle(scholarship.matchCategory)} px-2 py-0.5 text-xs font-bold shrink-0`}>
                        {scholarship.matchScore}%
                      </div>
                    </div>
                    <p className="mb-2 text-sm text-gray-500">
                      {scholarship.provider}
                    </p>
                    <div className="mb-2 flex items-center gap-3">
                      <div>
                        <div className="text-lg font-bold text-emerald-600">
                          {scholarship.amount}
                        </div>
                      </div>
                      <div className="h-8 w-px bg-gray-200" />
                      <div>
                        <div className="font-medium text-gray-900">
                          {formatDeadline(scholarship.deadline)}
                        </div>
                        <div className="text-xs text-gray-400">Deadline</div>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      <span className="rounded-full bg-gray-100 px-2 py-0.5 text-xs text-gray-600">
                        {scholarship.degreeLevel}
                      </span>
                      <span className="rounded-full bg-gray-100 px-2 py-0.5 text-xs text-gray-600">
                        {scholarship.field}
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={() => onRemove(scholarship.id)}
                    className="rounded-full bg-gray-100 p-2 text-gray-400 transition-colors hover:bg-red-50 hover:text-red-500 shrink-0"
                  >
                    <svg
                      className="h-5 w-5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                      />
                    </svg>
                  </button>
                </div>
                {scholarship.link && (
                  <a
                    href={scholarship.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 block w-full rounded-lg bg-gray-900 px-4 py-2 text-center text-sm font-medium text-white transition-colors hover:bg-gray-800"
                  >
                    Apply Now →
                  </a>
                )}
              </motion.div>
            ))
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
