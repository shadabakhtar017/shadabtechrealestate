import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowUpRight,
  CheckCircle2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { SITE_CONFIG, getWhatsAppUrl } from '../config/siteConfig';
import { SERVICES } from '../data/services';
import SectionHeader from './ui/SectionHeader';

const CONSULTATION_MODES = [
  { id: 'management', label: 'Property Management' },
  { id: 'sales', label: 'Buy / Sell Property' },
  { id: 'inspection', label: 'Book Inspection' },
];

const PROPERTY_TYPES = [
  'Single-Family Residence',
  'Luxury Apartment / Condo',
  'Multi-Unit Rental Portfolio',
  'Vacation / Short-Stay Home',
  'Investment / Commercial-Residential',
];

const INITIAL_FORM = {
  consultationType: 'Property Management',
  propertyType: 'Single-Family Residence',
  units: '1',
  name: '',
  email: '',
  phone: '',
  service: 'Residential Property Management',
  location: '',
  message: '',
};

export default function ContactSection({ preselectedService }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submittedData, setSubmittedData] = useState(null);

  useEffect(() => {
    if (preselectedService) {
      const nextMode =
        preselectedService === 'Property Sales'
          ? 'Buy / Sell Property'
          : preselectedService === 'Property Inspections'
          ? 'Book Inspection'
          : 'Property Management';

      setForm((prev) => ({
        ...prev,
        consultationType: nextMode,
        service: preselectedService,
      }));
      setSubmittedData(null);
    }
  }, [preselectedService]);

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please provide a valid email address.';
    }
    if (!form.phone.trim() || form.phone.replace(/\D/g, '').length < 7) {
      nextErrors.phone = 'Please enter a valid phone or WhatsApp number.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Please share brief details about your property or request.';
    }
    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const updated = { ...prev };
        delete updated[name];
        return updated;
      });
    }
  };

  const handleModeSelect = (label) => {
    const defaultService =
      label === 'Buy / Sell Property'
        ? 'Property Sales'
        : label === 'Book Inspection'
        ? 'Property Inspections'
        : 'Residential Property Management';

    setForm((prev) => ({
      ...prev,
      consultationType: label,
      service: defaultService,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setSubmittedData({ ...form });
  };

  const whatsappSummaryUrl = submittedData
    ? getWhatsAppUrl(
        `Hello SHADABTECH REAL ESTATE, my name is ${submittedData.name}. Inquiry: ${submittedData.consultationType} (${submittedData.service}) for ${submittedData.propertyType} (${submittedData.units} unit/s)${
          submittedData.location ? ` in ${submittedData.location}` : ''
        }. Details: ${submittedData.message}`
      )
    : getWhatsAppUrl();

  return (
    <section
      id="enquiry"
      className="bg-[#121210] py-16 text-[#F6F4EF] sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Direct Call / WhatsApp Column */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <SectionHeader
                eyebrow="07 / Direct Consultation"
                titlePrefix="Ready to elevate your"
                titleAccent="property"
                titleSuffix="?"
                subtitle="Request a tailored management, inspection, or sales quote—or reach our team immediately via phone or WhatsApp."
                dark
              />

              {/* Immediate Direct CTA Buttons */}
              <div className="mt-8 flex flex-wrap gap-3 sm:mt-9">
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#F6F4EF] px-6 py-3.5 text-sm font-semibold text-[#121210] transition-colors duration-200 hover:bg-[#EDEAE2]"
                >
                  <MessageCircle className="h-4 w-4 text-[#4A5849]" />
                  <span>Chat on WhatsApp</span>
                </a>

                <a
                  href={SITE_CONFIG.phoneHref}
                  className="inline-flex items-center gap-2.5 rounded-full border border-[#F6F4EF]/22 px-6 py-3.5 text-sm font-medium text-[#F6F4EF] transition-colors duration-200 hover:border-[#F6F4EF]/60"
                >
                  <Phone className="h-4 w-4 text-[#9A7B4F]" />
                  <span>Call {SITE_CONFIG.phoneDisplay}</span>
                </a>
              </div>
            </div>

            <div className="mt-10 space-y-4 border-t border-[#F6F4EF]/14 pt-8 text-sm text-[#F6F4EF]/70 lg:mt-12">
              <div className="flex items-center gap-3">
                <MapPin className="h-4 w-4 shrink-0 text-[#9A7B4F]" />
                <span>{SITE_CONFIG.locationLabel}</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-[#9A7B4F]" />
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="transition-colors hover:text-[#F6F4EF]"
                >
                  {SITE_CONFIG.email}
                </a>
              </div>
              <p className="font-mono text-xs tracking-[0.12em] text-[#F6F4EF]/50 uppercase">
                {SITE_CONFIG.hours}
              </p>
            </div>
          </div>

          {/* Right Quote / Enquiry Form Card */}
          <div className="lg:col-span-7">
            <div className="rounded-[24px] border border-[#F6F4EF]/12 bg-[#1C1B18] p-5 sm:p-8 lg:p-10">
              {submittedData ? (
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="py-6"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#4A5849]/30 text-[#F6F4EF]">
                    <CheckCircle2 className="h-6 w-6 text-[#9A7B4F]" />
                  </div>
                  <h3 className="mt-6 font-display text-3xl tracking-tight text-[#F6F4EF]">
                    Enquiry prepared, {submittedData.name}.
                  </h3>
                  <p className="mt-3 max-w-lg text-sm leading-relaxed text-[#F6F4EF]/72">
                    Your <span className="font-medium text-[#F6F4EF]">{submittedData.consultationType}</span>{' '}
                    request for{' '}
                    <span className="font-medium text-[#F6F4EF]">
                      {submittedData.service}
                    </span>{' '}
                    ({submittedData.propertyType}, {submittedData.units} unit/s) has been recorded. For instant concierge response, forward this summary on WhatsApp or call us directly.
                  </p>

                  <div className="mt-8 flex flex-wrap gap-3">
                    <a
                      href={whatsappSummaryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-[#F6F4EF] px-6 py-3.5 text-xs font-semibold text-[#121210] transition-colors hover:bg-[#EDEAE2]"
                    >
                      <MessageCircle className="h-4 w-4 text-[#4A5849]" />
                      <span>Send Details via WhatsApp</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmittedData(null);
                        setForm(INITIAL_FORM);
                      }}
                      className="cursor-pointer rounded-full border border-[#F6F4EF]/20 px-5 py-3.5 text-xs font-medium text-[#F6F4EF] transition-colors hover:border-[#F6F4EF]/50"
                    >
                      Submit Another Enquiry
                    </button>
                  </div>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#F6F4EF]/10 pb-5">
                    <h3 className="font-display text-2xl tracking-tight text-[#F6F4EF] sm:text-3xl">
                      Request a tailored quote
                    </h3>
                    <span className="font-mono text-[10px] tracking-[0.16em] text-[#9A7B4F] uppercase">
                      Response within 1 business day
                    </span>
                  </div>

                  {/* Consultation Type Selector Pills */}
                  <div>
                    <span className="block font-mono text-[11px] tracking-[0.12em] text-[#F6F4EF]/70 uppercase">
                      Enquiry Type
                    </span>
                    <div
                      role="group"
                      aria-label="Consultation type"
                      className="mt-2.5 flex flex-wrap gap-2"
                    >
                      {CONSULTATION_MODES.map((mode) => {
                        const active = form.consultationType === mode.label;
                        return (
                          <button
                            key={mode.id}
                            type="button"
                            onClick={() => handleModeSelect(mode.label)}
                            aria-pressed={active}
                            className={`cursor-pointer rounded-full px-4 py-2 text-xs font-medium transition-colors ${
                              active
                                ? 'bg-[#F6F4EF] text-[#121210]'
                                : 'border border-[#F6F4EF]/16 bg-[#121210] text-[#F6F4EF]/75 hover:border-[#F6F4EF]/40'
                            }`}
                          >
                            {mode.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="enquiry-name"
                        className="block font-mono text-[11px] tracking-[0.12em] text-[#F6F4EF]/70 uppercase"
                      >
                        Full Name *
                      </label>
                      <input
                        id="enquiry-name"
                        name="name"
                        type="text"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="e.g. Aarav Kapoor"
                        aria-invalid={Boolean(errors.name)}
                        className="mt-2 w-full rounded-xl border border-[#F6F4EF]/15 bg-[#121210] px-4 py-3 text-sm text-[#F6F4EF] placeholder-[#F6F4EF]/30 transition-colors focus:border-[#9A7B4F] focus:outline-none"
                      />
                      {errors.name && (
                        <p className="mt-1.5 text-xs text-amber-300" role="alert">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="enquiry-phone"
                        className="block font-mono text-[11px] tracking-[0.12em] text-[#F6F4EF]/70 uppercase"
                      >
                        Phone / WhatsApp *
                      </label>
                      <input
                        id="enquiry-phone"
                        name="phone"
                        type="tel"
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="+1 (555) 000-0000"
                        aria-invalid={Boolean(errors.phone)}
                        className="mt-2 w-full rounded-xl border border-[#F6F4EF]/15 bg-[#121210] px-4 py-3 text-sm text-[#F6F4EF] placeholder-[#F6F4EF]/30 transition-colors focus:border-[#9A7B4F] focus:outline-none"
                      />
                      {errors.phone && (
                        <p className="mt-1.5 text-xs text-amber-300" role="alert">
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="enquiry-email"
                        className="block font-mono text-[11px] tracking-[0.12em] text-[#F6F4EF]/70 uppercase"
                      >
                        Email Address *
                      </label>
                      <input
                        id="enquiry-email"
                        name="email"
                        type="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="you@domain.com"
                        aria-invalid={Boolean(errors.email)}
                        className="mt-2 w-full rounded-xl border border-[#F6F4EF]/15 bg-[#121210] px-4 py-3 text-sm text-[#F6F4EF] placeholder-[#F6F4EF]/30 transition-colors focus:border-[#9A7B4F] focus:outline-none"
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs text-amber-300" role="alert">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="enquiry-service"
                        className="block font-mono text-[11px] tracking-[0.12em] text-[#F6F4EF]/70 uppercase"
                      >
                        Service Interest
                      </label>
                      <select
                        id="enquiry-service"
                        name="service"
                        value={form.service}
                        onChange={handleChange}
                        className="mt-2 w-full rounded-xl border border-[#F6F4EF]/15 bg-[#121210] px-4 py-3 text-sm text-[#F6F4EF] transition-colors focus:border-[#9A7B4F] focus:outline-none"
                      >
                        {SERVICES.map((svc) => (
                          <option key={svc.id} value={svc.title}>
                            {svc.title}
                          </option>
                        ))}
                        <option value="Multi-Service Portfolio Package">
                          Multi-Service Portfolio Package
                        </option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="enquiry-property-type"
                        className="block font-mono text-[11px] tracking-[0.12em] text-[#F6F4EF]/70 uppercase"
                      >
                        Property Category
                      </label>
                      <select
                        id="enquiry-property-type"
                        name="propertyType"
                        value={form.propertyType}
                        onChange={handleChange}
                        className="mt-2 w-full rounded-xl border border-[#F6F4EF]/15 bg-[#121210] px-4 py-3 text-sm text-[#F6F4EF] transition-colors focus:border-[#9A7B4F] focus:outline-none"
                      >
                        {PROPERTY_TYPES.map((type) => (
                          <option key={type} value={type}>
                            {type}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="enquiry-units"
                        className="block font-mono text-[11px] tracking-[0.12em] text-[#F6F4EF]/70 uppercase"
                      >
                        Units / Properties
                      </label>
                      <select
                        id="enquiry-units"
                        name="units"
                        value={form.units}
                        onChange={handleChange}
                        className="mt-2 w-full rounded-xl border border-[#F6F4EF]/15 bg-[#121210] px-4 py-3 text-sm text-[#F6F4EF] transition-colors focus:border-[#9A7B4F] focus:outline-none"
                      >
                        <option value="1">1 Property</option>
                        <option value="2–5">2–5 Units</option>
                        <option value="6–15">6–15 Units</option>
                        <option value="16+">16+ Portfolio</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-location"
                      className="block font-mono text-[11px] tracking-[0.12em] text-[#F6F4EF]/70 uppercase"
                    >
                      Property Location / Neighborhood
                    </label>
                    <input
                      id="enquiry-location"
                      name="location"
                      type="text"
                      value={form.location}
                      onChange={handleChange}
                      placeholder="City, district, or estate name"
                      className="mt-2 w-full rounded-xl border border-[#F6F4EF]/15 bg-[#121210] px-4 py-3 text-sm text-[#F6F4EF] placeholder-[#F6F4EF]/30 transition-colors focus:border-[#9A7B4F] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-message"
                      className="block font-mono text-[11px] tracking-[0.12em] text-[#F6F4EF]/70 uppercase"
                    >
                      Property Details &amp; Goals *
                    </label>
                    <textarea
                      id="enquiry-message"
                      name="message"
                      rows={4}
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Tell us about your property, timeline, or whether you are seeking management, inspections, leasing, or sales representation..."
                      aria-invalid={Boolean(errors.message)}
                      className="mt-2 w-full rounded-xl border border-[#F6F4EF]/15 bg-[#121210] px-4 py-3 text-sm text-[#F6F4EF] placeholder-[#F6F4EF]/30 transition-colors focus:border-[#9A7B4F] focus:outline-none"
                    />
                    {errors.message && (
                      <p className="mt-1.5 text-xs text-amber-300" role="alert">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                    <button
                      type="submit"
                      className="group inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-[#9A7B4F] px-7 py-3.5 text-sm font-semibold text-[#121210] transition-colors duration-200 hover:bg-[#B29162]"
                    >
                      <span>Submit Quote Request</span>
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </button>

                    <span className="text-xs text-[#F6F4EF]/50">
                      Private &amp; confidential inquiry
                    </span>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
