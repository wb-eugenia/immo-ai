import LegalLayout from '../legal-layout'

export default function LegalNotice() {
  return (
    <LegalLayout>
      <div className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold mb-8">Legal Notice & Cookies</h1>
        
        <div className="space-y-6 text-gray-300">
          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">1. Legal Information</h2>
            <div className="space-y-2">
              <p><strong className="text-white">Company Name:</strong> Dimo AI</p>
              <p><strong className="text-white">Legal Form:</strong> [Your Legal Form]</p>
              <p><strong className="text-white">Registered Address:</strong> [Your Address]</p>
              <p><strong className="text-white">Registration Number:</strong> [Your Registration Number]</p>
              <p><strong className="text-white">VAT Number:</strong> [Your VAT Number]</p>
              <p><strong className="text-white">Director:</strong> [Director Name]</p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">2. Hosting</h2>
            <p>
              This website is hosted by:
              <br />
              <strong className="text-white">Cloudflare Workers</strong>
              <br />
              [Hosting Provider Details]
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">3. Cookies Policy</h2>
            <p className="mb-4">
              We use cookies and similar tracking technologies to track activity on our service and hold certain information.
            </p>
            
            <h3 className="text-xl font-semibold text-white mb-2">Types of Cookies We Use</h3>
            <ul className="list-disc list-inside space-y-2 ml-4 mb-4">
              <li><strong className="text-white">Essential Cookies:</strong> Required for the service to function properly</li>
              <li><strong className="text-white">Analytics Cookies:</strong> Help us understand how visitors interact with our website</li>
              <li><strong className="text-white">Functional Cookies:</strong> Remember your preferences and settings</li>
              <li><strong className="text-white">Marketing Cookies:</strong> Used to deliver relevant advertisements</li>
            </ul>

            <h3 className="text-xl font-semibold text-white mb-2">Managing Cookies</h3>
            <p>
              You can control and manage cookies through your browser settings. However, disabling certain cookies may affect the functionality of our service.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">4. Intellectual Property</h2>
            <p>
              All content on this website, including text, graphics, logos, and software, is the property of Dimo AI and is protected by copyright and other intellectual property laws. Unauthorized use is prohibited.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">5. Limitation of Liability</h2>
            <p>
              Dimo AI strives to ensure the accuracy of information on this website but cannot guarantee that all information is complete, current, or error-free. We are not liable for any damages resulting from the use of this website.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">6. External Links</h2>
            <p>
              Our website may contain links to external websites. We are not responsible for the content or privacy practices of these external sites.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">7. Governing Law</h2>
            <p>
              These terms are governed by and construed in accordance with [Your Jurisdiction] law. Any disputes shall be subject to the exclusive jurisdiction of the courts of [Your Jurisdiction].
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">8. Contact</h2>
            <p>
              For any legal inquiries, please contact:
              <br />
              Email: legal@dimo.ai
              <br />
              Address: [Your Legal Address]
            </p>
          </section>

          <section>
            <p className="text-sm text-gray-500 mt-8">
              Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
            </p>
          </section>
        </div>
        </div>
      </div>
    </LegalLayout>
  )
}

