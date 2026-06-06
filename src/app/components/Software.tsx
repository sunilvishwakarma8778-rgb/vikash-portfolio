import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";

export default function Software() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const software = [
    {
      name: "Photoshop",
      abbr: "Ps",
      color: "#31A8FF",
      description: "Image Editing & Manipulation",
    },
    {
      name: "Illustrator",
      abbr: "Ai",
      color: "#FF9A00",
      description: "Vector Graphics & Logo Design",
    },
    {
      name: "Premiere Pro",
      abbr: "Pr",
      color: "#9999FF",
      description: "Video Editing & Production",
    },
    {
      name: "After Effects",
      abbr: "Ae",
      color: "#9999FF",
      description: "Motion Graphics & VFX",
    },
    {
      name: "InDesign",
      abbr: "Id",
      color: "#FF3366",
      description: "Layout & Publishing",
    },
    {
      name: "Lightroom",
      abbr: "Lr",
      color: "#31A8FF",
      description: "Photo Enhancement",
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
              <span className="text-[#3B82F6]">Software</span> Expertise
            </motion.h2>
            <motion.div
              className="h-1 w-24 bg-gradient-to-r from-transparent via-[#3B82F6] to-transparent mx-auto"
              initial={{ scaleX: 0 }}
              animate={isInView ? { scaleX: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
            />
          </div>

          {/* Software Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
            {software.map((item, index) => (
              <motion.div
                key={index}
                className="group relative"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                whileHover={{ y: -10 }}
              >
                {/* Card */}
                <div className="relative p-8 rounded-2xl bg-white/5 border border-[#3B82F6]/30 backdrop-blur-sm overflow-hidden">
                  {/* Hover Glow Effect */}
                  <motion.div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity"
                    style={{
                      background: `radial-gradient(circle at center, ${item.color}20 0%, transparent 70%)`,
                    }}
                  />

                  {/* Outer Glow Border */}
                  <motion.div
                    className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity"
                    style={{
                      boxShadow: `0 0 30px ${item.color}40`,
                    }}
                  />

                  {/* Content */}
                  <div className="relative space-y-4 text-center">
                    {/* Icon Box */}
                    <motion.div
                      className="w-20 h-20 mx-auto rounded-xl flex items-center justify-center relative overflow-hidden"
                      style={{
                        backgroundColor: `${item.color}20`,
                        borderColor: `${item.color}40`,
                      }}
                      whileHover={{ rotate: [0, -10, 10, -10, 0] }}
                      transition={{ duration: 0.5 }}
                    >
                      {/* Icon Background Glow */}
                      <div
                        className="absolute inset-0 opacity-50 blur-xl group-hover:opacity-100 transition-opacity"
                        style={{ backgroundColor: item.color }}
                      />

                      {/* Abbreviation */}
                      <motion.span
                        className="relative text-3xl text-white z-10"
                        style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                        whileHover={{ scale: 1.2 }}
                      >
                        {item.abbr}
                      </motion.span>
                    </motion.div>

                    {/* Software Name */}
                    <div className="space-y-2">
                      <h3
                        className="text-xl text-white"
                        style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                      >
                        {item.name}
                      </h3>
                      <p
                        className="text-sm text-white/60"
                        style={{ fontFamily: "'Inter', sans-serif" }}
                      >
                        {item.description}
                      </p>
                    </div>
                  </div>

                  {/* Animated Corner Lines */}
                  <motion.div
                    className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 opacity-0 group-hover:opacity-100 transition-opacity"
                    style={{ borderColor: item.color }}
                  />
                  <motion.div
                    className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 opacity-0 group-hover:opacity-100 transition-opacity"
                    style={{ borderColor: item.color }}
                  />
                </div>

                {/* Floating Animation */}
                <motion.div
                  className="absolute inset-0 -z-10 rounded-2xl blur-xl opacity-0 group-hover:opacity-50 transition-opacity"
                  style={{ backgroundColor: item.color }}
                  animate={{
                    scale: [1, 1.1, 1],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
