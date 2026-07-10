import React, { useState } from 'react';
import { Phone, MapPin, Clock, Send, CheckCircle2, MessageCircle } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: 'AC Repair',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) {
      alert('Please fill in your Name and Phone Number');
      return;
    }

    setIsSubmitting(true);
    // Simulate submission (ready for EmailJS/Formspree integration)
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1200);
  };

  const handleWhatsAppClick = () => {
    const text = encodeURIComponent(
      "Hello Shree Air Conditioner Services, I would like to query about your repair/maintenance services."
    );
    window.open(`https://wa.me/919172877559?text=${text}`, '_blank');
  };

  return (
    <section className="py-20 bg-slate-300 border-t border-slate-400/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-600 bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
            Contact Support
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Connect with Our Pune AC Repair Headquarters
          </h2>
          <p className="text-base sm:text-lg text-slate-500">
            Have questions about pricing, booking slots, or commercial HVAC layouts? Visit our Shivajinagar office, dial our direct lines, or shoot us a quick message below.
          </p>
        </div>

        {/* Dual Panel Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Panel: Location, Numbers, Hours & Map */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm space-y-6">
              <h3 className="text-xl font-extrabold text-slate-900">Direct Contact Details</h3>
              
              <div className="space-y-4">
                {/* Physical Location Address */}
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 flex items-center justify-center w-10 h-10 bg-blue-50 text-blue-600 rounded-lg">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">Our Pune Address</h4>
                    <p className="text-xs sm:text-sm text-slate-500 leading-relaxed mt-1">
                      S No. 281 Gala, Shashikant Building,<br />
                      Near Congress House Road, Shivajinagar,<br />
                      Pune, Maharashtra - 411005
                    </p>
                  </div>
                </div>

                {/* Call Helplines */}
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 flex items-center justify-center w-10 h-10 bg-blue-50 text-blue-600 rounded-lg">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">Call Support Helpline</h4>
                    <p className="text-xs sm:text-sm text-slate-500 mt-1">
                      <a href="tel:+919172877559" className="font-bold text-slate-900 hover:text-blue-600 transition-colors">
                        +91 91728 77559
                      </a>
                    </p>
                    <p className="text-[10px] text-emerald-600 font-semibold mt-0.5">🟢 Calls Answered Instantly</p>
                  </div>
                </div>

                {/* Operating Hours */}
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 flex items-center justify-center w-10 h-10 bg-blue-50 text-blue-600 rounded-lg">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">Working Hours</h4>
                    <p className="text-xs sm:text-sm text-slate-500 mt-1">
                      Monday to Sunday: <strong>8:00 AM to 9:00 PM</strong>
                    </p>
                    <p className="text-[10px] text-blue-500 font-semibold mt-0.5">⚡ 24/7 Standby Support for Emergencies</p>
                  </div>
                </div>
              </div>

              {/* Chat on WhatsApp trigger button */}
              <button
                onClick={handleWhatsAppClick}
                className="w-full py-3 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl font-bold text-xs sm:text-sm flex items-center justify-center space-x-2 shadow cursor-pointer transition-colors"
              >
                <MessageCircle className="w-5 h-5 fill-current" />
                <span>Chat on WhatsApp Online</span>
              </button>
            </div>

            {/* Google Map Embed Iframe */}
            <div className="h-64 rounded-3xl overflow-hidden border border-slate-200/60 shadow-inner bg-slate-100">
              <iframe
                title="Google Maps Location - Shree Air Conditioner Services Shivajinagar Pune"
                src="https://maps.google.com/maps?q=Congress%20House%20Road,%20Shivajinagar,%20Pune&t=&z=15&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Right Panel: Interactive callback Request form */}
          <div className="lg:col-span-7 bg-white p-8 sm:p-10 rounded-3xl border border-slate-100 shadow-sm">
            {!isSuccess ? (
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-extrabold text-slate-900">Send an Online Inquiry</h3>
                  <p className="text-xs sm:text-sm text-slate-500 mt-1">
                    Fill in your requirements, and our senior billing manager will contact you with a customized, upfront price quote.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Full Name */}
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={e => setFormData({ ...formData, name: e.target.value })}
                        placeholder="E.g., Amit Patil"
                        className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:bg-white transition-all text-sm"
                      />
                    </div>

                    {/* Phone Number */}
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        required
                        pattern="[0-9]{10}"
                        maxLength={10}
                        value={formData.phone}
                        onChange={e => setFormData({ ...formData, phone: e.target.value.replace(/\D/g, '') })}
                        placeholder="10-digit mobile number"
                        className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:bg-white transition-all text-sm"
                      />
                    </div>
                  </div>

                  {/* Email address */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                      Email Address (Optional)
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={e => setFormData({ ...formData, email: e.target.value })}
                      placeholder="E.g., name@example.com"
                      className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:bg-white transition-all text-sm"
                    />
                  </div>

                  {/* Service selection dropdown */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                      Service Required
                    </label>
                    <select
                      value={formData.service}
                      onChange={e => setFormData({ ...formData, service: e.target.value })}
                      className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:bg-white transition-all text-sm appearance-none"
                    >
                      <option value="AC Repair">AC Repair & Cooling Issues</option>
                      <option value="AC Installation">AC Installation (Split/Window)</option>
                      <option value="AC Deep Jet Cleaning">AC Deep Jet Cleaning</option>
                      <option value="AC Gas Filling">AC Gas Filling & Leak Fixes</option>
                      <option value="Annual Contract (AMC)">Annual Maintenance Contract (AMC)</option>
                      <option value="Commercial HVAC">Commercial Central HVAC Setup</option>
                    </select>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                      Describe the issue / notes
                    </label>
                    <textarea
                      rows={4}
                      value={formData.message}
                      onChange={e => setFormData({ ...formData, message: e.target.value })}
                      placeholder="E.g., My Split AC is turning on but the air is not cool. Water is also dripping from the indoor unit."
                      className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:bg-white transition-all text-sm resize-none"
                    />
                  </div>

                  {/* Submit button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-sm font-bold tracking-wide transition-all shadow-md flex items-center justify-center space-x-2 cursor-pointer"
                  >
                    {isSubmitting ? (
                      <>
                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                        </svg>
                        <span>Submitting Request...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4.5 h-4.5" />
                        <span>Send Callback Request</span>
                      </>
                    )}
                  </button>
                </form>
              </div>
            ) : (
              <div className="text-center py-12 space-y-4">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-emerald-50 text-emerald-500 border border-emerald-100 mb-2">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-extrabold text-slate-900">Message Received!</h3>
                <p className="text-sm text-slate-500 max-w-sm mx-auto leading-relaxed">
                  Thank you for writing to Shree Air Conditioner Services. Our Pune dispatch coordinator will call you back on <strong className="text-slate-800">{formData.phone}</strong> within 10 to 15 minutes to confirm details.
                </p>
                <div className="pt-4">
                  <button
                    onClick={() => {
                      setIsSuccess(false);
                      setFormData({ name: '', phone: '', email: '', service: 'AC Repair', message: '' });
                    }}
                    className="px-6 py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-sm font-bold transition-colors cursor-pointer"
                  >
                    Send Another Message
                  </button>
                </div>
              </div>
            )}
          </div>

        </div>
      </div>
    </section>
  );
}
