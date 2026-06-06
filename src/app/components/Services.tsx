import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";
import { Palette, Layers, Share2, FileImage, ImageIcon, Video, Film, Megaphone } from "lucide-react";

export default function Services() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const services = [
    {
      icon: Palette,
      title: "Logo Design",
      description: "Unique and memorable logo designs that capture your brand essence",
      gradient: "from-[#3B82F6] to-[#60A5FA]",
    },
    {
      icon: Layers,
      title: "Brand Identity Design",
      description: "Complete brand identity packages with guidelines and collateral",
      gradient: "from-[#60A5FA] to-[#93C5FD]",
    },
    {
      icon: Share2,
      title: "Social Media Design",
      description: "Eye-catching social media graphics that boost engagement",
      gradient: "from-[#3B82F6] to-[#2563EB]",
    },
    {
      icon: FileImage,
      title: "Poster Design",
      description: "Impactful poster designs for events, promotions, and campaigns",
      gradient: "from-[#2563EB] to-[#1D4ED8]",
    },
    {
      icon: ImageIcon,
      title: "Banner Design",
      description: "Professional banners for web, print, and outdoor advertising",
      gradient: "from-[#60A5FA] to-[#3B82F6]",
    },
    {
      icon: Video,
      title: "Motion Graphics",
      description: "Dynamic motion graphics and animations for digital media",
      gradient: "from-[#93C5FD] to-[#60A5FA]",
    },
    {
      icon: Film,
      title: "Video Editing",
      description: "Professional video editing with color grading and effects",
      gradient: "from-[#2563EB] to-[#3B82F6]",
    },
    {
      icon: Megaphone,
      title: "Advertising Creatives",
      description: "Creative advertising solutions that drive results",
      gradient: "from-[#1D4ED8] to-[#2563EB]",
    },
  ];

  return (
    <section ref={ref} className="relative py-32 px-6 bg-gradient-to-b from-[#050505] to-[#0A192F]">
      <div className="max-w-7xl mx-auto">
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
              My <span className="text-[#3B82F6]">Services</span>
            </motion.h2>
            <motion.div
              className="h-1 w-24 bg-gradient-to-r from-transparent via-[#3B82F6] to-transparent mx-auto"
              initial={{ scaleX: 0 }}
              animate={isInView ? { scaleX: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
            />
          </div>

          {/* Services Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <motion.div
                key={index}
                className="group relative"
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                whileHover={{ y: -10 }}
              >
                {/* Service Card */}
                <div className="relative h-full p-6 rounded-2xl bg-white/5 border border-[#3B82F6]/30 backdrop-blur-sm overflow-hidden">
                  {/* Animated Background Gradient */}
                  <motion.div
                    className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-10 transition-opacity`}
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 0.1 }}
                  />

                  {/* Content */}
                  <div className="relative space-y-4">
                    {/* Icon */}
                    <motion.div
                      className="relative w-16 h-16 flex items-center justify-center"
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                    >
                      {/* Icon Background */}
                      <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} rounded-xl opacity-20 group-hover:opacity-30 transition-opacity blur-sm`} />
                      <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} rounded-xl opacity-20`} />

                      {/* Icon */}
                      <service.icon className="w-8 h-8 text-[#3B82F6] relative z-10 group-hover:text-white transition-colors" />
                    </motion.div>

                    {/* Title */}
                    <h3
                      className="text-xl text-white"
                      style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                    >
                      {service.title}
                    </h3>

                    {/* Description */}
                    <p
                      className="text-white/60 text-sm leading-relaxed"
                      style={{ fontFamily: "'Inter', sans-serif" }}
                    >
                      {service.description}
                    </p>

                    {/* Hover Line */}
                    <motion.div
                      className="h-px bg-gradient-to-r from-[#3B82F6] to-transparent"
                      initial={{ scaleX: 0 }}
                      whileHover={{ scaleX: 1 }}
                      transition={{ duration: 0.3 }}
                    />
                  </div>

                  {/* Corner Accents */}
                  <motion.div
                    className="absolute top-0 right-0 w-20 h-20 bg-[#3B82F6] rounded-bl-full opacity-0 group-hover:opacity-5 transition-opacity"
                  />
                  <motion.div
                    className="absolute bottom-0 left-0 w-20 h-20 bg-[#3B82F6] rounded-tr-full opacity-0 group-hover:opacity-5 transition-opacity"
                  />
                </div>

                {/* Glow Effect */}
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
