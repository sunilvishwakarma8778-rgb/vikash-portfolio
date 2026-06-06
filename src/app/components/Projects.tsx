import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef, useState } from "react";
import { Eye, ExternalLink } from "lucide-react";

export default function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = [
    "All",
    "Branding",
    "Logo Design",
    "Social Media",
    "Posters",
    "Motion Graphics",
    "Video Editing",
  ];

  const projects = [
    {
      title: "Brand Identity Package",
      category: "Branding",
      image: "branding",
      description: "Complete brand identity with logo, guidelines, and collateral",
    },
    {
      title: "Modern Logo Collection",
      category: "Logo Design",
      image: "logo",
      description: "Minimalist logo designs for tech startups",
    },
    {
      title: "Social Media Campaign",
      category: "Social Media",
      image: "social",
      description: "Instagram and Facebook creative series",
    },
    {
      title: "Event Poster Series",
      category: "Posters",
      image: "poster",
      description: "Concert and festival poster designs",
    },
    {
      title: "Product Animation",
      category: "Motion Graphics",
      image: "motion",
      description: "3D product showcase and explainer videos",
    },
    {
      title: "Commercial Video Edit",
      category: "Video Editing",
      image: "video",
      description: "Professional video editing for brand commercials",
    },
    {
      title: "Corporate Branding",
      category: "Branding",
      image: "corporate",
      description: "Professional brand identity for enterprise clients",
    },
    {
      title: "Billboard Advertisement",
      category: "Posters",
      image: "billboard",
      description: "Large format outdoor advertising designs",
    },
  ];

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  return (
    <section ref={ref} className="relative py-32 px-6 bg-gradient-to-b from-[#0A192F] to-[#050505]">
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
              Featured <span className="text-[#3B82F6]">Projects</span>
            </motion.h2>
            <motion.div
              className="h-1 w-24 bg-gradient-to-r from-transparent via-[#3B82F6] to-transparent mx-auto"
              initial={{ scaleX: 0 }}
              animate={isInView ? { scaleX: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
            />
          </div>

          {/* Category Filter */}
          <motion.div
            className="flex flex-wrap items-center justify-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            {categories.map((category) => (
              <motion.button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-6 py-3 rounded-lg backdrop-blur-sm transition-all ${
                  activeCategory === category
                    ? "bg-[#3B82F6] text-white border-[#3B82F6]"
                    : "bg-white/5 text-white/60 border-[#3B82F6]/30 hover:text-white hover:border-[#3B82F6]/60"
                } border`}
                style={{ fontFamily: "'Inter', sans-serif" }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {category}
              </motion.button>
            ))}
          </motion.div>

          {/* Projects Grid */}
          <motion.div
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
            layout
          >
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.title}
                className="group relative"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                layout
                whileHover={{ y: -10 }}
              >
                {/* Project Card */}
                <div className="relative aspect-square rounded-2xl overflow-hidden bg-gradient-to-br from-[#3B82F6]/20 to-transparent border border-[#3B82F6]/30 backdrop-blur-sm">
                  {/* Project Image Placeholder with Gradient */}
                  <div className="absolute inset-0 bg-gradient-to-br from-[#3B82F6]/30 via-[#60A5FA]/20 to-[#93C5FD]/10">
                    {/* Grid Pattern Overlay */}
                    <div className="absolute inset-0 opacity-30">
                      {[...Array(8)].map((_, i) => (
                        <div
                          key={`h-${i}`}
                          className="absolute w-full h-px bg-[#3B82F6]/50"
                          style={{ top: `${(i + 1) * 12.5}%` }}
                        />
                      ))}
                      {[...Array(8)].map((_, i) => (
                        <div
                          key={`v-${i}`}
                          className="absolute h-full w-px bg-[#3B82F6]/50"
                          style={{ left: `${(i + 1) * 12.5}%` }}
                        />
                      ))}
                    </div>

                    {/* Category Badge */}
                    <div
                      className="absolute top-4 left-4 px-3 py-1 bg-[#3B82F6]/80 backdrop-blur-sm rounded-full text-xs text-white"
                      style={{ fontFamily: "'Inter', sans-serif" }}
                    >
                      {project.category}
                    </div>
                  </div>

                  {/* Hover Overlay */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#0A192F]/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                  >
                    <div className="absolute inset-0 flex flex-col items-center justify-center p-6 space-y-4">
                      {/* Title */}
                      <h3
                        className="text-2xl text-white text-center"
                        style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                      >
                        {project.title}
                      </h3>

                      {/* Description */}
                      <p
                        className="text-white/80 text-center text-sm"
                        style={{ fontFamily: "'Inter', sans-serif" }}
                      >
                        {project.description}
                      </p>

                      {/* Action Buttons */}
                      <div className="flex items-center gap-4 pt-4">
                        <motion.button
                          className="p-3 bg-[#3B82F6] rounded-lg text-white"
                          whileHover={{ scale: 1.1, rotate: 5 }}
                          whileTap={{ scale: 0.95 }}
                        >
                          <Eye className="w-5 h-5" />
                        </motion.button>
                        <motion.button
                          className="p-3 bg-white/10 border border-[#3B82F6]/50 rounded-lg text-white"
                          whileHover={{ scale: 1.1, rotate: -5 }}
                          whileTap={{ scale: 0.95 }}
                        >
                          <ExternalLink className="w-5 h-5" />
                        </motion.button>
                      </div>
                    </div>
                  </motion.div>

                  {/* Glow Effect on Hover */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity shadow-[0_0_40px_rgba(59,130,246,0.4)] rounded-2xl pointer-events-none" />
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
