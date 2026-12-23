"use client";

import { motion } from "framer-motion";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

const TermsOfService = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main id="main-content" className="pt-32 pb-20">
        <div className="container-narrow">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Home
            </Link>

            <h1 className="text-3xl md:text-4xl font-serif font-semibold mb-8">
              Terms of Service
            </h1>

            <p className="text-muted-foreground mb-8">
              Last updated: 23 December 2026
            </p>

            <div className="prose prose-invert max-w-none space-y-8">
              <section>
                <h2 className="text-2xl font-serif font-semibold mb-4">1. Agreement to Terms</h2>
                <p className="text-muted-foreground leading-relaxed">
                  By accessing or using this website or engaging AIVized for services, you agree to these Terms of Service and all applicable laws and regulations. If you do not agree with these terms, please do not use our website or services. These Terms form a legally binding agreement between you and AIVized, the trading name of a sole proprietorship based in Pakistan.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-serif font-semibold mb-4">2. Description of Services</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  AIVized provides managed digital and technology services for businesses, including:
                </p>
                <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                  <li>AI systems, assistants, and knowledge tools</li>
                  <li>Business workflow automation</li>
                  <li>SEO, technical search optimisation, and Generative Engine Optimisation (GEO)</li>
                  <li>Digital marketing and campaign management</li>
                  <li>Website design and web development</li>
                  <li>Desktop software development</li>
                  <li>UGC AI video creation</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed mt-4">
                  The exact deliverables, channels, and support commitments for each engagement are set out in a written proposal or statement of work.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-serif font-semibold mb-4">3. No Website Accounts</h2>
                <p className="text-muted-foreground leading-relaxed">
                  This website does not provide user registration, login, or client dashboards. You can contact us and receive information without creating an account. Any project portals, repositories, or third-party tools used during an engagement are governed by the written scope and the terms of those providers.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-serif font-semibold mb-4">4. Fees and Payment</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Our services are provided under a written proposal or agreement:
                </p>
                <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                  <li>We provide a fixed written quote or a clearly defined retainer after discovery</li>
                  <li>Fees, milestones, and payment methods are set out in the written scope</li>
                  <li>Unless stated otherwise, invoices are payable in the currency and by the due date shown on the invoice</li>
                  <li>Applicable taxes, if any, are added as required by law</li>
                  <li>We may propose updated pricing for future work with reasonable written notice</li>
                  <li>This website does not process online payments or recurring subscriptions</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-serif font-semibold mb-4">5. Service Scope</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Each engagement is scoped in writing before work begins. The scope sets out the deliverables, assumptions, timeline, and the outcomes we will measure. Changes to the scope are agreed in writing and may affect timelines or fees. Anything not expressly included in the written scope is out of scope.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-serif font-semibold mb-4">6. Cancellation and Refunds</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Project and retainer cancellation is governed by the written agreement and our <Link href="/refund-policy" className="text-primary hover:underline">Refund Policy</Link>:
                </p>
                <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                  <li>Either party may terminate according to the notice terms in the written scope</li>
                  <li>Work completed and costs committed up to the termination date remain payable</li>
                  <li>Retainers may be cancelled with the notice period stated in the agreement</li>
                  <li>Refund requests are reviewed in line with the Refund Policy</li>
                  <li>There is no self-serve account or subscription to cancel on this website</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-serif font-semibold mb-4">7. Acceptable Use</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  You agree not to use our website or services to:
                </p>
                <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                  <li>Violate any applicable laws or regulations</li>
                  <li>Infringe the rights of others</li>
                  <li>Transmit harmful, offensive, or illegal content</li>
                  <li>Attempt to gain unauthorised access to our systems or data</li>
                  <li>Interfere with or disrupt the website, services, or servers</li>
                  <li>Send spam or unsolicited communications</li>
                  <li>Misrepresent your identity or affiliation with any person or entity</li>
                  <li>Deploy AI systems in ways that could harm customers or third parties</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-serif font-semibold mb-4">8. Intellectual Property</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  All content, features, and functionality of this website and our pre-existing materials are owned by AIVized or its licensors and protected by applicable intellectual property laws.
                </p>
                <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                  <li>You may not reproduce, distribute, or create derivative works from our website content without written consent</li>
                  <li>You retain ownership of your business data and materials you provide to us</li>
                  <li>Ownership of project deliverables is set out in the written scope or agreement</li>
                  <li>We may use anonymised, aggregated insights to improve our services</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-serif font-semibold mb-4">9. Data and Privacy</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Your use of our website and services is also governed by our <Link href="/privacy-policy" className="text-primary hover:underline">Privacy Policy</Link>. You retain ownership of data you provide to us. We process personal data in accordance with applicable data protection laws and our privacy commitments.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-serif font-semibold mb-4">10. Service Level and Availability</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  We aim to deliver reliable services, but we do not guarantee uninterrupted availability:
                </p>
                <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                  <li>We may suspend services for maintenance, updates, or security reasons</li>
                  <li>Scheduled maintenance will be communicated in advance where practical</li>
                  <li>Any specific uptime or response commitments are stated in the written agreement</li>
                  <li>We will use reasonable efforts to restore service promptly after outages</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-serif font-semibold mb-4">11. Limitation of Liability</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  To the maximum extent permitted by applicable law:
                </p>
                <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                  <li>AIVized shall not be liable for indirect, incidental, special, consequential, or punitive damages arising from your use of our website or services</li>
                  <li>Our total liability shall not exceed the fees paid to us in the 12 months preceding the claim, unless the written agreement states otherwise</li>
                  <li>We are not liable for loss of business, revenue, or profits</li>
                  <li>We are not liable for third-party platform outages, AI provider behaviour, or outputs that you publish without following our recommended safeguards</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed mt-4">
                  Nothing in these Terms excludes or limits liability for death or personal injury caused by our negligence, fraud, or any other liability that cannot be excluded by law.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-serif font-semibold mb-4">12. Indemnification</h2>
                <p className="text-muted-foreground leading-relaxed">
                  You agree to indemnify and hold harmless AIVized, its owners, employees, and contractors from claims, damages, losses, or expenses arising from your use of our services, your breach of these Terms, or your violation of any third-party rights.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-serif font-semibold mb-4">13. Termination</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Either party may terminate an engagement in accordance with the written agreement:
                </p>
                <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                  <li>You may stop using the website at any time</li>
                  <li>We may suspend or terminate services if you materially breach these Terms or an agreement</li>
                  <li>Upon termination, we will return or make available agreed deliverables and client data as set out in the scope</li>
                  <li>We may retain data as required by law or for legitimate record-keeping purposes</li>
                  <li>Sections relating to intellectual property, liability, indemnification, and governing law survive termination</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-serif font-semibold mb-4">14. Governing Law and Disputes</h2>
                <p className="text-muted-foreground leading-relaxed">
                  These Terms are governed by and construed in accordance with the laws of Pakistan. Any dispute arising under these Terms shall first be addressed through good faith negotiation. If a dispute cannot be resolved amicably, it shall be subject to the jurisdiction of the courts in Pakistan, unless otherwise required by applicable consumer protection laws in your jurisdiction.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-serif font-semibold mb-4">15. Changes to Terms</h2>
                <p className="text-muted-foreground leading-relaxed">
                  We may update these Terms from time to time. We will post the revised version on this page with an updated date. For active engagements, material changes will be communicated with reasonable notice. Continued use of the website after changes take effect constitutes acceptance of the updated Terms.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-serif font-semibold mb-4">16. Severability</h2>
                <p className="text-muted-foreground leading-relaxed">
                  If any provision of these Terms is found to be unenforceable or invalid, that provision shall be limited or removed to the minimum extent necessary so that the remaining provisions remain in full force and effect.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-serif font-semibold mb-4">17. Contact Information</h2>
                <p className="text-muted-foreground leading-relaxed">
                  For questions about these Terms of Service, please contact us at:
                </p>
                <p className="text-muted-foreground mt-4">
                  <strong>AIVized</strong><br />
                  <strong>Email:</strong> info@aivized.com<br />
                  <strong>Support:</strong> info@aivized.com<br />
                  <strong>Location:</strong> Pakistan
                </p>
              </section>

              <section className="bg-muted/30 border border-border rounded-lg p-6 mt-12">
                <h2 className="text-2xl font-serif font-semibold mb-4">Related Pages</h2>
                <p className="text-muted-foreground mb-4">
                  Learn more about our services and policies:
                </p>
                <div className="grid sm:grid-cols-3 gap-4">
                  <div>
                    <h3 className="font-semibold mb-2">Our Services</h3>
                    <ul className="space-y-2 text-sm">
                      <li>
                        <Link href="/services" className="text-primary hover:underline">All Services</Link>
                      </li>
                      <li>
                        <Link href="/contact" className="text-primary hover:underline">Get in Touch</Link>
                      </li>
                      <li>
                        <Link href="/locations" className="text-primary hover:underline">Service Locations</Link>
                        <span className="text-muted-foreground"> (UAE cities)</span>
                      </li>
                      <li>
                        <Link href="/industries" className="text-primary hover:underline">By Industry</Link>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2">Blog &amp; Insights</h3>
                    <ul className="space-y-2 text-sm">
                      <li>
                        <Link href="/blog/whatsapp-chatbot-uae-business" className="text-primary hover:underline">WhatsApp Chatbot Guide</Link>
                      </li>
                      <li>
                        <Link href="/blog/website-chatbot-small-business" className="text-primary hover:underline">Website Chatbot Solutions</Link>
                      </li>
                      <li>
                        <Link href="/blog/instagram-chatbot-social-media" className="text-primary hover:underline">Instagram Chatbot Automation</Link>
                      </li>
                      <li>
                        <Link href="/blog" className="text-primary hover:underline">View All Articles</Link>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2">Legal</h3>
                    <ul className="space-y-2 text-sm">
                      <li>
                        <Link href="/privacy-policy" className="text-primary hover:underline">Privacy Policy</Link>
                      </li>
                      <li>
                        <Link href="/refund-policy" className="text-primary hover:underline">Refund Policy</Link>
                      </li>
                      <li>
                        <Link href="/" className="text-primary hover:underline">Back to Homepage</Link>
                      </li>
                    </ul>
                  </div>
                </div>
              </section>
            </div>
          </motion.div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default TermsOfService;
