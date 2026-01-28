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

interface Card {
  id: number;
  name: string;
  age: number;
  bio: string;
  image: string;
  gradient: string;
  details: {
    location: string;
    job: string;
    interests: string[];
    about: string;
    lookingFor: string;
  };
}

const CARDS: Card[] = [
  {
    id: 1,
    name: "Luna",
    age: 24,
    bio: "Coffee enthusiast ☕ | Dog mom 🐕 | Hiking addict",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=800",
    gradient: "from-rose-500 to-pink-600",
    details: {
      location: "San Francisco, CA",
      job: "Product Designer at Figma",
      interests: ["Hiking", "Coffee", "Photography", "Dogs", "Travel", "Yoga"],
      about:
        "I'm a creative soul who loves exploring new coffee shops and hiking trails with my golden retriever, Max. When I'm not designing, you'll find me at a local farmer's market or trying out a new recipe. I believe life is too short for bad coffee and boring conversations!",
      lookingFor:
        "Someone who enjoys the simple things in life - morning hikes, sunset picnics, and spontaneous road trips. Must love dogs! 🐕",
    },
  },
  {
    id: 2,
    name: "Atlas",
    age: 28,
    bio: "Software engineer by day, musician by night 🎸",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800",
    gradient: "from-violet-500 to-purple-600",
    details: {
      location: "Austin, TX",
      job: "Senior Engineer at Spotify",
      interests: ["Guitar", "Coding", "Music Production", "Vinyl Records", "Gaming", "Cooking"],
      about:
        "Building things by day, making music by night. I play guitar in a local indie band and spend my weekends hunting for rare vinyl records. Currently learning to make the perfect ramen from scratch - it's an obsession at this point.",
      lookingFor:
        "A concert buddy who doesn't mind my extensive vinyl collection taking over the living room. Bonus points if you can harmonize! 🎵",
    },
  },
  {
    id: 3,
    name: "Nova",
    age: 26,
    bio: "World traveler ✈️ | Foodie | Always down for an adventure",
    image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=800",
    gradient: "from-amber-500 to-orange-600",
    details: {
      location: "New York, NY",
      job: "Travel Photographer",
      interests: ["Travel", "Street Food", "Languages", "Scuba Diving", "Salsa Dancing", "Writing"],
      about:
        "32 countries and counting! I quit my corporate job to travel the world with just a backpack and camera. Currently based in NYC but always planning my next adventure. I speak 4 languages (badly) and can find the best street food anywhere.",
      lookingFor:
        "An adventure partner who's ready to explore hole-in-the-wall restaurants and doesn't need a 5-star hotel to be happy. Let's get lost together! 🗺️",
    },
  },
  {
    id: 4,
    name: "Kai",
    age: 27,
    bio: "Photographer 📸 | Nature lover | Let's explore together",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=800",
    gradient: "from-emerald-500 to-teal-600",
    details: {
      location: "Portland, OR",
      job: "Wildlife Photographer for National Geographic",
      interests: ["Wildlife Photography", "Camping", "Rock Climbing", "Conservation", "Coffee", "Documentaries"],
      about:
        "I've spent weeks in the Amazon, camped under the Northern Lights, and tracked snow leopards in the Himalayas. But honestly? My favorite place is still my local coffee shop on a rainy Portland morning. Looking for someone to share both kinds of adventures.",
      lookingFor:
        "Someone who appreciates silence as much as conversation. Who can sit with me watching a sunset and not feel the need to fill every moment with words. 🌅",
    },
  },
  {
    id: 5,
    name: "Aria",
    age: 25,
    bio: "Yoga instructor 🧘‍♀️ | Plant mom | Kindness is my vibe",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=800",
    gradient: "from-cyan-500 to-blue-600",
    details: {
      location: "Los Angeles, CA",
      job: "Yoga Instructor & Wellness Coach",
      interests: ["Yoga", "Meditation", "Plants", "Sustainable Living", "Cooking", "Beach Walks"],
      about:
        "Teaching yoga taught me that the best things in life require patience - like growing plants, building relationships, and perfecting a headstand. My apartment is basically a jungle and I'm not sorry about it. 🌿",
      lookingFor:
        "Someone grounded who values growth - personal, spiritual, and yes, botanical. Willing to help water my 47 plants while I'm at retreats! 🌱",
    },
  },
];

