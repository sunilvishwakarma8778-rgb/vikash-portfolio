import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="relative py-32 px-6 bg-gradient-to-b from-[#0A192F] to-[#050505]">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="space-y-12"
        >
          {/* Section Title */}
          <div className="text-center space-y-4">
            <motion.h2
              className="text-5xl md:text-6xl tracking-tight text-white"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6 }}
            >
              About <span className="text-[#3B82F6]">Me</span>
            </motion.h2>
            <motion.div
              className="h-1 w-24 bg-gradient-to-r from-transparent via-[#3B82F6] to-transparent mx-auto"
              initial={{ scaleX: 0 }}
              animate={isInView ? { scaleX: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
            />
          </div>

          {/* Content Grid */}
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left Side - Image/Graphic */}
            <motion.div
              className="relative"
              initial={{ opacity: 0, x: -50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <div className="relative aspect-square rounded-2xl overflow-hidden bg-gradient-to-br from-[#3B82F6]/20 to-transparent border border-[#3B82F6]/30 backdrop-blur-sm">
                {/* Animated Grid Background */}
                <div className="absolute inset-0 opacity-20">
                  {[...Array(10)].map((_, i) => (
                    <motion.div
                      key={`h-${i}`}
                      className="absolute w-full h-px bg-[#3B82F6]"
                      style={{ top: `${i * 10}%` }}
                      initial={{ scaleX: 0 }}
                      animate={isInView ? { scaleX: 1 } : {}}
                      transition={{ duration: 1, delay: i * 0.05 }}
                    />
                  ))}
                  {[...Array(10)].map((_, i) => (
                    <motion.div
                      key={`v-${i}`}
                      className="absolute h-full w-px bg-[#3B82F6]"
                      style={{ left: `${i * 10}%` }}
                      initial={{ scaleY: 0 }}
                      animate={isInView ? { scaleY: 1 } : {}}
                      transition={{ duration: 1, delay: i * 0.05 }}
                    />
                  ))}
                </div>

                {/* Center Circle with Initials */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <motion.div
                    className="w-48 h-48 rounded-full bg-gradient-to-br from-[#3B82F6] to-[#60A5FA] flex items-center justify-center shadow-[0_0_50px_rgba(59,130,246,0.5)]"
                    initial={{ scale: 0 }}
                    animate={isInView ? { scale: 1, rotate: 360 } : {}}
                    transition={{ duration: 1, delay: 0.5 }}
                  >
                    <span className="text-6xl text-white" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                      VG
                    </span>
                  </motion.div>
                </div>

                {/* Orbiting Elements */}
                <motion.div
                  className="absolute inset-0"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                >
                  <div className="absolute top-1/4 left-1/4 w-4 h-4 bg-[#3B82F6] rounded-full shadow-[0_0_20px_rgba(59,130,246,0.8)]" />
                  <div className="absolute top-3/4 right-1/4 w-3 h-3 bg-[#60A5FA] rounded-full shadow-[0_0_20px_rgba(96,165,250,0.8)]" />
                  <div className="absolute bottom-1/3 left-1/3 w-2 h-2 bg-white rounded-full shadow-[0_0_20px_rgba(255,255,255,0.8)]" />
                </motion.div>
              </div>

              {/* Glow Effect */}
              <div className="absolute inset-0 bg-[#3B82F6] rounded-2xl opacity-20 blur-3xl -z-10" />
            </motion.div>

            {/* Right Side - Text */}
            <motion.div
              className="space-y-6"
              initial={{ opacity: 0, x: 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <div className="space-y-6">
                <p
                  className="text-lg md:text-xl text-white/80 leading-relaxed"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  I am a passionate graphic designer focused on creating visually appealing and impactful designs. I specialize in{" "}
                  <span className="text-[#3B82F6] font-medium">branding</span>,{" "}
                  <span className="text-[#3B82F6] font-medium">social media creatives</span>,{" "}
                  <span className="text-[#3B82F6] font-medium">posters</span>,{" "}
                  <span className="text-[#3B82F6] font-medium">banners</span>,{" "}
                  <span className="text-[#3B82F6] font-medium">motion graphics</span>, and{" "}
                  <span className="text-[#3B82F6] font-medium">visual storytelling</span>.
                </p>
                <p
                  className="text-lg md:text-xl text-white/80 leading-relaxed"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  My goal is to transform ideas into engaging visual experiences.
                </p>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-6 pt-8">
                {[
                  { number: "5+", label: "Years Experience" },
                  { number: "100+", label: "Projects Done" },
                  { number: "50+", label: "Happy Clients" },
                ].map((stat, index) => (
                  <motion.div
                    key={index}
                    className="text-center p-4 rounded-xl bg-white/5 border border-[#3B82F6]/30 backdrop-blur-sm"
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.5 + index * 0.1 }}
                    whileHover={{ scale: 1.05, borderColor: "rgba(59, 130, 246, 0.6)" }}
                  >
                    <div
                      className="text-3xl text-[#3B82F6]"
                      style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                    >
                      {stat.number}
                    </div>
                    <div className="text-sm text-white/60 mt-1" style={{ fontFamily: "'Inter', sans-serif" }}>
                      {stat.label}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
