import { Link } from 'react-router-dom';
import { Shield, Mail } from 'lucide-react';
import AdSlot from '../components/AdSlot';

export default function Privacy() {
  const lastUpdated = 'January 15, 2025';

  return (
    <div>
      {/* Breadcrumb */}
      <div className="bg-gray-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <nav className="flex items-center gap-2 text-sm text-gray-500">
            <Link to="/" className="hover:text-primary-600 transition-colors">Home</Link>
            <span>/</span>
            <span className="text-gray-800 font-medium">Privacy Policy</span>
          </nav>
        </div>
      </div>

      {/* Hero */}
      <section className="bg-gradient-to-br from-green-50 via-white to-emerald-50 py-10 sm:py-14">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-2xl mb-4">
            <Shield className="w-8 h-8 text-green-600" />
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">Privacy Policy</h1>
          <p className="text-gray-600">
            Last updated: {lastUpdated}
          </p>
        </div>
      </section>

      {/* Ad Slot */}
      <div className="max-w-4xl mx-auto px-4 py-4">
        <AdSlot format="leaderboard" label="Advertisement" />
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="bg-white rounded-2xl border border-gray-200 p-6 sm:p-8 lg:p-10">
          <div className="prose prose-gray max-w-none">
            
            <p className="text-gray-600 leading-relaxed mb-6">
              At Helperfy ("we," "our," or "us"), we are committed to protecting your privacy and ensuring the security of any information you provide while using our website and tools. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website <strong>helperfy.com</strong> (the "Site") and use our online tools and services.
            </p>
            <p className="text-gray-600 leading-relaxed mb-6">
              Please read this Privacy Policy carefully. By accessing or using our Site, you acknowledge that you have read, understood, and agree to be bound by the terms of this Privacy Policy. If you do not agree with our policies and practices, please do not use our Site.
            </p>

            <h2 className="text-xl font-bold text-gray-900 mt-8 mb-4">1. Information We Collect</h2>
            
            <h3 className="text-lg font-semibold text-gray-800 mt-6 mb-3">1.1 Information Processed Locally</h3>
            <p className="text-gray-600 leading-relaxed mb-4">
              Our primary tools (image converters, document converters, text tools, etc.) are designed to process your data entirely within your web browser using client-side JavaScript. This means:
            </p>
            <ul className="list-disc pl-6 text-gray-600 space-y-2 mb-6">
              <li><strong>Files you upload are NOT transmitted to our servers.</strong> All processing happens locally on your device using browser technologies like the HTML5 Canvas API and Web APIs.</li>
              <li>We do NOT store, access, or retain any files you convert or process using our tools.</li>
              <li>Once you close your browser tab, all processed data is permanently deleted from your device's memory.</li>
            </ul>

            <h3 className="text-lg font-semibold text-gray-800 mt-6 mb-3">1.2 Automatically Collected Information</h3>
            <p className="text-gray-600 leading-relaxed mb-4">
              When you visit our Site, we may automatically collect certain information about your device and browsing activity, including:
            </p>
            <ul className="list-disc pl-6 text-gray-600 space-y-2 mb-6">
              <li><strong>Device Information:</strong> Browser type and version, operating system, device type (desktop, mobile, tablet), screen resolution.</li>
              <li><strong>Usage Data:</strong> Pages visited, time spent on pages, referral source (how you found our Site), click patterns.</li>
              <li><strong>IP Address:</strong> Your Internet Protocol (IP) address, which may be used to estimate your general geographic location (country/region level).</li>
              <li><strong>Cookies and Similar Technologies:</strong> Small data files stored on your device to remember preferences and enable certain functionality.</li>
            </ul>

            <h2 className="text-xl font-bold text-gray-900 mt-8 mb-4">2. How We Use Your Information</h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              We use the automatically collected information for the following purposes:
            </p>
            <ul className="list-disc pl-6 text-gray-600 space-y-2 mb-6">
              <li><strong>To operate and maintain our Site:</strong> Ensuring our tools and services function properly across different browsers and devices.</li>
              <li><strong>To improve our services:</strong> Analyzing usage patterns to enhance user experience, fix bugs, and develop new features.</li>
              <li><strong>To display advertisements:</strong> We use third-party advertising partners (see Section 4) to display relevant ads that help support our free services.</li>
              <li><strong>To comply with legal obligations:</strong> Responding to lawful requests from public authorities, including law enforcement.</li>
            </ul>

            <h2 className="text-xl font-bold text-gray-900 mt-8 mb-4">3. Cookies and Tracking Technologies</h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              Our Site uses cookies and similar tracking technologies to enhance your browsing experience and enable certain functionality:
            </p>
            <ul className="list-disc pl-6 text-gray-600 space-y-2 mb-6">
              <li><strong>Essential Cookies:</strong> Required for basic Site functionality and cannot be disabled.</li>
              <li><strong>Analytics Cookies:</strong> Help us understand how visitors interact with our Site by collecting anonymous usage data.</li>
              <li><strong>Advertising Cookies:</strong> Used by our advertising partners to serve relevant ads based on your interests and browsing behavior.</li>
            </ul>
            <p className="text-gray-600 leading-relaxed mb-6">
              You can control cookie settings through your browser preferences. However, disabling cookies may affect certain Site functionality.
            </p>

            <h2 className="text-xl font-bold text-gray-900 mt-8 mb-4">4. Third-Party Advertising (Google AdSense)</h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              We use <strong>Google AdSense</strong> to display advertisements on our Site. Google AdSense uses cookies to serve ads based on your prior visits to our Site and other websites on the Internet. This is known as interest-based advertising.
            </p>
            <p className="text-gray-600 leading-relaxed mb-4">
              <strong>Important information about Google AdSense:</strong>
            </p>
            <ul className="list-disc pl-6 text-gray-600 space-y-2 mb-6">
              <li>Google uses the DoubleClick cookie to serve ads based on your browsing history.</li>
              <li>You can opt out of personalized advertising by visiting <a href="https://www.google.com/settings/ads" target="_blank" rel="noopener noreferrer" className="text-primary-600 hover:underline">Google Ads Settings</a>.</li>
              <li>You can also opt out of third-party vendor cookies by visiting the <a href="https://optout.networkadvertising.org/" target="_blank" rel="noopener noreferrer" className="text-primary-600 hover:underline">Network Advertising Initiative opt-out page</a>.</li>
              <li>For more information about how Google uses data, visit <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer" className="text-primary-600 hover:underline">Google's Privacy & Terms</a>.</li>
            </ul>

            <h2 className="text-xl font-bold text-gray-900 mt-8 mb-4">5. Third-Party Analytics (Google Analytics)</h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              We may use Google Analytics to collect and analyze information about how visitors use our Site. Google Analytics uses cookies to collect anonymous data such as the number of visitors, pages visited, and time spent on the Site. This information helps us improve our services. You can opt out of Google Analytics by installing the <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer" className="text-primary-600 hover:underline">Google Analytics Opt-out Browser Add-on</a>.
            </p>

            <h2 className="text-xl font-bold text-gray-900 mt-8 mb-4">6. Data Security</h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              We implement appropriate technical and organizational security measures to protect against unauthorized access, alteration, disclosure, or destruction of your information. Our Site uses HTTPS encryption to secure data transmission between your browser and our servers. However, no method of transmission over the Internet is 100% secure, and we cannot guarantee absolute security.
            </p>

            <h2 className="text-xl font-bold text-gray-900 mt-8 mb-4">7. Data Retention</h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              Since our tools process data locally in your browser, we do not retain any user-uploaded files or converted documents. Automatically collected information (usage data, analytics) is retained for a reasonable period necessary to fulfill the purposes outlined in this Privacy Policy, typically up to 26 months, after which it is anonymized or deleted.
            </p>

            <h2 className="text-xl font-bold text-gray-900 mt-8 mb-4">8. Children's Privacy</h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              Our Site is not intended for children under the age of 13. We do not knowingly collect personal information from children under 13. If you are a parent or guardian and believe your child has provided us with personal information, please contact us immediately, and we will take steps to delete such information.
            </p>

            <h2 className="text-xl font-bold text-gray-900 mt-8 mb-4">9. Your Rights</h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              Depending on your location, you may have certain rights regarding your personal information:
            </p>
            <ul className="list-disc pl-6 text-gray-600 space-y-2 mb-6">
              <li><strong>Right to Access:</strong> Request a copy of the personal information we hold about you.</li>
              <li><strong>Right to Rectification:</strong> Request correction of inaccurate personal information.</li>
              <li><strong>Right to Erasure:</strong> Request deletion of your personal information under certain circumstances.</li>
              <li><strong>Right to Object:</strong> Object to certain processing of your personal information.</li>
              <li><strong>Right to Data Portability:</strong> Request transfer of your personal information to another service provider.</li>
            </ul>
            <p className="text-gray-600 leading-relaxed mb-6">
              To exercise any of these rights, please contact us using the information provided below.
            </p>

            <h2 className="text-xl font-bold text-gray-900 mt-8 mb-4">10. International Data Transfers</h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              Our Site may be accessed from countries around the world. If you are accessing our Site from outside the country where our servers are located, your information may be transferred to, stored, and processed in a country that may have different data protection laws than your jurisdiction. By using our Site, you consent to such transfers.
            </p>

            <h2 className="text-xl font-bold text-gray-900 mt-8 mb-4">11. Links to Third-Party Websites</h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              Our Site may contain links to third-party websites that are not operated by us. We have no control over and assume no responsibility for the content, privacy policies, or practices of any third-party sites or services. We encourage you to review the privacy policy of every site you visit.
            </p>

            <h2 className="text-xl font-bold text-gray-900 mt-8 mb-4">12. Changes to This Privacy Policy</h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              We may update this Privacy Policy from time to time to reflect changes in our practices or applicable laws. Any changes will be posted on this page with an updated "Last Updated" date. We encourage you to review this Privacy Policy periodically for any updates. Your continued use of the Site after any changes constitutes acceptance of the updated Privacy Policy.
            </p>

            <h2 className="text-xl font-bold text-gray-900 mt-8 mb-4">13. Contact Us</h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              If you have any questions, concerns, or requests regarding this Privacy Policy or our data practices, please contact us at:
            </p>
            <div className="bg-gray-50 rounded-xl p-4 mb-6">
              <p className="text-gray-800 font-semibold">Helperfy</p>
              <p className="text-gray-600 flex items-center gap-2 mt-2">
                <Mail className="w-4 h-4" />
                <a href="mailto:privacy@helperfy.com" className="text-primary-600 hover:underline">privacy@helperfy.com</a>
              </p>
            </div>
            <p className="text-gray-600 leading-relaxed">
              We will respond to your inquiry within a reasonable timeframe, typically within 30 days.
            </p>

          </div>
        </div>
      </div>

      {/* Ad Slot */}
      <div className="max-w-4xl mx-auto px-4 py-6">
        <AdSlot format="leaderboard" label="Advertisement" />
      </div>
    </div>
  );
}
