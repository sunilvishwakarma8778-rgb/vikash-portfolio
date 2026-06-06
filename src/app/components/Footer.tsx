import { motion } from "motion/react";
import { Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative py-20 px-6 bg-gradient-to-b from-[#0A192F] to-[#050505]">
      <div className="max-w-6xl mx-auto">
        {/* Main CTA */}
        <motion.div
          className="text-center space-y-8 mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <motion.h2
            className="text-4xl md:text-6xl lg:text-7xl tracking-tight"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="bg-gradient-to-r from-white via-[#3B82F6] to-white bg-clip-text text-transparent font-bold">
              Let's Create Something
            </span>
            <br />
            <span className="bg-gradient-to-r from-[#3B82F6] via-[#60A5FA] to-[#3B82F6] bg-clip-text text-transparent font-bold">
              Amazing Together
            </span>
          </motion.h2>

          {/* Glowing Divider */}
          <motion.div
            className="relative h-px max-w-2xl mx-auto"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.3 }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#3B82F6] to-transparent" />
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-[#3B82F6] to-transparent blur-md"
              animate={{
                opacity: [0.5, 1, 0.5],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          </motion.div>
        </motion.div>

        {/* Footer Content */}
        <motion.div
          className="grid md:grid-cols-3 gap-12 mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          {/* Column 1 - Brand */}
          <div className="space-y-4">
            <h3
              className="text-2xl text-white"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              VIKAS <span className="text-[#3B82F6]">GAUTAM</span>
            </h3>
            <p
              className="text-white/60 leading-relaxed"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Graphic Designer specializing in creating impactful visual experiences through branding, motion graphics, and digital design.
            </p>
          </div>

          {/* Column 2 - Quick Links */}
          <div className="space-y-4">
            <h4
              className="text-white text-lg"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Quick Links
            </h4>
            <ul className="space-y-2">
              {["About", "Skills", "Projects", "Services", "Contact"].map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase()}`}
                    className="text-white/60 hover:text-[#3B82F6] transition-colors"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 - Services */}
          <div className="space-y-4">
            <h4
              className="text-white text-lg"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Services
            </h4>
            <ul className="space-y-2">
              {[
                "Branding",
                "Logo Design",
                "Motion Graphics",
                "Video Editing",
                "Social Media Design",
              ].map((service) => (
                <li key={service}>
                  <span
                    className="text-white/60"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    {service}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>

        {/* Bottom Bar */}
        <motion.div
          className="pt-8 border-t border-[#3B82F6]/20"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            {/* Copyright */}
            <p
              className="text-white/60 text-sm"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              © 2026 Vikas Gautam. All rights reserved.
            </p>

            {/* Made with Love */}
            <div className="flex items-center gap-2 text-white/60 text-sm">
              <span style={{ fontFamily: "'Inter', sans-serif" }}>Made with</span>
              <motion.div
                animate={{
                  scale: [1, 1.2, 1],
                }}
                transition={{
                  duration: 1,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <Heart className="w-4 h-4 fill-[#3B82F6] text-[#3B82F6]" />
              </motion.div>
              <span style={{ fontFamily: "'Inter', sans-serif" }}>in Lucknow, India</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Background Effects */}
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-[#3B82F6] rounded-full opacity-5 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#60A5FA] rounded-full opacity-5 blur-[100px] pointer-events-none" />
    </footer>
  );
}
