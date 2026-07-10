import React from 'react';

interface LegalProps {
  type: 'privacy' | 'terms';
}

export default function LegalPages({ type }: LegalProps) {
  if (type === 'privacy') {
    return (
      <section className="py-16 sm:py-24 bg-slate-200">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="border-b border-slate-100 pb-6">
            <span className="text-xs font-bold text-blue-600 uppercase tracking-widest">Legal Information</span>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-2">Privacy Policy</h1>
            <p className="text-xs text-slate-400 mt-1">Last Updated: July 2026</p>
          </div>

          <div className="text-sm sm:text-base text-slate-600 space-y-6 leading-relaxed">
            <p>
              At <strong>Shree Air Conditioner Services</strong>, accessible from our physical address in Shivajinagar, Pune, and via our booking systems, one of our main priorities is the privacy of our visitors. This Privacy Policy document contains types of information that is collected and recorded by us and how we use it.
            </p>

            <h3 className="text-lg font-bold text-slate-900 pt-2">1. Personal Information We Collect</h3>
            <p>
              When you submit a booking or callback request form on our website, we collect personal coordinates that you actively provide to enable technician dispatch:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm">
              <li>Full Name</li>
              <li>10-Digit Mobile Phone Number (for call confirmation and WhatsApp updates)</li>
              <li>Approximate Street Address & Area in Pune (for doorstep technician routing)</li>
              <li>Email address (optional, for sending digital receipts)</li>
              <li>Details of the AC repair or installation requirements</li>
            </ul>

            <h3 className="text-lg font-bold text-slate-900 pt-2">2. How We Use Your Information</h3>
            <p>
              We use the collected information primarily to deliver on-time, doorstep air conditioner services across Pune suburbs:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm">
              <li>Deploying certified technicians to your exact physical location</li>
              <li>Contacting you via phone call or WhatsApp message to confirm scheduling slots</li>
              <li>Providing upfront price quotations based on described issues</li>
              <li>Generating digital tax/service invoices on project completion</li>
              <li>Improving website speed, responsiveness, and conversion optimizations</li>
            </ul>

            <h3 className="text-lg font-bold text-slate-900 pt-2">3. Zero Third-Party Sharing</h3>
            <p>
              We maintain zero-spam policies. Your personal name, location address, and phone numbers are completely confidential and are **never** shared with, sold to, or distributed to third-party marketing companies, advertisers, or lead generators. All data remains stored securely inside local, encrypted service registers.
            </p>

            <h3 className="text-lg font-bold text-slate-900 pt-2">4. Client Consent</h3>
            <p>
              By using our static website and submitting our doorstep service request forms, you hereby consent to our Privacy Policy and agree to its terms. If you have any questions or require deletion of your contact logs, please call us directly at +91 91728 77559.
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 sm:py-24 bg-slate-200">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="border-b border-slate-100 pb-6">
          <span className="text-xs font-bold text-blue-600 uppercase tracking-widest">Service Agreement</span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-2">Terms of Service</h1>
          <p className="text-xs text-slate-400 mt-1">Last Updated: July 2026</p>
        </div>

        <div className="text-sm sm:text-base text-slate-600 space-y-6 leading-relaxed">
          <p>
            Welcome to <strong>Shree Air Conditioner Services</strong>. By scheduling or booking an AC repair, split/window installation, gas filling, or AMC maintenance with us, you agree to comply with and be bound by the following Terms and Conditions of service.
          </p>

          <h3 className="text-lg font-bold text-slate-900 pt-2">1. Scope of Service & Visiting Charges</h3>
          <p>
            Shree Air Conditioner Services deploys technical crews to provide HVAC repairs, installations, uninstallation, shifting, and cleaning on-site at your premises in Pune. Our standard doorstep inspection charge is ₹299. If you approve our diagnostic assessment and proceed with the repair service, this ₹299 visiting fee is **100% waived or adjusted** into the final service invoice.
          </p>

          <h3 className="text-lg font-bold text-slate-900 pt-2">2. Warranty Coverage & Limitations</h3>
          <p>
            We stand behind our technical expertise and offer extensive customer-protection warranties:
          </p>
          <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm">
            <li><strong>Labor Warranty:</strong> 30-day warranty on all physical repairs and assembly workmanship.</li>
            <li><strong>Spare Parts:</strong> Up to 90 days replacement warranty on brand-new original spare parts (capacitors, sensors, heavy-duty brackets, compressor relays) supplied by our crew.</li>
            <li><strong>Gas Refills:</strong> Gas filling warranties are only applicable if we identify and braze all copper pipe micro-leaks before charging refrigerant. Shree AC is not responsible for gas leaks arising in unbrazed older pipes or external physical impacts post-visit.</li>
          </ul>

          <h3 className="text-lg font-bold text-slate-900 pt-2">3. Payments & Digital Invoicing</h3>
          <p>
            Full payment is due immediately upon completion of the requested AC service, verification of cooling performance, and site cleanup. We accept cash, Google Pay (GPay), PhonePe, Paytm, BHIM UPI, credit/debit cards, and instant bank transfers. We issue digital invoices containing itemized charges for transparency.
          </p>

          <h3 className="text-lg font-bold text-slate-900 pt-2">4. Access & Customer Responsibility</h3>
          <p>
            It is the customer's responsibility to provide safe, unimpeded physical access to the indoor units and secure, safe ladders or mounting grids for outdoor unit installation or servicing. Our technicians reserve the right to cancel visits if outdoor unit locations pose extreme life risks without adequate safety harnesses or platform support.
          </p>
        </div>
      </div>
    </section>
  );
}
