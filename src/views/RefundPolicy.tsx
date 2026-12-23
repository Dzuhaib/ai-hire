"use client";

import { motion } from "framer-motion";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

const RefundPolicy = () => {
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
              Refund Policy
            </h1>

            <p className="text-muted-foreground mb-8">
              Last updated: 23 December 2026
            </p>

            <div className="prose prose-invert max-w-none space-y-8">
              <section>
                <h2 className="text-2xl font-serif font-semibold mb-4">1. Our Commitment</h2>
                <p className="text-muted-foreground leading-relaxed">
                  AIVized provides custom AI, automation, marketing, web, and software services under written proposals and agreements. We want every engagement to be clear and fair, so this policy explains how deposits, fees, cancellations, and refunds are handled. The specific terms in your written proposal or agreement take priority over this general policy.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-serif font-semibold mb-4">2. No Online Subscriptions</h2>
                <p className="text-muted-foreground leading-relaxed">
                  This website does not sell subscriptions, take online payments, or operate a self-serve account dashboard. Fees are agreed in a written proposal or statement of work and invoiced directly or through the payment method stated in that document.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-serif font-semibold mb-4">3. Deposits and Initial Payments</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Many projects require a deposit or initial payment before work begins:
                </p>
                <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                  <li>Deposits reserve capacity and cover initial discovery, planning, and setup work</li>
                  <li>Once work has started, deposits are generally non-refundable unless the written agreement says otherwise</li>
                  <li>If we cannot start the agreed work for reasons within our control, we will offer a suitable alternative or refund the unstarted portion</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-serif font-semibold mb-4">4. Refund Eligibility</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Refunds or credits may be considered in these circumstances:
                </p>
                <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                  <li><strong>Service Not Delivered as Scoped:</strong> A deliverable was not provided as agreed and we cannot correct it within a reasonable time</li>
                  <li><strong>Billing Errors:</strong> Incorrect charges or duplicate payments</li>
                  <li><strong>Extended Outage:</strong> A prolonged service outage caused by us and not by scheduled maintenance or third-party failures</li>
                  <li><strong>Exceptional Circumstances:</strong> Other situations reviewed fairly on a case-by-case basis</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-serif font-semibold mb-4">5. Non-Refundable Items</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  The following are generally not eligible for refunds:
                </p>
                <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                  <li>Work already completed, delivered, or accepted</li>
                  <li>Third-party costs already committed on your behalf, such as licences, ad spend, stock assets, or platform fees</li>
                  <li>Custom development or bespoke integrations delivered under a separate agreement</li>
                  <li>Fees for services terminated because of a breach of our Terms of Service</li>
                  <li>Unused portions of a retainer period after the agreed cancellation notice has taken effect</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-serif font-semibold mb-4">6. Retainer Cancellation</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Ongoing monthly services are governed by the notice period in your agreement:
                </p>
                <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                  <li><strong>How to Cancel:</strong> Email info@aivized.com with the subject line &quot;Retainer Cancellation&quot;</li>
                  <li><strong>Effective Date:</strong> Cancellation takes effect at the end of the notice period stated in your agreement</li>
                  <li><strong>Continued Service:</strong> We continue providing the agreed services until the effective date</li>
                  <li><strong>No Automatic Refund:</strong> Cancellation does not automatically entitle you to a refund for fees already invoiced</li>
                  <li><strong>Data Return:</strong> We will return or make available agreed deliverables and client data as set out in the scope</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-serif font-semibold mb-4">7. How to Request a Refund</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  To request a refund, please follow these steps:
                </p>
                <ol className="list-decimal list-inside text-muted-foreground space-y-2 ml-4">
                  <li><strong>Contact Us:</strong> Email info@aivized.com with the subject line &quot;Refund Request&quot;</li>
                  <li><strong>Provide Details:</strong> Include your name, invoice or project details, and the reason for the request</li>
                  <li><strong>Review:</strong> Our team will review your request within a reasonable period, normally within 5 business days</li>
                  <li><strong>Confirmation:</strong> You will receive email confirmation of the decision</li>
                  <li><strong>Processing:</strong> Approved refunds are processed within 5 to 10 business days where possible</li>
                </ol>
              </section>

              <section>
                <h2 className="text-2xl font-serif font-semibold mb-4">8. Refund Processing</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  When a refund is approved:
                </p>
                <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                  <li>The refund will be sent using the original payment method where possible</li>
                  <li>Processing time depends on your bank or payment provider, typically 5 to 10 business days</li>
                  <li>Refunds are issued in the original currency of payment unless otherwise agreed</li>
                  <li>You will receive email confirmation when the refund is processed</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-serif font-semibold mb-4">9. Chargebacks and Disputes</h2>
                <p className="text-muted-foreground leading-relaxed">
                  We encourage you to contact us directly before raising a chargeback or dispute with your bank or payment provider. We are committed to resolving issues fairly and promptly. Initiating a chargeback without first contacting us may delay resolution, and we may pause work while the dispute is reviewed.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-serif font-semibold mb-4">10. Changes to This Policy</h2>
                <p className="text-muted-foreground leading-relaxed">
                  We may update this Refund Policy from time to time. Changes will be posted on this page with an updated &quot;Last updated&quot; date. The policy in effect at the time of your engagement, together with your written agreement, applies to that engagement.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-serif font-semibold mb-4">11. Contact Us</h2>
                <p className="text-muted-foreground leading-relaxed">
                  If you have questions about this Refund Policy or need assistance with a refund request, please contact us:
                </p>
                <p className="text-muted-foreground mt-4">
                  <strong>AIVized</strong><br />
                  <strong>Email:</strong> info@aivized.com<br />
                  <strong>Billing Enquiries:</strong> info@aivized.com<br />
                  <strong>Location:</strong> Pakistan
                </p>
              </section>

              <section className="bg-primary/5 border border-primary/20 rounded-lg p-6 mt-12">
                <h2 className="text-2xl font-serif font-semibold mb-4">Our Promise</h2>
                <p className="text-muted-foreground leading-relaxed">
                  We stand behind our work and are committed to your success. If something is not right, please reach out and we will review it fairly and work with you toward a practical resolution.
                </p>
              </section>

              <section className="bg-muted/30 border border-border rounded-lg p-6 mt-8">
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
                        <Link href="/terms-of-service" className="text-primary hover:underline">Terms of Service</Link>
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

export default RefundPolicy;
