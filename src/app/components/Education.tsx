import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";
import { GraduationCap, Award, BookOpen } from "lucide-react";

export default function Education() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const education = [
    {
      title: "Bachelor of Arts (B.A.)",
      icon: GraduationCap,
      description: "Comprehensive undergraduate degree",
      year: "2023",
    },
    {
      title: "Computer Operator and Programming Assistant (COPA)",
      icon: Award,
      description: "Technical certification in computer operations",
      year: "2022",
    },
    {
      title: "Advanced Diploma in Computer Applications (ADCA)",
      icon: BookOpen,
      description: "Advanced computer applications training",
      year: "2021",
    },
  ];

  return (
    <section ref={ref} className="relative py-32 px-6 bg-gradient-to-b from-[#050505] to-[#0A192F]">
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
              <span className="text-[#3B82F6]">Education</span>
            </motion.h2>
            <motion.div
              className="h-1 w-24 bg-gradient-to-r from-transparent via-[#3B82F6] to-transparent mx-auto"
              initial={{ scaleX: 0 }}
              animate={isInView ? { scaleX: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
            />
          </div>

          {/* Timeline */}
          <div className="relative max-w-4xl mx-auto">
            {/* Vertical Line */}
            <motion.div
              className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-[#3B82F6] to-transparent hidden md:block"
              initial={{ scaleY: 0 }}
              animate={isInView ? { scaleY: 1 } : {}}
              transition={{ duration: 1.5, delay: 0.3 }}
            />

            {/* Education Items */}
            <div className="space-y-12 md:space-y-24">
              {education.map((item, index) => {
                const isLeft = index % 2 === 0;
                return (
                  <motion.div
                    key={index}
                    className={`relative flex items-center ${
                      isLeft ? "md:flex-row" : "md:flex-row-reverse"
                    } gap-8`}
                    initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.8, delay: 0.4 + index * 0.2 }}
                  >
                    {/* Content Card */}
                    <div className="flex-1">
                      <motion.div
                        className="relative p-6 rounded-2xl bg-white/5 border border-[#3B82F6]/30 backdrop-blur-sm overflow-hidden group"
                        whileHover={{ scale: 1.02, borderColor: "rgba(59, 130, 246, 0.6)" }}
                      >
                        {/* Background Glow */}
                        <div className="absolute inset-0 bg-gradient-to-br from-[#3B82F6]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                        {/* Content */}
                        <div className="relative space-y-3">
                          <div className="flex items-start justify-between gap-4">
                            <div className="flex-1">
                              <h3
                                className="text-xl md:text-2xl text-white"
                                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                              >
                                {item.title}
                              </h3>
                              <p
                                className="text-white/60 mt-2"
                                style={{ fontFamily: "'Inter', sans-serif" }}
                              >
                                {item.description}
                              </p>
                            </div>
                            <div className="flex-shrink-0">
                              <motion.div
                                className="w-12 h-12 rounded-lg bg-[#3B82F6]/20 flex items-center justify-center group-hover:bg-[#3B82F6]/30 transition-colors"
                                whileHover={{ rotate: 360 }}
                                transition={{ duration: 0.6 }}
                              >
                                <item.icon className="w-6 h-6 text-[#3B82F6]" />
                              </motion.div>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="h-px flex-1 bg-gradient-to-r from-[#3B82F6]/50 to-transparent" />
                            <span
                              className="text-[#3B82F6] text-sm"
                              style={{ fontFamily: "'Inter', sans-serif" }}
                            >
                              {item.year}
                            </span>
                          </div>
                        </div>
                      </motion.div>
                    </div>

                    {/* Center Circle */}
                    <div className="hidden md:block absolute left-1/2 -translate-x-1/2">
                      <motion.div
                        className="w-6 h-6 rounded-full bg-[#3B82F6] border-4 border-[#0A192F] shadow-[0_0_20px_rgba(59,130,246,0.6)]"
                        initial={{ scale: 0 }}
                        animate={isInView ? { scale: 1 } : {}}
                        transition={{ duration: 0.4, delay: 0.5 + index * 0.2 }}
                        whileHover={{ scale: 1.5 }}
                      />
                    </div>

                    {/* Spacer for opposite side */}
                    <div className="flex-1 hidden md:block" />
                  </motion.div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
