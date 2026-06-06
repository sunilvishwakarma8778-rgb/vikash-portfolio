import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef, useState } from "react";
import { Mail, Phone, MapPin, Send, Linkedin, Github, Instagram } from "lucide-react";

export default function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
  };

  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "vikas@example.com",
      href: "mailto:vikas@example.com",
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+91 XXXXX XXXXX",
      href: "tel:+91XXXXXXXXXX",
    },
    {
      icon: MapPin,
      label: "Location",
      value: "Lucknow, India",
      href: "#",
    },
  ];

  const socialLinks = [
    { icon: Linkedin, href: "#", name: "LinkedIn" },
    { icon: Github, href: "#", name: "GitHub" },
    { icon: Instagram, href: "#", name: "Instagram" },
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
              Get In <span className="text-[#3B82F6]">Touch</span>
            </motion.h2>
            <motion.div
              className="h-1 w-24 bg-gradient-to-r from-transparent via-[#3B82F6] to-transparent mx-auto"
              initial={{ scaleX: 0 }}
              animate={isInView ? { scaleX: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
            />
          </div>

          {/* Content Grid */}
          <div className="grid md:grid-cols-2 gap-12">
            {/* Left Side - Contact Info */}
            <motion.div
              className="space-y-8"
              initial={{ opacity: 0, x: -50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <div className="space-y-6">
                <h3
                  className="text-3xl text-white"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  Let's work together
                </h3>
                <p
                  className="text-white/70 leading-relaxed"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  Have a project in mind? Let's create something amazing together. Feel free to reach out!
                </p>
              </div>

              {/* Contact Info Cards */}
              <div className="space-y-4">
                {contactInfo.map((item, index) => (
                  <motion.a
                    key={index}
                    href={item.href}
                    className="group flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-[#3B82F6]/30 backdrop-blur-sm hover:bg-white/10 transition-all"
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                    whileHover={{ x: 10 }}
                  >
                    <div className="w-12 h-12 flex items-center justify-center bg-[#3B82F6]/20 rounded-lg group-hover:bg-[#3B82F6]/30 transition-colors">
                      <item.icon className="w-6 h-6 text-[#3B82F6]" />
                    </div>
                    <div>
                      <p
                        className="text-white/60 text-sm"
                        style={{ fontFamily: "'Inter', sans-serif" }}
                      >
                        {item.label}
                      </p>
                      <p
                        className="text-white"
                        style={{ fontFamily: "'Inter', sans-serif" }}
                      >
                        {item.value}
                      </p>
                    </div>
                  </motion.a>
                ))}
              </div>

              {/* Social Links */}
              <div className="space-y-4">
                <p
                  className="text-white/60"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  Connect with me
                </p>
                <div className="flex gap-4">
                  {socialLinks.map((social, index) => (
                    <motion.a
                      key={index}
                      href={social.href}
                      className="group relative w-12 h-12 flex items-center justify-center bg-white/5 border border-[#3B82F6]/30 rounded-lg backdrop-blur-sm hover:bg-[#3B82F6]/20 transition-all"
                      initial={{ opacity: 0, scale: 0 }}
                      animate={isInView ? { opacity: 1, scale: 1 } : {}}
                      transition={{ duration: 0.4, delay: 0.6 + index * 0.1 }}
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <social.icon className="w-5 h-5 text-white/80 group-hover:text-[#3B82F6] transition-colors" />
                      <div className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity shadow-[0_0_20px_rgba(59,130,246,0.4)]" />
                    </motion.a>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Right Side - Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name Input */}
                <motion.div
                  className="space-y-2"
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.5 }}
                >
                  <label
                    className="text-white/80 text-sm"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    Your Name
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 bg-white/5 border border-[#3B82F6]/30 rounded-lg text-white placeholder-white/40 focus:outline-none focus:border-[#3B82F6] transition-colors backdrop-blur-sm"
                    placeholder="Enter your name"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  />
                </motion.div>

                {/* Email Input */}
                <motion.div
                  className="space-y-2"
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.6 }}
                >
                  <label
                    className="text-white/80 text-sm"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    Your Email
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 bg-white/5 border border-[#3B82F6]/30 rounded-lg text-white placeholder-white/40 focus:outline-none focus:border-[#3B82F6] transition-colors backdrop-blur-sm"
                    placeholder="Enter your email"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  />
                </motion.div>

                {/* Message Input */}
                <motion.div
                  className="space-y-2"
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.7 }}
                >
                  <label
                    className="text-white/80 text-sm"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    Your Message
                  </label>
                  <textarea
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    rows={6}
                    className="w-full px-4 py-3 bg-white/5 border border-[#3B82F6]/30 rounded-lg text-white placeholder-white/40 focus:outline-none focus:border-[#3B82F6] transition-colors backdrop-blur-sm resize-none"
                    placeholder="Tell me about your project..."
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  />
                </motion.div>

                {/* Submit Button */}
                <motion.button
                  type="submit"
                  className="group relative w-full px-8 py-4 bg-[#3B82F6] text-white rounded-lg overflow-hidden"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.8 }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-[#3B82F6] to-[#60A5FA] opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="relative flex items-center justify-center gap-2">
                    <span>Send Message</span>
                    <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </div>
                  <div className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity shadow-[0_0_30px_rgba(59,130,246,0.6)]" />
                </motion.button>
              </form>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
