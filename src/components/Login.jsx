import { useForm } from "react-hook-form"
import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Link } from "react-router-dom"
import { useNavigate } from "react-router-dom"
export default function LoginForm() {
  const navigate = useNavigate()

  const dropVariant = {
    hidden: { opacity: 0, y: -80, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] },
    },
  }

  const fadeVariant = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { duration: 0.2 },
    },
    exit: {
      opacity: 0,
      transition: { duration: 0.15 },
    },
  }

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm()

 const onSubmit = async (data) => {
  const res = await fetch("http://localhost:5000/api/auth/login", {
    method: "POST",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  })

  if (res.ok) {
   navigate("/dashboard")
  } else {
    alert("Invalid email or password")
  }
}

  const [login, setshowlogin] = useState(true)
  const [signup, setshowup] = useState(false)
  const [firstLoad, setFirstLoad] = useState(true)

  return (
    <div className="min-h-[calc(100dvh-80px)] flex items-center justify-center ">
      <AnimatePresence mode="wait">
        {login && (
          <motion.form
            key="login"
            variants={dropVariant}
            initial="hidden"
            animate="visible"
            exit="hidden"
            onSubmit={handleSubmit(onSubmit)}
            className="w-[400px] max-w-[90%] p-6 rounded-xl bg-white/7 backdrop-blur-xl shadow-[0_30px_80px_rgba(0,0,0,0.75)] border border-white/10"
          >
            <h2 style={{ fontFamily: "Pacifico, cursive" }} className="text-white text-xl text-center mb-4 md:text-[50px] text-[30px]">
              Welcome Back
            </h2>
            <div className="text-white/55 text-center md:text-[14px]">Music, messages, moments — together.</div>
  
            <input
              type="email"
              placeholder="Email"
              {...register("email", { required: "Email is required" })}
              className="w-full mb-2 px-3 py-2 rounded-md bg-white/15 text-white outline-none focus:ring-1 focus:ring-white/55 md:mt-7 mt-7"
            />
            {errors.email && (
              <p className="text-red-400 text-sm mb-2">
                {errors.email.message}
              </p>
            )}

       
            <input
              type="password"
              placeholder="Password"
              {...register("password", {
                required: "Password is required",
                minLength: {
                  value: 8,
                  message: "Min 8 characters",
                },
              })}
              className="w-full mb-2 px-3 py-2 rounded-md bg-white/15 text-white outline-none focus:ring-1 focus:ring-white/55 md:mt-3 mt-1"
            />
            {errors.password && (
              <p className="text-red-400 text-sm mb-3">
                {errors.password.message}
              </p>
            )}
            <div className="text-white md:-mt-2 text-right cursor-pointer hover:underline -mt-2 text-[14px]">Forgot password ?</div>
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full mx-auto py-2 rounded-md bg-white text-black font-medium hover:bg-gray-200 transition md:mt-3 mt-3"
            >
              Sign In
            </button>
            <div className="flex justify-center md:mt-5 md:gap-12 mt-3 gap-4">
              <img  src="Google.svg"  onClick={() => {
    window.location.href = "http://localhost:5000/auth/google"}} className="h-auto md:w-13.5 w-11 bg-white/10 rounded-[13px] px-3 py-2 border-white/90" />
              <img src="git.svg" className="dark:invert h-auto md:w-14 w-11 bg-black/10 rounded-[13px] px-2 py-2 border border-white/90" />
            </div>
            <div onClick={() => {
              setshowlogin(false)
              setshowup(true)
            }
            } className="text-white text-center md:mt-5 md:text-[18px] text-[14px] mt-3 cursor-pointer hover:underline">Still dont't have an account ?</div>
            <Link to="/" className="block mx-auto text-white text-center md:mt-5 md:text-[14px] text-[12px] mt-3 cursor-pointer ">← Back to home
            </Link>
          </motion.form>)}
      </AnimatePresence>
      <AnimatePresence mode="wait">
        {signup && <motion.div
          key="signup"
          variants={dropVariant}
          initial="hidden"
          animate="visible"
          exit="hidden"
          className="w-[400px] max-w-[90%] p-6 rounded-xl bg-white/7 backdrop-blur-xl shadow-[0_30px_80px_rgba(0,0,0,0.75)] border border-white/10"
        >
          <h2 style={{ fontFamily: "Pacifico, cursive" }} className="text-white text-xl text-center mb-4 md:text-[50px] text-[30px]">
            Welcome
          </h2>
          <div className="text-white/55 text-center md:text-[16px]">Come listen with us</div>
          <div className="flex-col md:mt-6 mt-4">
            <div onClick={()=>window.location.href="http://localhost:5000/auth/google"} className="flex items-center gap-3 bg-white md:px-4 md:py-2 rounded-2xl px-1 py-1 cursor-pointer"><img src="Google.svg" /><span className="text-black md:text-[25px] font-medium">Continue with Google</span></div>
            <div className="flex items-center my-6">
              <div className="flex-grow h-px bg-white/15" />
              <span className="px-4 text-[18px] text-white/40 tracking-widest">
                OR
              </span>
              <div className="flex-grow h-px bg-white/15" />
            </div>


            <div className="flex items-center gap-3 bg-white md:px-4 md:py-2 rounded-2xl md:mt-8 px-1 py-1 cursor-pointer"><img src="git.svg" className="h-auto w-[3em]" /><span className="text-black md:text-[25px] font-medium">Continue with Github</span></div>
            <div onClick={() => {
              setshowlogin(true)
              setshowup(false)
            }} className="text-white text-center md:mt-5 md:text-[18px] text-[14px] mt-3 cursor-pointer hover:underline">already have an account ?</div>
            <Link to="/" className="block mx-auto w-fit text-white text-center md:mt-5 md:text-[14px] text-[12px] mt-3 cursor-pointer ">← Back to home
            </Link>
          </div>
        </motion.div>}
      </AnimatePresence>
    </div>

  )
}


