import { useMemories } from "@/hooks/use-memories";
import { PolaroidCard } from "@/components/PolaroidCard";
import { Loader2, Heart, Sparkles, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { useEffect, memo } from "react";
import image1 from "../Assest/image9.jpg";
import image2 from "../Assest/image5.jpeg";
import image3 from "../Assest/image6.jpeg";
import image4 from "../Assest/friend7.jpg";
import image5 from "../Assest/friend6.jpg";
import image6 from "../Assest/friend8.jpg";
import image7 from "../Assest/friend10.jpg";
import image8 from "../Assest/friend17.jpeg";
import image9 from "../Assest/friend19.jpeg";
import image10 from "../Assest/friend21.jpeg";
import image11 from "../Assest/friendship.jpg";
import image12 from "../Assest/friendzone.jpg";
import image13 from "../Assest/friend3.jpg";
import image14 from "../Assest/image8.jpg";
import image15 from "../Assest/image5.jpeg";
import image16 from "../Assest/friend11.jpg";
import image17 from "../Assest/friend1.jpg";
import image18 from "../Assest/friend7.jpg";
import image19 from "../Assest/friend25.jpeg";
import image20 from "../Assest/friend18.jpeg";
import image21 from "../Assest/friend16.jpeg";
import image22 from "../Assest/friend11.jpg";

// Memoized loading spinner
const LoadingSpinner = memo(() => (
  <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-rose-50 via-pink-50 to-purple-50">
    <motion.div
      animate={{
        scale: [1, 1.15, 1],
        rotate: [0, 360],
      }}
      transition={{
        duration: 2,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      className="will-change-transform"
    >
      <Loader2 className="w-10 h-10 sm:w-12 sm:h-12 text-pink-400" />
    </motion.div>
    <motion.p
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.4 }}
      className="mt-4 sm:mt-6 font-handwriting text-lg sm:text-xl text-pink-600"
    >
      Loading our precious moments...
    </motion.p>
  </div>
));

LoadingSpinner.displayName = "LoadingSpinner";

// Memoized decorative sparkle
const DecorativeSparkle = memo(({ delay, index }: { delay: number; index: number }) => (
  <motion.div
    className="absolute will-change-transform pointer-events-none"
    style={{
      left: `${15 + index * 20}%`,
      top: `${10 + (index % 3) * 25}%`,
    }}
    animate={{
      y: [0, -15, 0],
      opacity: [0.15, 0.3, 0.15],
      scale: [0.9, 1, 0.9],
    }}
    transition={{
      duration: 3 + delay,
      repeat: Infinity,
      ease: "easeInOut",
    }}
  >
    <Sparkles className="w-3 h-3 sm:w-4 sm:h-4 text-pink-400/40" />
  </motion.div>
));

DecorativeSparkle.displayName = "DecorativeSparkle";

export default function Memories() {
  const { data: memories, isLoading } = useMemories();

  // Instant scroll reset
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  if (isLoading) {
    return <LoadingSpinner />;
  }

  // Placeholder data if empty
  const displayMemories = (memories && memories.length > 0) ? memories : [
    {
      id: 1,
      url: image1,
      type: "image",
      caption: "The way you smile",
      date: "Always",
      rotation: -2
    },
    {
      id: 2,
      url: image2,
      type: "image",
      caption: "Beautiful moments",
      date: "Spring 2026",
      rotation: 3
    },
    {
      id: 3,
      url: image3,
      type: "image",
      caption: "Hidden cafes",
      date: "Every Saturday",
      rotation: -4
    },
    {
      id: 4,
      url: image4,
      type: "image",
      caption: "Chasing sunsets",
      date: "Summer Vacation",
      rotation: 2
    },
    {
      id: 5,
      url: image5,
      type: "image",
      caption: "Surprises",
      date: "Your day to day",
      rotation: 5
    },
    {
      id: 6,
      url: image6,
      type: "image",
      caption: "hiking dates",
      date: "Every Weekend",
      rotation: -3
    },
    {
      id: 7,
      url: image7,
      type: "image",
      caption: "Road trip madness",
      date: "Summer 2026",
      rotation: -2
    },
    {
      id: 8,
      url: image8,
      type: "image",
      caption: "Laughing till sunset",
      date: "Weekend Vibes",
      rotation: 3
    },
    {
      id: 9,
      url: image9,
      type: "image",
      caption: "Unexpected moments",
      date: "Random Days",

      rotation: -3
    },
    {
      id: 10,
      url: image10,
      type: "image",
      caption: "Random adventures",
      date: "Anytime",
      rotation: 4
    },
    {
      id: 11,
      url: image11,
      type: "image",
      caption: "Beach giggles",
      date: "Summer Trip",
      rotation: -1
    },
    {
      id: 12,
      url: image12,
      type: "image",
      caption: "Mountain vibes",
      date: "Hiking 2026",
      rotation: 2
    },
    {
      id: 13,
      url: image13,
      type: "image",
      caption: "City explorations",
      date: "Spring Break",
      rotation: -4
    },
    {
      id: 14,
      url: image14,
      type: "image",
      caption: "Funny selfies everywhere",
      date: "Forever",
      rotation: 5
    },
    {
      id: 15,
      url: image15,
      type: "image",
      caption: "Night drives",
      date: "Late Nights",
      rotation: -2
    },
    {
      id: 16,
      url: image16,
      type: "image",
      caption: "Camping chaos",
      date: "Adventure Days",
      rotation: 5
    },
    {
      id: 17,
      url: image17,
      type: "image",
      caption: "Random photo stops",
      date: "Every Journey",
      rotation: 3
    },

    {
      id: 18,
      url: image18,
      type: "image",
      caption: "Mountain selfies",
      date: "Hiking 2026",
      rotation: -2
    }
    ,

    {
      id: 19,
      url: image19,
      type: "image",
      caption: "Late night laughter",
      date: "Forever Nights",
      rotation: 5
    }
    ,

    {
      id: 20,
      url: image20,
      type: "image",
      caption: "Picnic chaos",
      date: "Weekend Fun",
      rotation: -4
    }
    ,

    {
      id: 21,
      url: image21,
      type: "image",
      caption: "Train adventures",
      date: "Spring Travel",
      rotation: -4
    },
    {
      id: 22,
      url: image22,
      type: "image",
      caption: "Beach giggles",
      date: "Summer Trip",
      rotation: -4
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-100 via-purple-100 to-blue-100 relative overflow-hidden">
      {/* Simplified background effects */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-pink-200/20 via-transparent to-transparent pointer-events-none" />

      {/* Single optimized glow */}
      <motion.div
        animate={{
          scale: [1, 1.1, 1],
          opacity: [0.1, 0.18, 0.1],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[500px] h-[500px] sm:w-[700px] sm:h-[700px] bg-gradient-to-r from-pink-300/25 to-purple-300/25 rounded-full blur-[100px] will-change-transform"
      />

      {/* Reduced floating sparkles - only 4 */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(4)].map((_, i) => (
          <DecorativeSparkle key={i} delay={i * 0.5} index={i} />
        ))}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        {/* Header */}
        <motion.header
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12 sm:mb-16 lg:mb-20"
        >
          {/* Top decorative element - simplified */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="flex items-center justify-center gap-2 sm:gap-3 mb-6 sm:mb-8"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="will-change-transform"
            >
              <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-pink-400/70" />
            </motion.div>
            <div className="h-px w-12 sm:w-16 bg-gradient-to-r from-transparent via-pink-400/60 to-transparent" />
            <Heart className="w-4 h-4 sm:w-5 sm:h-5 text-rose-500 fill-rose-400" />
            <div className="h-px w-12 sm:w-16 bg-gradient-to-r from-transparent via-pink-400/60 to-transparent" />
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="will-change-transform"
            >
              <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-pink-400/70" />
            </motion.div>
          </motion.div>

          {/* Title */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="space-y-3 sm:space-y-4"
          >
            <motion.h1
              animate={{
                textShadow: [
                  "0 0 15px rgba(244, 114, 182, 0.1)",
                  "0 0 22px rgba(244, 114, 182, 0.15)",
                  "0 0 15px rgba(244, 114, 182, 0.1)",
                ],
              }}
              transition={{ duration: 3, repeat: Infinity }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-handwriting text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 text-transparent bg-clip-text leading-tight px-4"
            >
              Our Memory Lane
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.5 }}
              className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-600 font-serif italic max-w-2xl mx-auto px-4"
            >
              Captured moments that tell our beautiful story
            </motion.p>
          </motion.div>

          {/* Simplified heart decoration - only 3 hearts */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex items-center justify-center gap-2 mt-6 sm:mt-8"
          >
            {[...Array(3)].map((_, i) => (
              <motion.div
                key={i}
                animate={{
                  y: [0, -8, 0],
                  opacity: [0.3, 0.55, 0.3],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: i * 0.3,
                }}
                className="will-change-transform"
              >
                <Heart className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-pink-400/50 fill-pink-300/50" />
              </motion.div>
            ))}
          </motion.div>
        </motion.header>

        {/* Optimized Memory Grid - mobile-first responsive */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-10 mb-16 sm:mb-20 lg:mb-24"
        >
          {displayMemories.map((memory, index) => (
            <motion.div
              key={memory.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "100px", amount: 0.1 }}
              transition={{
                duration: 0.6,
                delay: index * 0.1,
                ease: "easeOut"
              }}
            >
              <PolaroidCard memory={memory} index={index} />
            </motion.div>
          ))}
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "100px" }}
          transition={{ duration: 0.7 }}
          className="flex flex-col items-center justify-center py-12 sm:py-16 relative"
        >
          {/* Simplified background glow */}
          <motion.div
            animate={{
              scale: [1, 1.08, 1],
              opacity: [0.1, 0.18, 0.1],
            }}
            transition={{ duration: 4, repeat: Infinity }}
            className="absolute inset-0 flex items-center justify-center"
          >
            <div className="w-48 h-48 sm:w-64 sm:h-64 md:w-80 md:h-80 bg-gradient-to-br from-pink-300/20 to-purple-300/20 rounded-full blur-[60px]" />
          </motion.div>

          {/* Content */}
          <div className="relative z-10 space-y-6 sm:space-y-8 text-center">
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="font-handwriting text-lg sm:text-xl md:text-2xl text-pink-600 px-4"
            >
              Ready for the grand finale?
            </motion.p>

            <Link href="/surprise">
              <motion.button
                whileHover={{ scale: 1.03, y: -3 }}
                whileTap={{ scale: 0.97 }}
                className="group relative px-6 sm:px-8 md:px-12 py-3 sm:py-4 md:py-5 bg-gradient-to-r from-rose-500 via-pink-500 to-purple-500 text-white rounded-full font-serif text-sm sm:text-base md:text-lg shadow-xl shadow-pink-300/40 overflow-hidden will-change-transform touch-manipulation"
              >
                {/* Simplified glow */}
                <motion.div
                  animate={{
                    scale: [1, 1.3, 1],
                    opacity: [0.4, 0, 0.4],
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="absolute inset-0 bg-white/20 rounded-full"
                />

                <span className="relative flex items-center gap-2 sm:gap-3">
                  Continue the Journey
                  <motion.div
                    animate={{ x: [0, 4, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    className="will-change-transform"
                  >
                    <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
                  </motion.div>
                </span>
              </motion.button>
            </Link>

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="text-xs sm:text-sm md:text-base text-gray-500 italic px-4"
            >
              The best is yet to come ♡
            </motion.p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}