export interface SwipeCardRef {
  swipe: (direction: "left" | "right") => void;
}

// Gesture thresholds - make them deliberate
const SWIPE_THRESHOLD = 120;      // Min pixels to trigger swipe
const VELOCITY_THRESHOLD = 600;   // Min velocity to trigger swipe
const DEAD_ZONE = 15;             // Ignore movements smaller than this

const SwipeCard = forwardRef<
  SwipeCardRef,
  {
    card: Card;
    isTop: boolean;
    onSwipe: (direction: "left" | "right") => void;
    stackOffset: number;
    mode: CardMode;
  }
>(function SwipeCard({ card, isTop, onSwipe, stackOffset, mode }, ref) {
  const [exitX, setExitX] = useState(0);
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-200, 200], [-25, 25]);
  const likeOpacity = useTransform(x, [0, 150], [0, 1]);
  const nopeOpacity = useTransform(x, [-150, 0], [1, 0]);
  
  // Track if we're scrolling to prevent card swipe during scroll
  const isScrollingRef = useRef(false);
  const scrollTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const isDraggingRef = useRef(false);

  // Expose swipe function to parent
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
    // Only start "real" dragging after passing dead zone
    if (Math.abs(info.offset.x) > DEAD_ZONE) {
      isDraggingRef.current = true;
    }
  };

  const handleDragEnd = (_: never, info: PanInfo) => {
    // Don't swipe if we were just scrolling
    if (isScrollingRef.current) {
      animate(x, 0, { type: "spring", stiffness: 500, damping: 30 });
      return;
    }

    // Don't swipe if we never passed the dead zone (was just a tap)
    if (!isDraggingRef.current) {
      animate(x, 0, { type: "spring", stiffness: 500, damping: 30 });
      return;
    }

    const absOffsetX = Math.abs(info.offset.x);
    const absVelocityX = Math.abs(info.velocity.x);

    // Require BOTH decent distance AND velocity for a swipe
    // Or very high velocity alone
    const isDeliberateSwipe = 
      (absOffsetX > SWIPE_THRESHOLD && absVelocityX > 200) ||
      absVelocityX > VELOCITY_THRESHOLD;

    if (isDeliberateSwipe && info.offset.x > 0) {
      setExitX(500);
      onSwipe("right");
    } else if (isDeliberateSwipe && info.offset.x < 0) {
      setExitX(-500);
      onSwipe("left");
    } else {
      // Snap back with satisfying spring
      animate(x, 0, { type: "spring", stiffness: 400, damping: 25 });
    }
  };

  const handleScroll = () => {
    isScrollingRef.current = true;
    if (scrollTimeoutRef.current) {
      clearTimeout(scrollTimeoutRef.current);
    }
    // Longer timeout to prevent accidental swipes right after scrolling
    scrollTimeoutRef.current = setTimeout(() => {
      isScrollingRef.current = false;
    }, 250);
  };

  return (
    <motion.div
      className="absolute left-0 top-0 h-full w-full cursor-grab select-none active:cursor-grabbing"
      style={{
        x,
        rotate,
        zIndex: 100 - stackOffset,
      }}
      drag={isTop ? "x" : false}
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.7}
      onDragStart={handleDragStart}
      onDrag={handleDrag}
      onDragEnd={handleDragEnd}
      whileDrag={{ scale: 1.02 }}
      initial={{ scale: 0.92, y: 60, opacity: 0 }}
      animate={{
        scale: 1 - stackOffset * 0.07,
        y: stackOffset * 35,
        opacity: 1 - stackOffset * 0.12,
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
      <div className="relative h-full w-full overflow-hidden rounded-3xl bg-slate-900 shadow-2xl">
        {/* Top card with mode-based rendering */}
        {isTop && mode === "detailed" ? (
          <div
            className="custom-scrollbar h-full w-full overflow-y-auto overscroll-contain snap-y snap-mandatory"
            style={{ touchAction: "pan-y" }}
            onScroll={handleScroll}
          >
            {/* Hero section - full card height */}
            <div className="relative h-full w-full flex-shrink-0 snap-start">
              <div className={`absolute inset-0 bg-gradient-to-br ${card.gradient}`}>
                <img
                  src={card.image}
                  alt={card.name}
                  className="h-full w-full object-cover mix-blend-overlay opacity-80 pointer-events-none"
                  draggable={false}
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />
              
              {/* Swipe indicators */}
              <motion.div
                className="absolute left-4 top-4 rotate-[-20deg] rounded-lg border-4 border-emerald-400 px-3 py-1 text-xl font-black uppercase text-emerald-400 pointer-events-none"
                style={{ opacity: likeOpacity }}
              >
                Like
              </motion.div>
              <motion.div
                className="absolute right-4 top-4 rotate-[20deg] rounded-lg border-4 border-rose-400 px-3 py-1 text-xl font-black uppercase text-rose-400 pointer-events-none"
                style={{ opacity: nopeOpacity }}
              >
                Nope
              </motion.div>

              {/* Name overlay at bottom */}
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <h2 className="text-3xl font-bold">
                  {card.name}, {card.age}
                </h2>
                <p className="mt-2 text-base text-white/90">{card.bio}</p>
                
                {/* Scroll hint */}
                <div className="mt-4 flex items-center justify-center gap-1 text-xs text-white/50">
                  <span className="animate-bounce">↓</span>
                  <span>Scroll for more</span>
                </div>
              </div>
            </div>

            {/* Details section - scroll to reveal */}
            <div className="min-h-full bg-slate-900 p-5 pb-8 snap-start">
              {/* Location & Job */}
              <div className="mb-5 space-y-2">
                <div className="flex items-center gap-2 text-sm text-white/80">
                  <span>📍</span>
                  <span>{card.details.location}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-white/80">
                  <span>💼</span>
                  <span>{card.details.job}</span>
                </div>
              </div>

              {/* Interests */}
              <div className="mb-5">
                <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-white/50">
                  Interests
                </h3>
                <div className="flex flex-wrap gap-2">
                  {card.details.interests.map((interest) => (
                    <span
                      key={interest}
                      className="rounded-full bg-white/10 px-3 py-1 text-xs text-white/80"
                    >
                      {interest}
                    </span>
                  ))}
                </div>
              </div>

              {/* About */}
              <div className="mb-5">
                <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-white/50">
                  About Me
                </h3>
                <p className="text-sm leading-relaxed text-white/80">
                  {card.details.about}
                </p>
              </div>

              {/* Looking for */}
              <div className="mb-5">
                <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-white/50">
                  Looking For
                </h3>
                <p className="text-sm leading-relaxed text-white/80">
                  {card.details.lookingFor}
                </p>
              </div>

              {/* Back to top hint */}
              <div className="mt-6 text-center text-xs text-white/30">
                ↑ Scroll up for photo • ↔️ Swipe to decide
              </div>
            </div>
          </div>
        ) : (
          /* Background cards: Simple image + name only */
          <>
            <div className={`absolute inset-0 bg-gradient-to-br ${card.gradient}`}>
              <img
                src={card.image}
                alt={card.name}
                className="h-full w-full object-cover mix-blend-overlay opacity-80 pointer-events-none"
                draggable={false}
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />
            <div className="absolute bottom-0 left-0 right-0 p-6 text-white pointer-events-none">
              <h2 className="text-3xl font-bold">
                {card.name}, {card.age}
              </h2>
              <p className="mt-2 text-base text-white/90">{card.bio}</p>
            </div>
          </>
        )}
      </div>
    </motion.div>
  );
});

