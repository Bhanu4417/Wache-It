import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"

const features = [
  {
    title: "Stream Music Free",
    desc: "Play songs instantly with no subscription. Search & vibe.",
    icon: <img src="headphone.svg" className="dark:invert px-1" />,
  },
  {
    title: "Real-time Chat",
    desc: "Chat with friends while listening together live.",
    icon: <img src="chat.svg" className="dark:invert px-1" />,
  },
  {
    title: "Create Playlists",
    desc: "Save tracks and build mood-based playlists.",
    icon: <img src="disc.svg" className="dark:invert px-1 " />,
  },
  {
    title: "Cross-Device Sync",
    desc: "Continue listening on any device seamlessly.",
    icon: <img src="snc.svg" className="dark:invert px-1" />,
  },
]

const variants = {
  enter: (dir) => ({
    x: dir > 0 ? 80 : -80,
    opacity: 0,
  }),
  center: { x: 0, opacity: 1 },
  exit: (dir) => ({
    x: dir > 0 ? -80 : 80,
    opacity: 0,
  }),
}

export default function FeatureCarousel() {
  const [[index, direction], setIndex] = useState([0, 0])

  const next = () => {
    if (index < features.length - 1)
      setIndex([index + 1, 1])
  }

  const prev = () => {
    if (index > 0)
      setIndex([index - 1, -1])
  }

  return (
    <>
    
      <div className="md:hidden mt-10 relative overflow-hidden">
        <AnimatePresence custom={direction} mode="wait">
          <motion.div
            key={index}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="
              mx-auto w-[85%] h-[200px]
              rounded-2xl p-5
              bg-gradient-to-br from-white/[0.10] via-white/[0.05] to-white/[0.02]
              border border-white/10
              backdrop-blur-md
              shadow-[0_20px_50px_rgba(0,0,0,0.6)]
              relative
            "
          >
            <h3 className="text-white text-base font-semibold">
              {features[index].title}
            </h3>

            <p className="mt-2 text-white/60 text-sm leading-snug">
              {features[index].desc}
            </p>

            <div className="
              absolute bottom-3 right-3
              w-9 h-9 rounded-xl
              bg-white/10 border border-white/20
              flex items-center justify-center
            ">
              {features[index].icon}
            </div>
          </motion.div>
        </AnimatePresence>

        {index > 0 && (
          <button
            onClick={prev}
            className="absolute left-2 top-1/2 -translate-y-1/2
              w-8 h-8 rounded-full bg-black/50
              border border-white/20 text-white"
          >
            ‹
          </button>
        )}

        {index < features.length - 1 && (
          <button
            onClick={next}
            className="absolute right-2 top-1/2 -translate-y-1/2
              w-8 h-8 rounded-full bg-black/50
              border border-white/20 text-white"
          >
            ›
          </button>
        )}
      </div>

      <div className="hidden md:grid grid-cols-4 gap-6 mt-12">
        {features.map((f, i) => (
          <div
            key={i}
            className="
              h-[240px]
              rounded-2xl p-6
              bg-gradient-to-br from-white/[0.10] via-white/[0.05] to-white/[0.02]
              border border-white/10
              backdrop-blur-md
              shadow-[0_20px_50px_rgba(0,0,0,0.6)]
              relative
            "
          >
            <h3 className="text-white text-lg font-semibold">{f.title}</h3>
            <p className="mt-3 text-white/60 text-sm">{f.desc}</p>

            <div className="
              absolute bottom-4 right-4
              w-10 h-10 rounded-xl
              bg-white/10 border border-white/20
              flex items-center justify-center
            ">
              {f.icon}
            </div>
          </div>
        ))}
      </div>
    </>
  )
}
