import { Link } from 'react-router-dom';
import { FileText, Mail } from 'lucide-react';
import AdSlot from '../components/AdSlot';

export default function Terms() {
  const lastUpdated = 'January 15, 2025';

  return (
    <div>
      {/* Breadcrumb */}
      <div className="bg-gray-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <nav className="flex items-center gap-2 text-sm text-gray-500">
            <Link to="/" className="hover:text-primary-600 transition-colors">Home</Link>
            <span>/</span>
            <span className="text-gray-800 font-medium">Terms of Service</span>
          </nav>
        </div>
      </div>

      {/* Hero */}
      <section className="bg-gradient-to-br from-blue-50 via-white to-indigo-50 py-10 sm:py-14">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-2xl mb-4">
            <FileText className="w-8 h-8 text-blue-600" />
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">Terms of Service</h1>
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
              Welcome to Helperfy! These Terms of Service ("Terms") govern your access to and use of the Helperfy website located at <strong>helperfy.com</strong> (the "Site") and all associated tools, features, and services provided by Helperfy ("we," "our," or "us"). By accessing or using our Site, you agree to be bound by these Terms.
            </p>
            <p className="text-gray-600 leading-relaxed mb-6">
              <strong>Please read these Terms carefully before using our Site.</strong> If you do not agree to all of these Terms, you may not access or use the Site. Your continued use of the Site constitutes your acceptance of these Terms and any future modifications.
            </p>

            <h2 className="text-xl font-bold text-gray-900 mt-8 mb-4">1. Acceptance of Terms</h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              By accessing or using Helperfy, you represent that you are at least 13 years of age (or the minimum age of digital consent in your jurisdiction). If you are using our Site on behalf of an organization, you represent and warrant that you have the authority to bind that organization to these Terms.
            </p>

            <h2 className="text-xl font-bold text-gray-900 mt-8 mb-4">2. Description of Services</h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              Helperfy provides a collection of free online tools and utilities, including but not limited to:
            </p>
            <ul className="list-disc pl-6 text-gray-600 space-y-2 mb-6">
              <li>Image format converters (JPG, PNG, WebP, HEIC, etc.)</li>
              <li>Document converters (PDF to Word, etc.)</li>
              <li>Text manipulation tools (word counter, case converter, etc.)</li>
              <li>Developer tools (JSON/CSV converters, Base64 encoder, etc.)</li>
              <li>Utility generators (QR codes, passwords, etc.)</li>
              <li>Calculators and other productivity tools</li>
            </ul>
            <p className="text-gray-600 leading-relaxed mb-6">
              Our tools are designed to process data locally in your web browser whenever technically feasible. This means your files typically do not leave your device during conversion or processing.
            </p>

            <h2 className="text-xl font-bold text-gray-900 mt-8 mb-4">3. User Responsibilities</h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              By using our Site and tools, you agree to:
            </p>
            <ul className="list-disc pl-6 text-gray-600 space-y-2 mb-6">
              <li>Use the Site only for lawful purposes and in accordance with these Terms.</li>
              <li>Not use the Site to process, convert, or generate any content that is illegal, harmful, threatening, abusive, harassing, defamatory, obscene, or otherwise objectionable.</li>
              <li>Not upload or process any files that contain malware, viruses, or malicious code.</li>
              <li>Not attempt to interfere with, disrupt, or overload the Site or its underlying infrastructure.</li>
              <li>Not use automated scripts, bots, or other means to access the Site in a manner that exceeds reasonable use.</li>
              <li>Not reverse engineer, decompile, or attempt to extract the source code of our tools (beyond what is visible in client-side JavaScript).</li>
              <li>Not use our Site to infringe upon the intellectual property rights of others.</li>
            </ul>

            <h2 className="text-xl font-bold text-gray-900 mt-8 mb-4">4. Intellectual Property Rights</h2>
            <h3 className="text-lg font-semibold text-gray-800 mt-6 mb-3">4.1 Our Content</h3>
            <p className="text-gray-600 leading-relaxed mb-6">
              The Site and its original content, features, and functionality (excluding user-provided content) are owned by Helperfy and are protected by international copyright, trademark, patent, trade secret, and other intellectual property laws. Our trademarks, logos, and service marks may not be used without our prior written consent.
            </p>
            
            <h3 className="text-lg font-semibold text-gray-800 mt-6 mb-3">4.2 Your Content</h3>
            <p className="text-gray-600 leading-relaxed mb-6">
              You retain all rights to the files and content you upload or process using our tools. Since our tools process data locally in your browser, we do not claim ownership of, access to, or any rights over your content. You are solely responsible for ensuring you have the necessary rights to use and process any content you upload.
            </p>

            <h2 className="text-xl font-bold text-gray-900 mt-8 mb-4">5. Disclaimer of Warranties</h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              <strong>THE SITE AND ALL TOOLS, SERVICES, AND CONTENT ARE PROVIDED "AS IS" AND "AS AVAILABLE" WITHOUT ANY WARRANTIES OF ANY KIND, EITHER EXPRESS OR IMPLIED.</strong>
            </p>
            <p className="text-gray-600 leading-relaxed mb-4">
              We specifically disclaim all warranties, including but not limited to:
            </p>
            <ul className="list-disc pl-6 text-gray-600 space-y-2 mb-6">
              <li>Warranties of merchantability, fitness for a particular purpose, and non-infringement.</li>
              <li>Warranties that the Site will be uninterrupted, error-free, secure, or free of viruses or other harmful components.</li>
              <li>Warranties regarding the accuracy, reliability, or completeness of any results produced by our tools.</li>
              <li>Warranties that the Site will meet your specific requirements or expectations.</li>
            </ul>
            <p className="text-gray-600 leading-relaxed mb-6">
              You acknowledge that you use the Site and its tools at your own risk. We recommend maintaining backups of any files before processing them with our tools.
            </p>

            <h2 className="text-xl font-bold text-gray-900 mt-8 mb-4">6. Limitation of Liability</h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              <strong>TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW, HELPERFY AND ITS OWNERS, OPERATORS, AFFILIATES, AND PARTNERS SHALL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, INCLUDING BUT NOT LIMITED TO:</strong>
            </p>
            <ul className="list-disc pl-6 text-gray-600 space-y-2 mb-6">
              <li>Loss of data, files, or documents</li>
              <li>Loss of profits, revenue, or business opportunities</li>
              <li>Damage to your device or software</li>
              <li>Any errors, inaccuracies, or omissions in converted or processed content</li>
              <li>Any unauthorized access to or use of our servers or any personal information</li>
            </ul>
            <p className="text-gray-600 leading-relaxed mb-6">
              In no event shall our total liability exceed the amount you paid to us (which is $0 for our free services) or $100, whichever is greater.
            </p>

            <h2 className="text-xl font-bold text-gray-900 mt-8 mb-4">7. Third-Party Advertisements</h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              Our Site displays advertisements provided by third-party advertising networks, including Google AdSense. These advertisements help us provide our tools for free. We are not responsible for the content of any third-party advertisements or any products or services offered by advertisers. Your interactions with advertisers are solely between you and the advertiser. Please review our <Link to="/privacy" className="text-primary-600 hover:underline">Privacy Policy</Link> for more information about how advertising networks collect and use data.
            </p>

            <h2 className="text-xl font-bold text-gray-900 mt-8 mb-4">8. Third-Party Links</h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              Our Site may contain links to third-party websites or services that are not owned or controlled by Helperfy. We have no control over and assume no responsibility for the content, privacy policies, or practices of any third-party websites or services. Clicking on third-party links is at your own risk. We encourage you to read the terms and privacy policies of any third-party sites you visit.
            </p>

            <h2 className="text-xl font-bold text-gray-900 mt-8 mb-4">9. Indemnification</h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              You agree to indemnify, defend, and hold harmless Helperfy and its owners, operators, affiliates, partners, and employees from and against any claims, liabilities, damages, losses, and expenses (including reasonable attorney's fees) arising out of or related to your use of the Site, your violation of these Terms, or your violation of any rights of any third party.
            </p>

            <h2 className="text-xl font-bold text-gray-900 mt-8 mb-4">10. Modifications to the Site and Terms</h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              We reserve the right to:
            </p>
            <ul className="list-disc pl-6 text-gray-600 space-y-2 mb-6">
              <li>Modify, suspend, or discontinue any part of the Site or its tools at any time without prior notice.</li>
              <li>Update these Terms at any time. Changes will be effective immediately upon posting to the Site with an updated "Last Updated" date.</li>
              <li>Refuse service to anyone for any reason at any time.</li>
            </ul>
            <p className="text-gray-600 leading-relaxed mb-6">
              Your continued use of the Site after any modifications to these Terms constitutes your acceptance of the updated Terms.
            </p>

            <h2 className="text-xl font-bold text-gray-900 mt-8 mb-4">11. Termination</h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              We may terminate or suspend your access to the Site immediately, without prior notice or liability, for any reason, including if you breach these Terms. Upon termination, your right to use the Site will cease immediately. All provisions of these Terms that by their nature should survive termination shall survive, including ownership provisions, warranty disclaimers, indemnification, and limitations of liability.
            </p>

            <h2 className="text-xl font-bold text-gray-900 mt-8 mb-4">12. Governing Law and Dispute Resolution</h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              These Terms shall be governed by and construed in accordance with the laws of the jurisdiction in which Helperfy operates, without regard to its conflict of law provisions. Any disputes arising from or relating to these Terms or your use of the Site shall be resolved through good-faith negotiation. If a resolution cannot be reached, disputes shall be submitted to binding arbitration in accordance with applicable arbitration rules.
            </p>

            <h2 className="text-xl font-bold text-gray-900 mt-8 mb-4">13. Severability</h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              If any provision of these Terms is found to be unenforceable or invalid by a court of competent jurisdiction, that provision shall be limited or eliminated to the minimum extent necessary so that these Terms shall otherwise remain in full force and effect.
            </p>

            <h2 className="text-xl font-bold text-gray-900 mt-8 mb-4">14. Entire Agreement</h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              These Terms, together with our <Link to="/privacy" className="text-primary-600 hover:underline">Privacy Policy</Link>, constitute the entire agreement between you and Helperfy regarding your use of the Site and supersede all prior agreements, understandings, and communications, whether written or oral.
            </p>

            <h2 className="text-xl font-bold text-gray-900 mt-8 mb-4">15. Contact Us</h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              If you have any questions about these Terms of Service, please contact us at:
            </p>
            <div className="bg-gray-50 rounded-xl p-4 mb-6">
              <p className="text-gray-800 font-semibold">Helperfy</p>
              <p className="text-gray-600 flex items-center gap-2 mt-2">
                <Mail className="w-4 h-4" />
                <a href="mailto:legal@helperfy.com" className="text-primary-600 hover:underline">legal@helperfy.com</a>
              </p>
            </div>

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
