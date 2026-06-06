import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";
import { Quote, Star } from "lucide-react";

export default function Testimonials() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Marketing Director",
      company: "TechCorp",
      text: "Vikas transformed our brand identity with exceptional creativity and professionalism. His designs exceeded our expectations and truly captured our vision.",
      rating: 5,
    },
    {
      name: "Michael Chen",
      role: "Founder",
      company: "StartupHub",
      text: "Working with Vikas was a game-changer for our social media presence. The graphics he created drove incredible engagement and elevated our brand.",
      rating: 5,
    },
    {
      name: "Emily Rodriguez",
      role: "Creative Director",
      company: "DesignStudio",
      text: "Outstanding motion graphics work! Vikas delivered high-quality animations that brought our concepts to life. Highly recommended!",
      rating: 5,
    },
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
              Client <span className="text-[#3B82F6]">Testimonials</span>
            </motion.h2>
            <motion.div
              className="h-1 w-24 bg-gradient-to-r from-transparent via-[#3B82F6] to-transparent mx-auto"
              initial={{ scaleX: 0 }}
              animate={isInView ? { scaleX: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
            />
          </div>

          {/* Testimonials Grid */}
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                className="group relative"
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.3 + index * 0.2 }}
                whileHover={{ y: -10 }}
              >
                {/* Glass Card */}
                <div className="relative h-full p-8 rounded-2xl bg-white/5 border border-[#3B82F6]/30 backdrop-blur-md overflow-hidden">
                  {/* Glassmorphism Effect */}
                  <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent opacity-50" />

                  {/* Animated Background Glow */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-br from-[#3B82F6]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"
                  />

                  {/* Content */}
                  <div className="relative space-y-6">
                    {/* Quote Icon */}
                    <motion.div
                      className="w-12 h-12 bg-[#3B82F6]/20 rounded-lg flex items-center justify-center"
                      whileHover={{ rotate: 180 }}
                      transition={{ duration: 0.5 }}
                    >
                      <Quote className="w-6 h-6 text-[#3B82F6]" />
                    </motion.div>

                    {/* Rating Stars */}
                    <div className="flex gap-1">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, scale: 0 }}
                          animate={isInView ? { opacity: 1, scale: 1 } : {}}
                          transition={{ duration: 0.3, delay: 0.4 + index * 0.2 + i * 0.05 }}
                        >
                          <Star className="w-5 h-5 fill-[#3B82F6] text-[#3B82F6]" />
                        </motion.div>
                      ))}
                    </div>

                    {/* Testimonial Text */}
                    <p
                      className="text-white/80 leading-relaxed"
                      style={{ fontFamily: "'Inter', sans-serif" }}
                    >
                      "{testimonial.text}"
                    </p>

                    {/* Divider */}
                    <div className="h-px bg-gradient-to-r from-[#3B82F6]/50 via-[#3B82F6] to-[#3B82F6]/50" />

                    {/* Author Info */}
                    <div className="space-y-1">
                      <h4
                        className="text-white text-lg"
                        style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                      >
                        {testimonial.name}
                      </h4>
                      <p
                        className="text-[#3B82F6] text-sm"
                        style={{ fontFamily: "'Inter', sans-serif" }}
                      >
                        {testimonial.role}
                      </p>
                      <p
                        className="text-white/60 text-sm"
                        style={{ fontFamily: "'Inter', sans-serif" }}
                      >
                        {testimonial.company}
                      </p>
                    </div>
                  </div>

                  {/* Corner Accent Lines */}
                  <motion.div
                    className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-[#3B82F6] opacity-0 group-hover:opacity-100 transition-opacity"
                  />
                  <motion.div
                    className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-[#3B82F6] opacity-0 group-hover:opacity-100 transition-opacity"
                  />
                </div>

                {/* Outer Glow */}
                <motion.div
                  className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
                  style={{
                    boxShadow: "0 0 40px rgba(59, 130, 246, 0.3)",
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
