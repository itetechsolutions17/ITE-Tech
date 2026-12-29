"use client";

import { motion } from "framer-motion";
import PageWrapper from "../../components/PageWrapper";
import { useRef, useState } from "react";
import { FaLinkedin, FaInstagram, FaGithub } from "react-icons/fa";
import {
  MapPinned,
  PhoneCall,
  Mail,
  ShieldCheck,
  Clock3,
  BriefcaseBusiness,
  Headset,
  Loader2,
} from "lucide-react";
import toast from "react-hot-toast";

const initialFormData = {
  name: "",
  email: "",
  phone: "",
  service: "",
  message: "",
};

const inputClass =
  "w-full rounded-2xl border border-gray-200 dark:border-white/10 bg-white dark:bg-white/5 px-5 py-4 text-gray-900 dark:text-white placeholder:text-gray-500 dark:placeholder:text-gray-400 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 focus:outline-none transition-colors duration-300";

const labelClass =
  "block mb-2 text-sm font-semibold text-gray-700 dark:text-gray-300";

export default function ContactClient() {
  const [formData, setFormData] = useState(initialFormData);
  const [loading, setLoading] = useState(false);

  const honeypotRef = useRef<HTMLInputElement>(null);

  const updateField = (
    field: keyof typeof initialFormData,
    value: string
  ) => {
    setFormData((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (loading) return;

    const name = formData.name.trim();
    const email = formData.email.trim();
    const phone = formData.phone.trim();
    const message = formData.message.trim();

    if (name.length < 2 || name.length > 80) {
      toast.error("Please enter a valid name.");
      return;
    }

    if (!/^[\p{L}\p{M}\s.'’-]+$/u.test(name)) {
      toast.error("Please enter a valid name.");
      return;
    }

    if (!/^[6-9]\d{9}$/.test(phone)) {
      toast.error("Please enter a valid 10-digit Indian mobile number.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      toast.error("Please enter a valid email address.");
      return;
    }

    if (!formData.service) {
      toast.error("Please select a service.");
      return;
    }

    if (message.length < 10 || message.length > 2000) {
      toast.error("Message must contain 10 to 2000 characters.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(
        "https://script.google.com/macros/s/AKfycbxDfLSd-u7SM2yEv9LXRZ0ANXdcNQo-Crzty9xdEE9a5nBiaVtX4T0M9lIYv-0EEw9j/exec",
        {
          method: "POST",
          body: new URLSearchParams({
            name,
            email,
            phone,
            service: formData.service,
            message,
            website: honeypotRef.current?.value || "",
          }),
        }
      );

      if (!response.ok) {
        throw new Error(`Request failed: ${response.status}`);
      }

      const result = await response.json();

      if (result.success !== true) {
        throw new Error(
          result.message || "Unable to submit your inquiry."
        );
      }

      toast.success("Your inquiry has been submitted successfully!");

      setFormData(initialFormData);

      if (honeypotRef.current) {
        honeypotRef.current.value = "";
      }
    } catch (error) {
      console.error("Contact form submission error:", error);

      toast.error(
        "Unable to submit your inquiry. Please try again or contact us directly."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <PageWrapper>
      <section className="relative min-h-screen overflow-hidden px-4 sm:px-5 md:px-10 lg:px-16 py-20 md:py-24 text-gray-900 dark:text-white transition-colors duration-500">

        {/* Background Glow */}
        <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-blue-500/5 dark:bg-blue-500/10 blur-[140px] rounded-full pointer-events-none" />

        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-cyan-500/10 blur-[140px] rounded-full pointer-events-none" />

        <div className="relative max-w-7xl mx-auto">

          {/* Heading */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-center mb-16 md:mb-20"
          >
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold bg-gradient-to-r from-blue-700 via-cyan-600 to-blue-500 dark:from-white dark:via-blue-200 dark:to-cyan-400 bg-clip-text text-transparent leading-tight">
              Let&apos;s Build Something Amazing Together
            </h1>

            <p className="mt-6 md:mt-8 text-gray-600 dark:text-gray-300 max-w-4xl mx-auto text-base md:text-xl leading-relaxed md:leading-10">
              Whether you&apos;re planning a website, mobile
              application, enterprise software, AI solution,
              cloud infrastructure, or cybersecurity services,
              our team is ready to discuss your requirements.
            </p>

            <div className="mt-8 inline-flex items-center gap-2 px-4 py-2 rounded-full border border-cyan-500/20 bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 text-sm font-medium">
              Trusted by Startups • Businesses • Educational Institutions
            </div>

            {/* Quick Contact Actions */}
            <div className="mt-8 flex flex-col sm:flex-row justify-center gap-3">

              <a
                href="https://wa.me/919607522007"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-xl bg-green-600 hover:bg-green-700 px-6 py-3.5 text-white font-semibold transition duration-300 hover:scale-[1.02]"
              >
                WhatsApp Us
              </a>

              <a
                href="tel:+919607522007"
                className="flex items-center justify-center gap-2 rounded-xl border border-gray-300 dark:border-white/20 px-6 py-3.5 font-semibold text-gray-900 dark:text-white hover:border-cyan-500 transition duration-300"
              >
                <PhoneCall size={18} />
                Call Now
              </a>

            </div>
          </motion.div>

          {/* Contact Grid */}
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-10 items-start">

            {/* FORM */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="relative overflow-hidden rounded-3xl border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-white/5 backdrop-blur-xl p-5 sm:p-6 md:p-10"
            >
              <div className="absolute inset-0 opacity-0 hover:opacity-100 transition duration-500 bg-gradient-to-br from-blue-500/10 to-cyan-500/10 pointer-events-none" />

              <div className="relative">

                <h2 className="text-2xl md:text-3xl font-bold text-cyan-600 dark:text-cyan-400 mb-4">
                  Request a Free Consultation
                </h2>

                <p className="text-gray-600 dark:text-gray-400 mb-8">
                  Share your requirements and our team will
                  get back to you within 24 business hours.
                </p>

                <form
                  onSubmit={handleSubmit}
                  className="space-y-5"
                >

                  {/* Honeypot */}
                  <div
                    aria-hidden="true"
                    className="absolute -left-[9999px] h-0 w-0 overflow-hidden"
                  >
                    <label htmlFor="website">Website</label>

                    <input
                      ref={honeypotRef}
                      type="text"
                      id="website"
                      name="website"
                      tabIndex={-1}
                      autoComplete="off"
                    />
                  </div>

                  {/* Full Name */}
                  <div>
                    <label htmlFor="contact-name" className={labelClass}>
                      Full Name <span className="text-red-500">*</span>
                    </label>

                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      placeholder="Enter your full name"
                      autoComplete="name"
                      minLength={2}
                      maxLength={80}
                      required
                      value={formData.name}
                      onChange={(e) =>
                        updateField("name", e.target.value)
                      }
                      className={inputClass}
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label htmlFor="contact-email" className={labelClass}>
                      Email Address <span className="text-red-500">*</span>
                    </label>

                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      placeholder="Enter your email address"
                      autoComplete="email"
                      maxLength={254}
                      required
                      value={formData.email}
                      onChange={(e) =>
                        updateField("email", e.target.value)
                      }
                      className={inputClass}
                    />
                  </div>

                  {/* Phone */}
                  <div>
                    <label htmlFor="contact-phone" className={labelClass}>
                      Mobile Number <span className="text-red-500">*</span>
                    </label>

                    <div className="flex gap-2">
                      <div className="flex items-center justify-center px-4 rounded-2xl border border-gray-200 dark:border-white/10 bg-gray-100 dark:bg-white/5 text-gray-700 dark:text-gray-300 font-medium">
                        +91
                      </div>

                      <input
                        id="contact-phone"
                        name="phone"
                        type="tel"
                        inputMode="numeric"
                        placeholder="10-digit mobile number"
                        autoComplete="tel-national"
                        maxLength={10}
                        required
                        value={formData.phone}
                        onChange={(e) => {
                          const value = e.target.value
                            .replace(/\D/g, "")
                            .slice(0, 10);

                          updateField("phone", value);
                        }}
                        className={inputClass}
                      />
                    </div>
                  </div>

                  {/* Service */}
                  <div>
                    <label htmlFor="contact-service" className={labelClass}>
                      Service Required <span className="text-red-500">*</span>
                    </label>

                    <select
                      id="contact-service"
                      name="service"
                      required
                      value={formData.service}
                      onChange={(e) =>
                        updateField("service", e.target.value)
                      }
                      className={inputClass}
                    >
                      <option value="" disabled>
                        Select a Service
                      </option>

                      <option value="Website Development">
                        Website Development
                      </option>

                      <option value="Software Development">
                        Software Development
                      </option>

                      <option value="Custom Software Development">
                        Custom Software Development
                      </option>

                      <option value="Mobile App Development">
                        Mobile App Development
                      </option>

                      <option value="Enterprise Solutions">
                        Enterprise Solutions
                      </option>

                      <option value="Cloud Solutions">
                        Cloud & IT Infrastructure
                      </option>

                      <option value="Cybersecurity">
                        Cybersecurity
                      </option>

                      <option value="AI Solutions">
                        AI & Automation Solutions
                      </option>

                      <option value="Hardware and Networking">
                        Hardware & Networking
                      </option>

                      <option value="IT Support and AMC">
                        IT Support & AMC
                      </option>

                      <option value="Software Testing">
                        Software Testing & QA
                      </option>

                      <option value="IT Consulting">
                        IT Consulting
                      </option>

                      <option value="Internship">
                        Internship
                      </option>

                      <option value="Final Year Project">
                        Final Year Project
                      </option>

                      <option value="Other">
                        Other
                      </option>
                    </select>
                  </div>

                  {/* Message */}
                  <div>
                    <label htmlFor="contact-message" className={labelClass}>
                      Project Requirements{" "}
                      <span className="text-red-500">*</span>
                    </label>

                    <textarea
                      id="contact-message"
                      name="message"
                      rows={6}
                      minLength={10}
                      maxLength={2000}
                      placeholder="Tell us about your project or requirements..."
                      required
                      value={formData.message}
                      onChange={(e) =>
                        updateField("message", e.target.value)
                      }
                      className={`${inputClass} resize-y`}
                    />

                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-2 text-right">
                      {formData.message.length}/2000 characters
                    </p>
                  </div>

                  {/* Privacy Note */}
                  <p className="text-xs leading-6 text-gray-500 dark:text-gray-400">
                    By submitting this form, you agree that ITE
                    Tech Solutions may use the information provided
                    to respond to your inquiry. Please read our{" "}
                    <a
                      href="/privacy-policy"
                      className="text-cyan-600 dark:text-cyan-400 underline underline-offset-2 hover:text-blue-500"
                    >
                      Privacy Policy
                    </a>.
                  </p>

                  {/* Submit */}
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-500 py-4 text-base md:text-lg font-semibold text-white hover:scale-[1.02] transition duration-300 hover:shadow-[0_0_30px_rgba(6,182,212,0.4)] disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:scale-100"
                  >
                    {loading ? (
                      <span className="flex items-center justify-center gap-2">
                        <Loader2 className="animate-spin" size={18} />
                        Sending...
                      </span>
                    ) : (
                      "Request Consultation"
                    )}
                  </button>

                  <p className="text-xs text-center text-gray-500 dark:text-gray-400">
                    Fields marked with * are required.
                  </p>

                </form>
              </div>
            </motion.div>

            {/* CONTACT INFORMATION */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="space-y-8"
            >

              {/* Info Card */}
              <div className="rounded-3xl border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-white/5 backdrop-blur-xl p-5 sm:p-6 md:p-10">

                <h3 className="text-2xl md:text-3xl font-bold text-cyan-600 dark:text-cyan-400 mb-8">
                  Contact Information
                </h3>

                <div className="space-y-5">

                  {/* Email */}
                  <div className="rounded-2xl border border-gray-200 dark:border-white/10 bg-white dark:bg-white/5 p-5 hover:border-cyan-400/30 transition">
                    <p className="text-cyan-500 dark:text-cyan-400 text-sm font-semibold uppercase tracking-wider">
                      Email
                    </p>

                    <a
                      href="mailto:itetechsolutions17@gmail.com"
                      className="mt-2 block text-gray-900 dark:text-white hover:text-cyan-500 dark:hover:text-cyan-400 transition break-all"
                    >
                      itetechsolutions17@gmail.com
                    </a>
                  </div>

                  {/* Phone */}
                  <div className="rounded-2xl border border-gray-200 dark:border-white/10 bg-white dark:bg-white/5 p-5 hover:border-cyan-400/30 transition">
                    <p className="text-cyan-500 dark:text-cyan-400 text-sm font-semibold uppercase tracking-wider">
                      Phone
                    </p>

                    <a
                      href="tel:+919607522007"
                      className="mt-2 block text-gray-900 dark:text-white hover:text-cyan-500 dark:hover:text-cyan-400 transition"
                    >
                      +91 96075 22007
                    </a>
                  </div>

                  {/* Office */}
                  <div className="rounded-2xl border border-gray-200 dark:border-white/10 bg-white dark:bg-white/5 p-5 hover:border-cyan-400/30 transition">
                    <p className="text-cyan-500 dark:text-cyan-400 text-sm font-semibold uppercase tracking-wider">
                      Office Address
                    </p>

                    <p className="mt-2 text-gray-600 dark:text-gray-300 leading-7">
                      ITE Tech Solutions
                      <br />
                      Harikrishna Complex, First Floor
                      <br />
                      Main Road, Samarth Nagar,
                      <br />
                      New Sangavi,
                      <br />
                      Pimpri-Chinchwad,
                      <br />
                      Maharashtra – 411027
                    </p>
                  </div>

                </div>
              </div>

              {/* MAP */}
              <div className="overflow-hidden rounded-3xl border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-white/5 p-4">

                <iframe
                  title="ITE Tech Solutions Office Location"
                  src="https://www.google.com/maps?q=ITE%20Tech%20Solutions,%20Harikrishna%20Complex,%20Main%20Road,%20Samarth%20Nagar,%20New%20Sangavi,%20Pimpri-Chinchwad,%20Maharashtra%20411027&output=embed"
                  width="100%"
                  height="300"
                  className="rounded-2xl border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-4">

                  <a
                    href="https://maps.google.com/?q=ITE+Tech+Solutions+Harikrishna+Complex+New+Sangavi+Pune"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 py-3 text-white font-semibold hover:scale-105 transition duration-300 shadow-md text-sm"
                  >
                    <MapPinned size={18} />
                    Directions
                  </a>

                  <a
                    href="tel:+919607522007"
                    className="flex items-center justify-center gap-2 rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-white/5 py-3 text-gray-900 dark:text-white font-semibold hover:border-cyan-400/30 hover:scale-105 transition-all duration-300 text-sm"
                  >
                    <PhoneCall size={18} />
                    Call Now
                  </a>

                  <a
                    href="mailto:itetechsolutions17@gmail.com"
                    className="flex items-center justify-center gap-2 rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-white/5 py-3 text-gray-900 dark:text-white font-semibold hover:border-cyan-400/30 hover:scale-105 transition-all duration-300 text-sm"
                  >
                    <Mail size={18} />
                    Email Us
                  </a>

                </div>
              </div>

              {/* Why Contact Us */}
              <div className="rounded-3xl border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-white/5 backdrop-blur-xl p-6 md:p-8">

                <h3 className="text-2xl font-bold text-cyan-600 dark:text-cyan-400 mb-6 text-center">
                  Why Contact ITE Tech Solutions?
                </h3>

                <div className="grid sm:grid-cols-2 gap-4">

                  <div className="flex items-start gap-4 rounded-2xl border border-gray-200 dark:border-white/10 bg-white dark:bg-white/5 p-4 hover:border-cyan-400/30 transition">
                    <ShieldCheck size={24} className="text-cyan-500 shrink-0 mt-1" />

                    <div>
                      <h4 className="font-semibold text-gray-900 dark:text-white text-sm">
                        Free Consultation
                      </h4>

                      <p className="text-gray-600 dark:text-gray-400 text-xs mt-1 leading-5">
                        Discuss your project requirements before getting started.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 rounded-2xl border border-gray-200 dark:border-white/10 bg-white dark:bg-white/5 p-4 hover:border-cyan-400/30 transition">
                    <Clock3 size={24} className="text-cyan-500 shrink-0 mt-1" />

                    <div>
                      <h4 className="font-semibold text-gray-900 dark:text-white text-sm">
                        Quick Response
                      </h4>

                      <p className="text-gray-600 dark:text-gray-400 text-xs mt-1 leading-5">
                        We aim to respond within 24 business hours.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 rounded-2xl border border-gray-200 dark:border-white/10 bg-white dark:bg-white/5 p-4 hover:border-cyan-400/30 transition">
                    <BriefcaseBusiness size={24} className="text-cyan-500 shrink-0 mt-1" />

                    <div>
                      <h4 className="font-semibold text-gray-900 dark:text-white text-sm">
                        Business-Focused
                      </h4>

                      <p className="text-gray-600 dark:text-gray-400 text-xs mt-1 leading-5">
                        Solutions designed around your business requirements.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 rounded-2xl border border-gray-200 dark:border-white/10 bg-white dark:bg-white/5 p-4 hover:border-cyan-400/30 transition">
                    <Headset size={24} className="text-cyan-500 shrink-0 mt-1" />

                    <div>
                      <h4 className="font-semibold text-gray-900 dark:text-white text-sm">
                        Dedicated Support
                      </h4>

                      <p className="text-gray-600 dark:text-gray-400 text-xs mt-1 leading-5">
                        Support from planning through deployment.
                      </p>
                    </div>
                  </div>

                </div>
              </div>

              {/* Social Links */}
              <div className="flex gap-6 justify-center">

                <a
                  href="https://www.linkedin.com/company/ite-tech-solutions/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="text-gray-600 dark:text-gray-300 hover:text-[#0A66C2] transition duration-300 hover:scale-110"
                >
                  <FaLinkedin size={28} />
                </a>

                <a
                  href="https://www.instagram.com/itetech_official/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="text-gray-600 dark:text-gray-300 hover:text-pink-500 transition duration-300 hover:scale-110"
                >
                  <FaInstagram size={28} />
                </a>

                <a
                  href="https://www.github.com/itetechsolutions17"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition duration-300 hover:scale-110"
                >
                  <FaGithub size={28} />
                </a>

              </div>

            </motion.div>
          </div>
        </div>
      </section>
    </PageWrapper>
  );
}