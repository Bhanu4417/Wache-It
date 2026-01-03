import { useState } from "react"
import { Github } from "lucide-react"

export default function Navbar() {
  const [open, setOpen] = useState(false)

const NavItem = ({ label }) => (
  <span className="relative inline-block cursor-pointer pb-1 group">
    <span className="text-sm font-medium text-neutral-300 transition md:group-hover:text-white">
      {label}
    </span>

    <span
      className="
        pointer-events-none
        absolute left-0 bottom-0
        h-[2px] w-full
        bg-neutral-200
        scale-x-0 origin-left
        transition-transform duration-300 ease-out
        hidden md:block
        md:group-hover:scale-x-100
      "
    />
  </span>
)


  return (
    <nav
      className="
        fixed top-6 left-1/2 -translate-x-1/2 z-50
        w-[90%] max-w-5xl
        backdrop-blur-xl bg-neutral-900/70
        border border-neutral-700/50
        rounded-2xl px-6 py-3
        shadow-lg shadow-black/40
      "
    >

      <div className="flex items-center justify-between">

        <div className="flex items-center gap-3">
      <div className="relative flex items-center justify-center">

  <div
    className="
      absolute
      -inset-1.5
      rounded-xl
      bg-white/25
      blur-md
      opacity-70
      z-0
    "
  />


  <img
    src="/logo.svg"
    alt="WacheIt Logo"
    className="relative z-10 w-9 h-9 rounded-xl object-cover dark:invert"
  />
</div>


          <div className="flex items-end">
            <span className="text-lg font-medium tracking-tight text-neutral-200">
              Wache
            </span>
            <span
              className="mx-[1px] text-2xl leading-none text-neutral-200"
              style={{ fontFamily: "Times New Roman, serif" }}
            >
              I
            </span>
            <span className="text-lg font-medium tracking-tight text-neutral-200">
              t
            </span>
          </div>
        </div>


        <div className="hidden md:flex items-center gap-8">
          <NavItem label="Home" />
          <NavItem label="About It!" />
          <NavItem label="Video Overview" />
        </div>


        <a
          href="#"
          className="
            hidden md:flex items-center gap-2
            text-sm font-medium text-neutral-200
            border border-neutral-600
            rounded-xl px-4 py-2
            hover:bg-neutral-800 hover:text-white
            transition
          "
        >
          <Github size={16} />
          GitHub
        </a>


        <button
          onClick={() => setOpen(!open)}
          className="md:hidden relative w-7 h-7 flex items-center justify-center active:scale-90"
        >
          <span
            className={`
              absolute h-[2px] w-6 bg-neutral-200
              transition-all duration-300 ease-[cubic-bezier(.68,-0.6,.32,1.6)]
              ${open ? "rotate-45 translate-y-0" : "-translate-y-2"}
            `}
          />
          <span
            className={`
              absolute h-[2px] w-6 bg-neutral-200
              transition-all duration-300 ease-[cubic-bezier(.68,-0.6,.32,1.6)]
              ${open ? "scale-x-0 opacity-0" : "scale-x-100 opacity-100"}
            `}
          />
          <span
            className={`
              absolute h-[2px] w-6 bg-neutral-200
              transition-all duration-300 ease-[cubic-bezier(.68,-0.6,.32,1.6)]
              ${open ? "-rotate-45 translate-y-0" : "translate-y-2"}
            `}
          />
        </button>
      </div>


      <div
        className={`
          md:hidden overflow-hidden
          transition-all duration-300 ease-out
          ${open ? "max-h-96 opacity-100 mt-4" : "max-h-0 opacity-0"}
        `}
      >
        <div
          className={`
            flex flex-col gap-4
            border-t border-neutral-700/50 pt-4
            transform transition-all duration-300
            ${open ? "translate-y-0" : "-translate-y-2"}
          `}
        >
          <NavItem label="Home" />
          <NavItem label="About It!" />
          <NavItem label="Video Overview" />

          <a
            href="#"
            className="
              mt-2 flex items-center justify-center gap-2
              text-sm font-medium text-neutral-200
              border border-neutral-600
              rounded-xl px-4 py-2
              hover:bg-neutral-800 hover:text-white
              transition
            "
          >
            <Github size={16} />
            GitHub
          </a>
        </div>
      </div>
    </nav>
  )
}
