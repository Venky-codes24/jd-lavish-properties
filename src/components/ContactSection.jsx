import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Mail, MapPin, Phone } from 'lucide-react';
import { PROPERTIES, SERVICES } from '../data/siteData';
import { LUXURY_EASE, Reveal, SectionEyebrow } from './Reveal';

const INTEREST_OPTIONS = [
  'General Luxury Property Enquiry',
  ...PROPERTIES.map((p) => p.name),
  ...SERVICES.map((s) => s.title),
];

export default function ContactSection({
  selectedInterest,
  scrollToForm = false,
  requestKey = 0,
}) {
  const sectionRef = useRef(null);
  const nameInputRef = useRef(null);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    interest: selectedInterest || INTEREST_OPTIONS[0],
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (selectedInterest) {
      setFormData((prev) => ({
        ...prev,
        interest: selectedInterest,
      }));
      setSubmitted(false);
    }
  }, [selectedInterest, requestKey]);

  useEffect(() => {
    if (!scrollToForm) return undefined;
    const timer = setTimeout(() => {
      sectionRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
      nameInputRef.current?.focus({ preventScroll: true });
    }, 120);
    return () => clearTimeout(timer);
  }, [scrollToForm, requestKey]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const mailtoHref = `mailto:enquiries@jdlavishproperties.com?subject=${encodeURIComponent(
    `Enquiry: ${formData.interest}`
  )}&body=${encodeURIComponent(
    `Name: ${formData.fullName}\nEmail: ${formData.email}\nPhone: ${formData.phone}\nInterest: ${formData.interest}\n\nMessage:\n${formData.message}`
  )}`;

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="scroll-mt-24 py-12 md:py-20"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Left column: Private Office details */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-8">
            <div className="rounded-[32px] bg-[#FAF7F3]/95 backdrop-blur-sm border border-[#C8A070]/45 shadow-[0_18px_40px_-22px_rgba(33,26,20,0.2)] p-8 sm:p-10">
              <Reveal>
                <span className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#C8A070]">
                  Private Consultation
                </span>
                <h2 className="mt-3 font-serif text-4xl sm:text-5xl font-normal leading-[1.1] text-[#211A14]">
                  Let&rsquo;s Find Your Perfect Property
                </h2>
              </Reveal>

              <Reveal delay={0.1}>
                <p className="mt-5 text-base leading-relaxed text-[#211A14]/75 font-light">
                  Whether you are searching for a private architectural
                  residence, exploring investment opportunities, or preparing to
                  represent a remarkable property, our advisory team welcomes
                  your enquiry.
                </p>
              </Reveal>

              <Reveal delay={0.2}>
                <div className="mt-10 space-y-6 border-t border-[#E8DCCF] pt-8">
                  <div className="flex items-start gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#F3EBE4] border border-[#C8A070]/50 text-[#C8A070]">
                      <Phone className="h-4 w-4 stroke-[1.5]" />
                    </span>
                    <div>
                      <span className="block text-[10px] font-semibold uppercase tracking-[0.22em] text-[#211A14]/60">
                        Telephone
                      </span>
                      <p className="mt-1 text-base text-[#211A14]">
                        +1 (000) 000-0000{' '}
                        <span className="text-xs text-[#211A14]/55">
                          (Phone Placeholder)
                        </span>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#F3EBE4] border border-[#C8A070]/50 text-[#C8A070]">
                      <Mail className="h-4 w-4 stroke-[1.5]" />
                    </span>
                    <div>
                      <span className="block text-[10px] font-semibold uppercase tracking-[0.22em] text-[#211A14]/60">
                        Email Address
                      </span>
                      <p className="mt-1 text-base text-[#211A14]">
                        enquiries@jdlavishproperties.com{' '}
                        <span className="text-xs text-[#211A14]/55">
                          (Email Placeholder)
                        </span>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#F3EBE4] border border-[#C8A070]/50 text-[#C8A070]">
                      <MapPin className="h-4 w-4 stroke-[1.5]" />
                    </span>
                    <div>
                      <span className="block text-[10px] font-semibold uppercase tracking-[0.22em] text-[#211A14]/60">
                        Private Office
                      </span>
                      <p className="mt-1 text-base text-[#211A14]">
                        Suite / Street Address Placeholder, City, Country
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>

            <Reveal delay={0.25}>
              <div className="rounded-3xl bg-[#211A14]/95 backdrop-blur-sm p-8 text-[#FAF7F3] border border-[#C8A070]/25">
                <span className="text-[10px] uppercase tracking-[0.24em] text-[#C8A070]">
                  Private Appointments
                </span>
                <p className="mt-2.5 font-serif text-xl text-[#FAF7F3]">
                  Discreet viewings &amp; bespoke advisory by scheduled
                  appointment.
                </p>
              </div>
            </Reveal>
          </div>

          {/* Right column: Enquiry Form */}
          <div className="lg:col-span-7">
            <Reveal delay={0.12}>
              <div className="rounded-[32px] bg-[#FAF7F3]/95 backdrop-blur-sm border border-[#C8A070]/45 shadow-[0_18px_40px_-22px_rgba(33,26,20,0.2)] p-8 sm:p-12">
                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, ease: LUXURY_EASE }}
                    className="py-14 text-center"
                  >
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FAF7F3] border border-[#C8A070] text-[#C8A070]">
                      <CheckCircle2 className="h-7 w-7 stroke-[1.5]" />
                    </div>
                    <h3 className="mt-6 font-serif text-3xl text-[#211A14]">
                      Thank You for Your Enquiry
                    </h3>
                    <p className="mt-3 max-w-md mx-auto text-sm leading-relaxed text-[#211A14]/75 font-light">
                      We have recorded your interest in{' '}
                      <span className="font-medium text-[#211A14]">
                        {formData.interest}
                      </span>
                      . You can also open this enquiry in your email client
                      below.
                    </p>
                    <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                      <a
                        href={mailtoHref}
                        className="rounded-full bg-[#C8A070] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#211A14] hover:bg-[#211A14] hover:text-[#FAF7F3] transition-colors"
                      >
                        Open in Email App
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          setSubmitted(false);
                          setFormData({
                            fullName: '',
                            email: '',
                            phone: '',
                            interest: INTEREST_OPTIONS[0],
                            message: '',
                          });
                        }}
                        className="rounded-full border border-[#211A14] px-6 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-[#211A14] hover:bg-[#211A14] hover:text-[#FAF7F3] transition-colors"
                      >
                        Send Another Enquiry
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label
                          htmlFor="fullName"
                          className="block text-[11px] font-medium uppercase tracking-[0.2em] text-[#211A14]/80 mb-2"
                        >
                          Full Name
                        </label>
                        <input
                          ref={nameInputRef}
                          id="fullName"
                          name="fullName"
                          type="text"
                          required
                          value={formData.fullName}
                          onChange={handleChange}
                          placeholder="Your full name"
                          className="w-full rounded-2xl border border-[#DFD0C0] bg-[#F3EBE4]/60 px-4 py-3.5 text-sm text-[#211A14] placeholder:text-[#211A14]/40 focus:border-[#C8A070] focus:bg-[#FAF7F3] focus:outline-none transition-colors"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="email"
                          className="block text-[11px] font-medium uppercase tracking-[0.2em] text-[#211A14]/80 mb-2"
                        >
                          Email Address
                        </label>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          required
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="name@example.com"
                          className="w-full rounded-2xl border border-[#DFD0C0] bg-[#F3EBE4]/60 px-4 py-3.5 text-sm text-[#211A14] placeholder:text-[#211A14]/40 focus:border-[#C8A070] focus:bg-[#FAF7F3] focus:outline-none transition-colors"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label
                          htmlFor="phone"
                          className="block text-[11px] font-medium uppercase tracking-[0.2em] text-[#211A14]/80 mb-2"
                        >
                          Phone Number
                        </label>
                        <input
                          id="phone"
                          name="phone"
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="+1 (000) 000-0000"
                          className="w-full rounded-2xl border border-[#DFD0C0] bg-[#F3EBE4]/60 px-4 py-3.5 text-sm text-[#211A14] placeholder:text-[#211A14]/40 focus:border-[#C8A070] focus:bg-[#FAF7F3] focus:outline-none transition-colors"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="interest"
                          className="block text-[11px] font-medium uppercase tracking-[0.2em] text-[#211A14]/80 mb-2"
                        >
                          Property Interest
                        </label>
                        <select
                          id="interest"
                          name="interest"
                          value={formData.interest}
                          onChange={handleChange}
                          className="w-full rounded-2xl border border-[#DFD0C0] bg-[#F3EBE4]/60 px-4 py-3.5 text-sm text-[#211A14] focus:border-[#C8A070] focus:bg-[#FAF7F3] focus:outline-none transition-colors"
                        >
                          {INTEREST_OPTIONS.map((option) => (
                            <option key={option} value={option}>
                              {option}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="message"
                        className="block text-[11px] font-medium uppercase tracking-[0.2em] text-[#211A14]/80 mb-2"
                      >
                        Message
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={5}
                        required
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Tell us about your preferred locations, architectural style, or consultation goals..."
                        className="w-full rounded-2xl border border-[#DFD0C0] bg-[#F3EBE4]/60 px-4 py-3.5 text-sm text-[#211A14] placeholder:text-[#211A14]/40 focus:border-[#C8A070] focus:bg-[#FAF7F3] focus:outline-none transition-colors resize-y"
                      />
                    </div>

                    <div className="pt-2">
                      <motion.button
                        type="submit"
                        whileHover={{ y: -1 }}
                        whileTap={{ scale: 0.99 }}
                        className="group w-full sm:w-auto inline-flex items-center justify-center gap-3 rounded-full bg-[#C8A070] px-10 py-4 text-xs font-semibold uppercase tracking-[0.22em] text-[#211A14] hover:bg-[#211A14] hover:text-[#FAF7F3] transition-colors duration-300"
                      >
                        <span>Enquire Now</span>
                        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                      </motion.button>
                    </div>
                  </form>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
