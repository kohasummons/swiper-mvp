"use client";

import { useState, useRef, useImperativeHandle, forwardRef } from "react";
import {
  motion,
  useMotionValue,
  useTransform,
  animate,
  AnimatePresence,
  PanInfo,
} from "motion/react";

export interface Scholarship {
  id: number;
  name: string;
  amount: string;
  deadline: string;
  matchScore: number;
  matchCategory: "Perfect Fit" | "Great Fit" | "Good Fit";
  eligibility: string[];
  description: string;
  provider: string;
  field: string;
  degreeLevel: string;
  link?: string;
}

export interface ScholarshipCardRef {
  swipe: (direction: "left" | "right") => void;
}

export type CardMode = "simple" | "detailed";

const SWIPE_THRESHOLD = 120;
const VELOCITY_THRESHOLD = 600;
const DEAD_ZONE = 15;

// Detail Modal Component
function DetailModal({ 
  scholarship, 
  onClose 
}: { 
  scholarship: Scholarship; 
  onClose: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="absolute inset-0 z-50 flex items-end justify-center bg-black/50"
      onClick={onClose}
    >
      <motion.div
        initial={{ y: "100%" }}
        animate={{ y: 0 }}
        exit={{ y: "100%" }}
        transition={{ type: "spring", damping: 25 }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-h-[70%] rounded-t-3xl bg-white shadow-2xl overflow-hidden"
      >
        {/* Handle bar */}
        <div className="flex justify-center py-3">
          <div className="h-1 w-10 rounded-full bg-gray-300" />
        </div>
        
        {/* Content */}
        <div className="px-5 pb-8 overflow-y-auto max-h-[calc(70vh-40px)]">
          <div className="mb-4">
            <h3 className="text-lg font-bold text-gray-900">{scholarship.name}</h3>
            <p className="text-sm text-gray-500">{scholarship.provider}</p>
          </div>

          <div className="mb-5">
            <h4 className="mb-2 text-xs font-semibold uppercase tracking-wider text-gray-400">
              Description
            </h4>
            <p className="text-sm leading-relaxed text-gray-600">
              {scholarship.description}
            </p>
          </div>

          <div className="mb-5">
            <h4 className="mb-2 text-xs font-semibold uppercase tracking-wider text-gray-400">
              Eligibility Requirements
            </h4>
            <ul className="space-y-2">
              {scholarship.eligibility.map((req, idx) => (
                <li key={idx} className="flex items-start gap-2 text-sm text-gray-600">
                  <span className="mt-0.5 text-emerald-500">✓</span>
                  <span>{req}</span>
                </li>
              ))}
            </ul>
          </div>

          {scholarship.link && (
            <a
              href={scholarship.link}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full rounded-xl bg-gray-900 px-4 py-3 text-center font-semibold text-white transition-opacity hover:opacity-90"
            >
              View Full Details →
            </a>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}

const ScholarshipCard = forwardRef<
  ScholarshipCardRef,
  {
    scholarship: Scholarship;
    isTop: boolean;
    onSwipe: (direction: "left" | "right") => void;
    stackOffset: number;
    onSave?: (scholarship: Scholarship) => void;
    mode?: CardMode;
  }
>(function ScholarshipCard({ scholarship, isTop, onSwipe, stackOffset, onSave, mode = "simple" }, ref) {
  const [showDetails, setShowDetails] = useState(false);
  const [exitX, setExitX] = useState(0);
  
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-200, 200], [-25, 25]);
  const saveOpacity = useTransform(x, [0, 150], [0, 1]);
  const passOpacity = useTransform(x, [-150, 0], [1, 0]);

  const isDraggingRef = useRef(false);

  useImperativeHandle(ref, () => ({
    swipe: (direction: "left" | "right") => {
      setExitX(direction === "right" ? 500 : -500);
      onSwipe(direction);
    },
  }));

  const handleDragStart = () => {
    isDraggingRef.current = false;
  };

  const handleDrag = (_: never, info: PanInfo) => {
    if (Math.abs(info.offset.x) > DEAD_ZONE) {
      isDraggingRef.current = true;
    }
  };

  const handleDragEnd = (_: never, info: PanInfo) => {
    if (!isDraggingRef.current) {
      animate(x, 0, { type: "spring", stiffness: 500, damping: 30 });
      return;
    }

    const absOffsetX = Math.abs(info.offset.x);
    const absVelocityX = Math.abs(info.velocity.x);

    const isDeliberateSwipe =
      (absOffsetX > SWIPE_THRESHOLD && absVelocityX > 200) ||
      absVelocityX > VELOCITY_THRESHOLD;

    if (isDeliberateSwipe && info.offset.x > 0) {
      setExitX(500);
      onSwipe("right");
      if (onSave) {
        onSave(scholarship);
      }
    } else if (isDeliberateSwipe && info.offset.x < 0) {
      setExitX(-500);
      onSwipe("left");
    } else {
      animate(x, 0, { type: "spring", stiffness: 400, damping: 25 });
    }
  };

  const getMatchBadgeStyle = () => {
    switch (scholarship.matchCategory) {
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
    <motion.div
      className="absolute left-0 top-0 h-full w-full cursor-grab select-none active:cursor-grabbing"
      style={{
        x,
        rotate,
        zIndex: 100 - stackOffset,
      }}
      drag={isTop && !showDetails ? "x" : false}
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.7}
      onDragStart={handleDragStart}
      onDrag={handleDrag}
      onDragEnd={handleDragEnd}
      whileDrag={{ scale: 1.02 }}
      initial={{ scale: 0.96, y: 30, opacity: 0 }}
      animate={{
        scale: 1 - stackOffset * 0.03,
        y: stackOffset * 12,
        opacity: 1 - stackOffset * 0.08,
        x: 0,
      }}
      exit={{
        x: exitX,
        opacity: 0,
        scale: 0.9,
        rotate: exitX / 20,
        transition: { duration: 0.3, ease: "easeOut" },
      }}
      transition={{ type: "spring", stiffness: 300, damping: 25 }}
    >
      <div className="relative h-full w-full overflow-hidden rounded-3xl bg-white shadow-2xl border border-gray-200">
        <div className="h-full bg-gradient-to-b from-gray-100 to-white">
          {/* Swipe indicators (only for top card) */}
          {isTop && (
            <>
              <motion.div
                className="absolute left-4 top-4 rotate-[-20deg] rounded-lg border-4 border-emerald-500 px-3 py-1 text-xl font-black uppercase text-emerald-500 pointer-events-none"
                style={{ opacity: saveOpacity }}
              >
                Save
              </motion.div>
              <motion.div
                className="absolute right-4 top-4 rotate-[20deg] rounded-lg border-4 border-red-500 px-3 py-1 text-xl font-black uppercase text-red-500 pointer-events-none"
                style={{ opacity: passOpacity }}
              >
                Pass
              </motion.div>
            </>
          )}
          
          {/* Match badge */}
          <div className="absolute left-4 top-16">
            <div className={`rounded-full ${getMatchBadgeStyle()} px-4 py-1.5 text-xs font-bold shadow-sm`}>
              {scholarship.matchCategory} • {scholarship.matchScore}%
            </div>
          </div>

          <div className="absolute bottom-0 left-0 right-0 p-6">
            <h2 className="text-2xl font-bold text-gray-900">{scholarship.name}</h2>
            <p className="mt-1 text-sm text-gray-500">{scholarship.provider}</p>
            <div className="mt-3 flex items-center gap-4">
              <div className="text-2xl font-bold text-emerald-600">{scholarship.amount}</div>
              <div className="h-8 w-px bg-gray-200" />
              <div className="text-base text-gray-700">{formatDeadline(scholarship.deadline)}</div>
            </div>
            <div className="mt-3 flex items-center justify-between">
              <div className="flex flex-wrap gap-2">
                <span className="rounded-full bg-gray-100 px-3 py-1 text-xs text-gray-700 border border-gray-200">
                  {scholarship.degreeLevel}
                </span>
                <span className="rounded-full bg-gray-100 px-3 py-1 text-xs text-gray-700 border border-gray-200">
                  {scholarship.field}
                </span>
              </div>
              
              {/* Info button - only show in detailed mode and for top card */}
              {isTop && mode === "detailed" && (
                <button
                  onClick={() => setShowDetails(true)}
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-100 border border-gray-200 text-gray-500 hover:bg-gray-200 active:scale-95"
                >
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Detail Modal */}
        <AnimatePresence>
          {showDetails && (
            <DetailModal 
              scholarship={scholarship} 
              onClose={() => setShowDetails(false)} 
            />
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
});

export default ScholarshipCard;
