import React, { useRef } from 'react'
import { motion } from "framer-motion";
import "./Start.css"
import BootText from "./BootText"
import FeatureCarousel from './FeatureCarousel';
import Navbar from './Navbar';
import Footer from './Footer';
import { Link } from 'react-router-dom';
const Start = () => {
  return (
    <>
      <Navbar />
      <div className="flex items-center flex-col">
        <section className="md:mt-30 mt-25">
          <BootText />
        </section>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            delay: 2.4,
            duration: 0.8,
            ease: "easeOut",
          }}
          className="md:-mt-10 "
        >
          <div className="flex flex-col items-center w-full max-w-[1100px] mx-auto px-5">
            <p className="text-white/80 text-lg font-medium md:text-[20px] text-center">
              Stream freely. Chat instantly.
            </p>
            <p className="mt-1 text-white/50 text-sm tracking-wide md:text-[16px] text-center">
              Your music, your people.
            </p>
            <div className="flex md:mt-7 mt-4 gap-4 justify-center">
              <Link to="/getstarted"
                className="
  cursor-pointer
    group
    flex items-center gap-2

    bg-[#f5f5f7]
    text-black
    font-medium
    text-[15px]

    px-5 py-2.5
    rounded-[10px]

    shadow-[0_1px_1px_rgba(0,0,0,0.15),0_4px_10px_rgba(0,0,0,0.15)]

    hover:bg-white
    active:scale-[0.98]

    transition-all duration-150
  "
              >
                Get started

                <span
                  className="
      inline-block
      translate-x-0
      group-hover:translate-x-1
      transition-transform duration-150
      md:mt-0
      -mt-1
    "
                >
                  →
                </span>
              </Link>
              <button
                className="
  cursor-pointer
    group
    flex items-center gap-2
 border border-white/20
    bg-white/10
    text-white
    font-medium
    text-[15px]

    px-5 py-2.5
    rounded-[10px]

    shadow-[0_1px_1px_rgba(0,0,0,0.15),0_4px_10px_rgba(0,0,0,0.15)]

    hover:bg-white/15
    active:scale-[0.98]

    transition-all duration-150
  "
              >
                documentation

              </button>

            </div>
            <div className="relative w-full overflow-hidden pointer-events-none select-none md:mt-3 -mt-6">
              <svg
                viewBox="0 0 1440 180"
                xmlns="http://www.w3.org/2000/svg"
                className="w-full h-[180px] block"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="arcGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#ff2f92" stopOpacity="0.35" />
                    <stop offset="50%" stopColor="#6b7cff" stopOpacity="0.7" />
                    <stop offset="100%" stopColor="#ff2f92" stopOpacity="0.35" />
                  </linearGradient>

                  <filter id="softGlow">
                    <feGaussianBlur stdDeviation="3" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>

                <path
                  d="M 0 120 C 360 40, 1080 40, 1440 120"
                  fill="none"
                  stroke="url(#arcGradient)"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  filter="url(#softGlow)"
                />
              </svg>
            </div>








            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: 2.4,
                duration: 0.8,
                ease: "easeOut",
              }}
              className="md:-mt-10 "
            >
              <div className="w-full max-w-[1100px] mx-auto px-5">
                <div className="flex flex-col md:mt-11 -mt-7">
                  <div className="
  md:flex
  md:flex-col
  lg:flex-row
  md:gap-8
  lg:gap-11
  items-center">
                    <img src="Prev.svg" className='w-full w-full     overflow-hidden

    bg-white/[0.05]
    border border-white/15

    shadow-[0_25px_60px_rgba(0,0,0,0.6)] rounded-2xl' />
                    <p className='text-white w-full md:text-[18px] text-[12px] text-left border border-white/15 rounded-2xl px-7 py-4 bg-white/[0.06]
shadow-[0_20px_40px_rgba(0,0,0,0.45)] md:mt-0 mt-3
'>
                      WacheIt is a free music streaming platform built for shared listening.
                      Discover tracks, stream instantly, and chat with friends in real time.
                      No subscriptions, no interruptions—just music and conversation together.
                      Listen solo or invite others to join your vibe anytime.
                      Share reactions, talk through your favorite moments, and explore together.
                      Everything happens in one place, without switching apps.
                      Turn every song into a shared moment, not a solo experience.
                    </p>
                  </div>
                </div></div>
              <div className="md:flex hidden">

              </div>
            </motion.div>

          </div>
          <FeatureCarousel />
          <Link to="/getstarted"
            className="
  w-fit
  mx-auto
  cursor-pointer
    group
    flex items-center gap-2

    bg-[#f5f5f7]
    text-black
    font-medium
    md:text-[20px]
    text-[18px]
    md:px-7 py-2
    px-4
    mt-20
    rounded-[10px]

    shadow-[0_1px_1px_rgba(0,0,0,0.15),0_4px_10px_rgba(0,0,0,0.15)]

    hover:bg-white
    active:scale-[0.98]

    transition-all duration-150
    md:mt-20
  "
          >
            Get started

            <span
              className="
      inline-block
      translate-x-0
      group-hover:translate-x-1
      transition-transform duration-150
      md:mt-0
      -mt-1
    "
            >
              →
            </span>
          </Link>
        </motion.div>
      </div>
      <Footer />
    </>
  )
}

export default Start
