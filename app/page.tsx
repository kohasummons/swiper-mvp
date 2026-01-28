"use client";

import Link from "next/link";
import { motion } from "motion/react";

export default function Home() {
  return (
    <div className="min-h-[100dvh] flex flex-col items-center justify-center bg-gradient-to-br from-slate-900 via-gray-900 to-slate-900 px-6">
      {/* Background decoration */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-1/4 -top-1/4 h-96 w-96 rounded-full bg-pink-500/10 blur-3xl" />
        <div className="absolute -bottom-1/4 -right-1/4 h-96 w-96 rounded-full bg-violet-500/10 blur-3xl" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 text-center"
      >
        <h1 className="text-3xl font-bold text-white mb-2">Welcome</h1>
        <p className="text-gray-400 mb-10">Choose an experience</p>

        <div className="flex flex-col gap-4 w-full max-w-xs">
          {/* Swipe Button */}
          <Link href="/swipe">
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full rounded-2xl bg-gradient-to-r from-pink-500 to-violet-500 p-[2px]"
            >
              <div className="rounded-2xl bg-slate-900 px-6 py-5 hover:bg-slate-800 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-pink-500 to-violet-500">
                    <svg className="h-7 w-7 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                    </svg>
                  </div>
                  <div className="text-left">
                    <h2 className="text-lg font-bold text-white">Swipe</h2>
                    <p className="text-sm text-gray-400">Find your match</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </Link>

          {/* Eureka Button */}
          <Link href="/eureka-poc">
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 p-[2px]"
            >
              <div className="rounded-2xl bg-slate-900 px-6 py-5 hover:bg-slate-800 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500">
                    <span className="text-2xl">🎓</span>
                  </div>
                  <div className="text-left">
                    <h2 className="text-lg font-bold text-white">Eureka</h2>
                    <p className="text-sm text-gray-400">Discover scholarships</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