export type CardMode = "simple" | "detailed";

export default function SwipeCards() {
  const [cards, setCards] = useState(CARDS);
  const [lastSwiped, setLastSwiped] = useState<{
    name: string;
    direction: "left" | "right";
  } | null>(null);
  const [cardMode, setCardMode] = useState<CardMode>("detailed");

  const topCardRef = useRef<SwipeCardRef>(null);

  const handleSwipe = (direction: "left" | "right", cardName: string) => {
    setLastSwiped({ name: cardName, direction });
    setCards((prev) => prev.slice(1));
  };

  const cardsEmpty = cards.length === 0;
  if (cardsEmpty) {
    setTimeout(() => {
      setCards(CARDS);
      setLastSwiped(null);
    }, 300);
  }

  const handleButtonSwipe = (direction: "left" | "right") => {
    if (cards.length === 0) return;
    if (topCardRef.current) {
      topCardRef.current.swipe(direction);
    } else {
      handleSwipe(direction, cards[0].name);
    }
  };

  return (
    <div className="card-container relative flex min-h-[100dvh] w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-slate-900 via-purple-950 to-slate-900 pb-[env(safe-area-inset-bottom)]">
      {/* Background decoration */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-1/4 -top-1/4 h-96 w-96 rounded-full bg-pink-500/20 blur-3xl" />
        <div className="absolute -bottom-1/4 -right-1/4 h-96 w-96 rounded-full bg-violet-500/20 blur-3xl" />
        <div className="absolute left-1/2 top-1/4 h-64 w-64 -translate-x-1/2 rounded-full bg-cyan-500/10 blur-3xl" />
      </div>

      {/* Header */}
      <div className="absolute left-0 right-0 top-0 z-10 flex items-center justify-between p-4 pt-[max(1rem,env(safe-area-inset-top))]">
        <h1 className="font-display text-2xl font-bold tracking-tight text-white">
          <span className="bg-gradient-to-r from-pink-400 to-violet-400 bg-clip-text text-transparent">
            Swipe
          </span>
        </h1>
        
        {/* Mode toggle */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setCardMode(cardMode === "simple" ? "detailed" : "simple")}
            className={`relative flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-all ${
              cardMode === "detailed"
                ? "bg-violet-500/20 text-violet-300"
                : "bg-white/10 text-white/60"
            }`}
          >
            <svg
              className="h-3.5 w-3.5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              {cardMode === "detailed" ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 6h16M4 12h16M4 18h7"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              )}
            </svg>
            {cardMode === "detailed" ? "Detailed" : "Simple"}
          </button>
          
          <div className="text-xs text-white/40">{cards.length}</div>
        </div>
      </div>

      {/* Swipe feedback */}
      <AnimatePresence mode="wait">
        {lastSwiped && (
          <motion.div
            key={lastSwiped.name}
            initial={{ opacity: 0, y: -10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className={`absolute top-24 z-10 rounded-full px-4 py-2 text-sm font-medium ${
              lastSwiped.direction === "right"
                ? "bg-emerald-500/20 text-emerald-400"
                : "bg-rose-500/20 text-rose-400"
            }`}
          >
            {lastSwiped.direction === "right" ? "💚 Liked" : "💔 Passed"}{" "}
            {lastSwiped.name}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Card stack */}
      <div className="relative h-[min(520px,60dvh)] w-[min(340px,85vw)]">
        <AnimatePresence mode="popLayout">
          {cards.slice(0, 3).map((card, index) => {
            const isTop = index === 0;
            return (
              <SwipeCard
                key={card.id}
                ref={isTop ? topCardRef : null}
                card={card}
                isTop={isTop}
                onSwipe={(dir) => handleSwipe(dir, card.name)}
                stackOffset={index}
                mode={cardMode}
              />
            );
          })}
        </AnimatePresence>
      </div>

      {/* Action buttons */}
      <div className="absolute bottom-[max(5rem,calc(2rem+env(safe-area-inset-bottom)))] z-10 flex items-center gap-6">
        <button
          onClick={() => handleButtonSwipe("left")}
          className="group relative flex h-16 w-16 items-center justify-center rounded-full border-2 border-rose-400/50 bg-white/5 backdrop-blur-sm transition-all hover:scale-110 hover:border-rose-400 hover:bg-rose-500/20 active:scale-95"
        >
          <svg
            className="h-8 w-8 text-rose-400 transition-transform group-hover:scale-110"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2.5}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>

        <button
          onClick={() => handleButtonSwipe("right")}
          className="group relative flex h-20 w-20 items-center justify-center rounded-full border-2 border-emerald-400/50 bg-white/5 backdrop-blur-sm transition-all hover:scale-110 hover:border-emerald-400 hover:bg-emerald-500/20 active:scale-95"
        >
          <svg
            className="h-10 w-10 text-emerald-400 transition-transform group-hover:scale-110"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
        </button>
      </div>

      {/* Instructions */}
      <div className="absolute bottom-[max(1.5rem,calc(0.5rem+env(safe-area-inset-bottom)))] text-center text-xs text-white/40">
        Scroll inside cards • Swipe left/right to decide
      </div>
    </div>
  );
}
