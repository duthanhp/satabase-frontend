# Statabase - Baseball Athlete Database

A Next.js application for managing baseball athlete profiles, statistics, and showcases.

## Features

- **Athlete Profiles**: Comprehensive player information including stats, videos, and contact details
- **Showcase Management**: Event registration and athlete discovery
- **Membership Tiers**: Tiered access to premium features
- **Secure Authentication**: JWT-based authentication with role-based access
- **Payment Integration**: Stripe integration for membership purchases
- **Responsive Design**: Mobile-first design with Tailwind CSS

## Tech Stack

- **Frontend**: Next.js 14, React, TypeScript, Tailwind CSS
- **Backend**: Strapi CMS (headless)
- **Database**: PostgreSQL (via Strapi)
- **Authentication**: Strapi Auth with JWT
- **Payments**: Stripe
- **Deployment**: Vercel

## Environment Variables

### Required Environment Variables

\`\`\`bash
# Strapi Configuration
NEXT_PUBLIC_STRAPI_URL=https://your-strapi-instance.com
STRAPI_API_TOKEN=your-strapi-api-token

# Stripe Configuration
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_live_...
STRIPE_SECRET_KEY=sk_live_...
STRIPE_WEBHOOK_SECRET=whsec_...
\`\`\`

### Security Notes

- Never expose `STRAPI_API_TOKEN` or `STRIPE_SECRET_KEY` to the client
- Use `NEXT_PUBLIC_` prefix only for client-safe variables
- Webhook secrets should be kept secure and rotated regularly

## Getting Started

1. **Clone the repository**
   \`\`\`bash
   git clone <repository-url>
   cd statabase-website
   \`\`\`

2. **Install dependencies**
   \`\`\`bash
   npm install
   \`\`\`

3. **Set up environment variables**
   \`\`\`bash
   cp .env.example .env.local
   # Edit .env.local with your actual values
   \`\`\`

4. **Run the development server**
   \`\`\`bash
   npm run dev
   \`\`\`

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Project Structure

\`\`\`
├── app/                    # Next.js App Router pages
│   ├── api/               # API routes
│   ├── athlete/           # Athlete dashboard
│   ├── baseball/          # Athlete search and profiles
│   └── showcase/          # Showcase pages
├── components/            # Reusable React components
├── lib/                   # Utility functions and configurations
│   ├── constants/         # Environment-specific constants
│   └── strapi/           # Strapi API functions
└── types/                # TypeScript type definitions
\`\`\`

## Key Features

### Authentication & Authorization
- Role-based access (Athletes, Recruiters, Admins)
- Secure JWT token management
- Protected routes and API endpoints

### Athlete Dashboard
- Profile management
- Statistics tracking (hitting, fielding, pitching)
- Video uploads (premium feature)
- Membership-based feature access

### Payment System
- Stripe integration for secure payments
- Webhook handling for payment confirmations
- Automatic membership tier updates

### Performance Optimizations
- Server-side rendering with Next.js
- Optimized API calls with request deduplication
- Efficient state management
- Minimal client-side JavaScript

## Deployment

### Vercel Deployment
1. Connect your repository to Vercel
2. Configure environment variables in Vercel dashboard
3. Deploy automatically on push to main branch

### Environment Setup
- **Production**: Use live Stripe keys and production Strapi instance
- **Staging**: Use test Stripe keys and staging Strapi instance
- **Development**: Use local/development configurations

## Contributing

1. Create a feature branch from `main`
2. Make your changes
3. Test thoroughly
4. Submit a pull request

## Support

For technical support or questions, please contact the development team.

## License

This project is proprietary and confidential.
