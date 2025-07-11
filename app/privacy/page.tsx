import { PageHeader } from "@/components/page-header"

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-background">
      <PageHeader title="Privacy Policy" description="How we collect, use, and protect your personal information" />

      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="prose prose-gray max-w-none">
          <p className="text-sm text-muted-foreground mb-8">
            Last updated:{" "}
            {new Date().toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </p>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">1. Information We Collect</h2>

            <h3 className="text-xl font-medium mb-3">Personal Information</h3>
            <p className="mb-4">When you create an account or use our services, we may collect:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1">
              <li>Name, email address, and contact information</li>
              <li>Date of birth and graduation year</li>
              <li>School and academic information (GPA, test scores)</li>
              <li>Athletic statistics and performance data</li>
              <li>Profile photos and videos</li>
              <li>Social media links and biographical information</li>
            </ul>

            <h3 className="text-xl font-medium mb-3">Usage Information</h3>
            <p className="mb-4">We automatically collect information about how you use our platform:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1">
              <li>Pages visited and features used</li>
              <li>Time spent on the platform</li>
              <li>Device information and browser type</li>
              <li>IP address and location data</li>
              <li>Cookies and similar tracking technologies</li>
            </ul>

            <h3 className="text-xl font-medium mb-3">Payment Information</h3>
            <p className="mb-4">
              Payment processing is handled by Stripe. We do not store your full credit card information. Stripe may
              collect and process payment data according to their privacy policy.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">2. How We Use Your Information</h2>
            <p className="mb-4">We use your information to:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1">
              <li>Provide and maintain our baseball recruiting platform</li>
              <li>Create and manage your athlete or recruiter profile</li>
              <li>Connect athletes with college recruiters</li>
              <li>Process payments and manage subscriptions</li>
              <li>Send important updates about your account</li>
              <li>Improve our services and develop new features</li>
              <li>Ensure platform security and prevent fraud</li>
              <li>Comply with legal obligations</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">3. Information Sharing</h2>

            <h3 className="text-xl font-medium mb-3">With Recruiters</h3>
            <p className="mb-4">
              Athletes' profile information, statistics, and videos may be visible to verified college recruiters based
              on the athlete's membership level and privacy settings.
            </p>

            <h3 className="text-xl font-medium mb-3">Service Providers</h3>
            <p className="mb-4">
              We may share information with trusted third parties who help us operate our platform:
            </p>
            <ul className="list-disc pl-6 mb-4 space-y-1">
              <li>Stripe for payment processing</li>
              <li>Strapi for content management</li>
              <li>Vercel for hosting and deployment</li>
              <li>Analytics providers for usage insights</li>
            </ul>

            <h3 className="text-xl font-medium mb-3">Legal Requirements</h3>
            <p className="mb-4">
              We may disclose information when required by law, to protect our rights, or to ensure user safety.
            </p>

            <h3 className="text-xl font-medium mb-3">Business Transfers</h3>
            <p className="mb-4">
              In the event of a merger, acquisition, or sale of assets, user information may be transferred as part of
              the business transaction.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">4. Data Security</h2>
            <p className="mb-4">We implement appropriate security measures to protect your personal information:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1">
              <li>Encryption of data in transit and at rest</li>
              <li>Secure authentication and access controls</li>
              <li>Regular security audits and updates</li>
              <li>Limited access to personal information by employees</li>
            </ul>
            <p className="mb-4">
              However, no method of transmission over the internet is 100% secure. We cannot guarantee absolute security
              of your information.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">5. Your Privacy Rights</h2>

            <h3 className="text-xl font-medium mb-3">Access and Control</h3>
            <p className="mb-4">You have the right to:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1">
              <li>Access and review your personal information</li>
              <li>Update or correct inaccurate information</li>
              <li>Delete your account and associated data</li>
              <li>Control who can view your profile information</li>
              <li>Opt out of marketing communications</li>
            </ul>

            <h3 className="text-xl font-medium mb-3">California Privacy Rights</h3>
            <p className="mb-4">
              California residents have additional rights under the California Consumer Privacy Act (CCPA), including
              the right to know what personal information is collected and the right to delete personal information.
            </p>

            <h3 className="text-xl font-medium mb-3">European Privacy Rights</h3>
            <p className="mb-4">
              If you are in the European Union, you have rights under the General Data Protection Regulation (GDPR),
              including the right to access, rectify, erase, and port your data.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">6. Cookies and Tracking</h2>
            <p className="mb-4">We use cookies and similar technologies to enhance your experience:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1">
              <li>
                <strong>Essential Cookies:</strong> Required for basic platform functionality
              </li>
              <li>
                <strong>Authentication Cookies:</strong> Keep you logged in securely
              </li>
              <li>
                <strong>Analytics Cookies:</strong> Help us understand how you use our platform
              </li>
              <li>
                <strong>Preference Cookies:</strong> Remember your settings and preferences
              </li>
            </ul>
            <p className="mb-4">
              You can control cookies through your browser settings, but disabling certain cookies may affect platform
              functionality.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">7. Children's Privacy</h2>
            <p className="mb-4">
              Our platform is designed for high school and college-age athletes. We do not knowingly collect personal
              information from children under 13. If we become aware that we have collected information from a child
              under 13, we will take steps to delete such information.
            </p>
            <p className="mb-4">
              For users between 13 and 18, we recommend parental involvement in account creation and management.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">8. International Data Transfers</h2>
            <p className="mb-4">
              Your information may be transferred to and processed in countries other than your own. We ensure
              appropriate safeguards are in place to protect your information during such transfers.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">9. Data Retention</h2>
            <p className="mb-4">
              We retain your personal information for as long as necessary to provide our services and comply with legal
              obligations. When you delete your account, we will delete or anonymize your personal information, except
              where we are required to retain it by law.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">10. Third-Party Links</h2>
            <p className="mb-4">
              Our platform may contain links to third-party websites or services. We are not responsible for the privacy
              practices of these third parties. We encourage you to review their privacy policies before providing any
              personal information.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">11. Changes to This Policy</h2>
            <p className="mb-4">
              We may update this Privacy Policy from time to time. We will notify you of any material changes by posting
              the new policy on this page and updating the "Last updated" date. Your continued use of our platform after
              changes become effective constitutes acceptance of the updated policy.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">12. Contact Us</h2>
            <p className="mb-4">
              If you have questions about this Privacy Policy or how we handle your personal information, please contact
              us:
            </p>
            <div className="bg-muted p-4 rounded-lg">
              <p className="mb-2">
                <strong>Email:</strong> privacy@statabase.com
              </p>
              <p className="mb-2">
                <strong>Support:</strong> support@statabase.com
              </p>
              <p>
                <strong>Address:</strong> [Your Business Address]
              </p>
            </div>
          </section>

          <div className="border-t pt-6 mt-8">
            <p className="text-sm text-muted-foreground">
              This Privacy Policy is effective as of the date listed above and applies to all users of the Statabase
              platform.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
