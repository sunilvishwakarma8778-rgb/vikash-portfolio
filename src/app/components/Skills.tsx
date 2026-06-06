import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";

export default function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const skills = [
    { name: "Graphic Design", level: 95 },
    { name: "Branding & Visual Identity", level: 90 },
    { name: "Logo Design", level: 92 },
    { name: "Poster Design", level: 88 },
    { name: "Banner Design", level: 87 },
    { name: "Motion Graphics", level: 85 },
    { name: "Video Editing", level: 90 },
    { name: "Adobe Photoshop", level: 95 },
    { name: "Adobe Illustrator", level: 93 },
    { name: "Adobe Premiere Pro", level: 88 },
    { name: "Adobe After Effects", level: 85 },
    { name: "Adobe InDesign", level: 82 },
    { name: "Lightroom Classic", level: 80 },
    { name: "Basic VFX", level: 75 },
    { name: "Visual Storytelling", level: 90 },
  ];

  return (
    <section ref={ref} className="relative py-32 px-6 bg-gradient-to-b from-[#0A192F] to-[#050505]">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="space-y-16"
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
              My <span className="text-[#3B82F6]">Skills</span>
            </motion.h2>
            <motion.div
              className="h-1 w-24 bg-gradient-to-r from-transparent via-[#3B82F6] to-transparent mx-auto"
              initial={{ scaleX: 0 }}
              animate={isInView ? { scaleX: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
            />
          </div>

          {/* Skills Grid */}
          <div className="grid md:grid-cols-2 gap-8">
            {skills.map((skill, index) => (
              <motion.div
                key={index}
                className="group"
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.3 + index * 0.05 }}
              >
                {/* Skill Card */}
                <div className="relative p-6 rounded-2xl bg-white/5 border border-[#3B82F6]/30 backdrop-blur-sm overflow-hidden">
                  {/* Background Glow */}
                  <div className="absolute inset-0 bg-gradient-to-br from-[#3B82F6]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                  {/* Content */}
                  <div className="relative space-y-4">
                    {/* Skill Name and Percentage */}
                    <div className="flex items-center justify-between">
                      <h3
                        className="text-lg text-white"
                        style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                      >
                        {skill.name}
                      </h3>
                      <span
                        className="text-[#3B82F6] text-lg"
                        style={{ fontFamily: "'Inter', sans-serif" }}
                      >
                        {skill.level}%
                      </span>
                    </div>

                    {/* Progress Bar Container */}
                    <div className="relative h-3 bg-white/10 rounded-full overflow-hidden">
                      {/* Progress Bar Background Glow */}
                      <motion.div
                        className="absolute inset-0 bg-[#3B82F6]/20 blur-sm"
                        initial={{ width: "0%" }}
                        animate={isInView ? { width: `${skill.level}%` } : {}}
                        transition={{ duration: 1.5, delay: 0.4 + index * 0.05, ease: "easeOut" }}
                      />

                      {/* Progress Bar */}
                      <motion.div
                        className="relative h-full bg-gradient-to-r from-[#3B82F6] to-[#60A5FA] rounded-full shadow-[0_0_10px_rgba(59,130,246,0.8)]"
                        initial={{ width: "0%" }}
                        animate={isInView ? { width: `${skill.level}%` } : {}}
                        transition={{ duration: 1.5, delay: 0.4 + index * 0.05, ease: "easeOut" }}
                      >
                        {/* Animated Shimmer */}
                        <motion.div
                          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                          animate={{ x: ["-100%", "200%"] }}
                          transition={{
                            duration: 2,
                            repeat: Infinity,
                            ease: "linear",
                            delay: 1.5 + index * 0.05,
                          }}
                        />
                      </motion.div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
