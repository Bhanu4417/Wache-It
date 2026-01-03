import { motion } from "framer-motion";

export default function BootText() {
  return (
    <div className="flex items-center justify-center w-full bg-black overflow-hidden">
      <svg
        viewBox="0 0 900 200"
        className="w-[90vw] max-w-5xl"
      >
        <defs>
          <mask id="writeMask">
            <motion.line
              x1="0"
              y1="100"
              x2="900"
              y2="100"
              stroke="white"
              strokeWidth="140"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 3, ease: "easeInOut" }}
            />
          </mask>
        </defs>

        <text
          x="50%"
          y="50%"
          dominantBaseline="middle"
          textAnchor="middle"
          mask="url(#writeMask)"
          style={{
            fontFamily: "Pacifico",
            fontSize: "96px",
            fill: "white",
          }}
        >
          Why hear alone ?
        </text>
      </svg>
    </div>
  );
}
