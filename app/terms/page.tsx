import { PageHeader } from "@/components/page-header"

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-background">
      <PageHeader
        title="Terms of Service"
        description="Please read these terms and conditions carefully before using our service."
      />

      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="prose prose-gray dark:prose-invert max-w-none">
          <div className="mb-8">
            <p className="text-sm text-muted-foreground">
              Last updated:{" "}
              {new Date().toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </p>
          </div>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">1. Acceptance of Terms</h2>
            <p className="mb-4">
              By accessing and using Statabase ("the Service"), you accept and agree to be bound by the terms and
              provision of this agreement. If you do not agree to abide by the above, please do not use this service.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">2. Description of Service</h2>
            <p className="mb-4">
              Statabase is a platform that connects baseball athletes with college recruiters. We provide tools for
              athletes to showcase their skills, statistics, and videos, while enabling recruiters to discover and
              evaluate talent.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">3. User Accounts</h2>
            <div className="space-y-4">
              <p>
                To access certain features of the Service, you must register for an account. When you register, you
                agree to:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Provide accurate, current, and complete information</li>
                <li>Maintain and update your information to keep it accurate</li>
                <li>Maintain the security of your password and account</li>
                <li>Accept responsibility for all activities under your account</li>
              </ul>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">4. User Content and Conduct</h2>
            <div className="space-y-4">
              <p>You are responsible for all content you submit to the Service. You agree not to:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Submit false, misleading, or inaccurate information</li>
                <li>Upload content that violates any laws or third-party rights</li>
                <li>Engage in harassment, abuse, or harmful behavior</li>
                <li>Attempt to gain unauthorized access to the Service</li>
                <li>Use the Service for commercial purposes without permission</li>
              </ul>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">5. Athletic Information and Statistics</h2>
            <div className="space-y-4">
              <p>
                Athletes are responsible for the accuracy of their submitted statistics, achievements, and personal
                information. Statabase reserves the right to:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Verify submitted information through third-party sources</li>
                <li>Mark profiles as "verified" or "unverified" based on our verification process</li>
                <li>Remove or modify content that appears to be inaccurate or misleading</li>
                <li>Suspend accounts that repeatedly submit false information</li>
              </ul>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">6. Payment and Subscriptions</h2>
            <div className="space-y-4">
              <p>Certain features of the Service require payment. By purchasing a subscription, you agree to:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Pay all fees associated with your chosen plan</li>
                <li>Automatic renewal unless cancelled before the renewal date</li>
                <li>Our refund policy as outlined in our billing terms</li>
              </ul>
              <p>All payments are processed securely through Stripe. We do not store your payment information.</p>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">7. Privacy and Data Protection</h2>
            <p className="mb-4">
              Your privacy is important to us. Our collection and use of personal information is governed by our Privacy
              Policy, which is incorporated into these Terms by reference.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">8. Intellectual Property</h2>
            <div className="space-y-4">
              <p>
                The Service and its original content, features, and functionality are owned by Statabase and are
                protected by international copyright, trademark, patent, trade secret, and other intellectual property
                laws.
              </p>
              <p>
                You retain ownership of content you submit, but grant us a license to use, display, and distribute your
                content in connection with the Service.
              </p>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">9. Disclaimers and Limitation of Liability</h2>
            <div className="space-y-4">
              <p>The Service is provided "as is" without warranties of any kind. We do not guarantee:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Uninterrupted or error-free operation</li>
                <li>That the Service will meet your specific requirements</li>
                <li>The accuracy or reliability of any information obtained through the Service</li>
                <li>That recruitment opportunities will result from using the Service</li>
              </ul>
              <p>
                In no event shall Statabase be liable for any indirect, incidental, special, consequential, or punitive
                damages.
              </p>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">10. Termination</h2>
            <p className="mb-4">
              We may terminate or suspend your account and access to the Service immediately, without prior notice, for
              conduct that we believe violates these Terms or is harmful to other users, us, or third parties.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">11. Changes to Terms</h2>
            <p className="mb-4">
              We reserve the right to modify these Terms at any time. We will notify users of significant changes via
              email or through the Service. Your continued use of the Service after changes constitutes acceptance of
              the new Terms.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">12. Governing Law</h2>
            <p className="mb-4">
              These Terms shall be governed by and construed in accordance with the laws of the United States, without
              regard to its conflict of law provisions.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">13. Contact Information</h2>
            <p className="mb-4">If you have any questions about these Terms of Service, please contact us at:</p>
            <div className="bg-muted p-4 rounded-lg">
              <p className="font-medium">Statabase Support</p>
              <p>Email: support@statabase.com</p>
              <p>Website: www.statabase.com</p>
            </div>
          </section>

          <div className="border-t pt-8 mt-12">
            <p className="text-sm text-muted-foreground">
              By using Statabase, you acknowledge that you have read, understood, and agree to be bound by these Terms
              of Service.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
