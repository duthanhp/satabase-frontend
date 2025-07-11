import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowRight } from "lucide-react"
import { PageHeader } from "@/components/page-header"

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-start overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="https://statabase.b-cdn.net/pexels-punttim-139762.jpg"
            alt="Baseball stadium aerial view"
            fill
            className="object-cover object-center"
            style={{ backgroundRepeat: "no-repeat" }}
            priority
          />
          <div className="absolute inset-0 bg-black/65" />
        </div>

        {/* Content */}
        <div className="relative z-10 container">
          <div className="max-w-[35rem]">
            <PageHeader
              className="mb-6 text-5xl md:text-6xl lg:text-7xl"
              style={{
                fontSize: "clamp(3.5rem, 8vw, 5rem)",
                lineHeight: "3.5rem",
              }}
            >
              Get Verified,
              <br />
              Get Recruited
            </PageHeader>

            <p className="text-base text-white/90 mb-8 leading-relaxed">
              Join the only college athlete talent database verified by college coaches. From showcases and camps to
              development and recruitment guidance, Statabase will take you through the full process helping you reach
              your college goals.
            </p>

            <div className="space-y-4">
              <p className="text-white font-medium">Sign up for early access as a:</p>
              <div className="flex flex-wrap gap-3">
                <Link href="/signup?type=athlete">
                  <Button variant="secondary" size="lg">
                    Athlete
                  </Button>
                </Link>
                <Link href="/signup?type=recruiter">
                  <Button variant="accent" size="lg">
                    Coach
                  </Button>
                </Link>
                <Link href="/signup?type=recruiter">
                  <Button variant="accent" size="lg">
                    Scout
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* For Athletes Section */}
      <section className="bg-gradient-to-b from-[#002A5C] to-black py-20">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="mb-4">
                <Image
                  src="https://statabase.b-cdn.net/red%20dashes%20accent.svg"
                  alt="Red dashes accent"
                  width={65}
                  height={8}
                  className="mb-2"
                />
                <span className="text-white text-sm font-medium uppercase tracking-wider">For Athletes</span>
              </div>

              <h2 className="text-4xl md:text-5xl font-owners font-normal text-white mb-6">Level the playing field</h2>

              <p className="text-white/90 text-base leading-relaxed mb-8">
                Corporate-driven youth sports have priced out countless athletes, leaving families stressed and talent
                overlooked. Without access to costly showcases, many players miss their shot at being seen by college
                recruiters. We're here to change every athlete's story.
              </p>

              <Link href="/signup?type=athlete">
                <Button variant="secondary" size="lg" className="group">
                  Sign up now
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </div>

            <div className="relative flex justify-center">
              <div className="w-full">
                <Image
                  src="https://statabase.b-cdn.net/baseball-accent-imgs2.svg"
                  alt="Baseball accent illustration"
                  width={400}
                  height={400}
                  className="w-full h-auto"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How Statabase Works Section */}
      <section className="bg-background py-20">
        <div className="container">
          <div className="bg-[#002A5C] rounded-[3rem] p-8 md:p-12">
            <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-16 gap-6">
              <div className="flex-1">
                <h2 className="text-4xl md:text-5xl font-owners font-normal text-white mb-4">How Statabase works</h2>
                <p className="text-white/80 text-base">Your path to college recruitment starts here</p>
              </div>
              <div className="w-full md:w-auto">
                <Link href="/signup">
                  <Button variant="secondary" className="w-full md:w-auto group">
                    Claim my free account
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-0 md:gap-8">
              {/* Step 01 */}
              <div className="space-y-6 pb-8 md:pb-0 border-b md:border-b-0 md:border-r border-white/20 md:pr-8">
                <div
                  className="text-[5rem] font-normal text-white"
                  style={{ fontFamily: '"new-science-mono", sans-serif' }}
                >
                  01
                </div>
                <div>
                  <h3 className="text-2xl font-owners font-normal text-white mb-4">Create a Standout Profile</h3>
                  <p className="text-white/80 leading-relaxed text-base">
                    Build a free digital profile showcasing stats, video highlights, and season updates. Add verified
                    metrics like pitch speed, batting average, and more to stand out.
                  </p>
                </div>
              </div>

              {/* Step 02 */}
              <div className="space-y-6 py-8 md:py-0 border-b md:border-b-0 md:border-r border-white/20 md:px-8">
                <div
                  className="text-[5rem] font-normal text-white"
                  style={{ fontFamily: '"new-science-mono", sans-serif' }}
                >
                  02
                </div>
                <div>
                  <h3 className="text-2xl font-owners font-normal text-white mb-4">Attend Statabase Showcases</h3>
                  <p className="text-white/80 leading-relaxed text-base">
                    Compete in affordable regional events where college coaches verify your stats live. These metrics become trusted data points in your profile, visible to hundreds of programs.
                  </p>
                </div>
              </div>

              {/* Step 03 */}
              <div className="space-y-6 pt-8 md:pt-0 md:pl-8">
                <div
                  className="text-[5rem] font-normal text-white"
                  style={{ fontFamily: '"new-science-mono", sans-serif' }}
                >
                  03
                </div>
                <div>
                  <h3 className="text-2xl font-owners font-normal text-white mb-4">Get Recruiter Guidance</h3>
                  <p className="text-white/80 leading-relaxed text-base">
                    Our experts help you navigate the recruitment process, from targeting the right schools to securing invites for camps and workouts.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Showcase Event Section */}
      <section className="relative py-20 overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="https://statabase.b-cdn.net/Statabasebg2.png"
            alt="Baseball game action"
            fill
            className="object-cover object-center"
            style={{ backgroundRepeat: "no-repeat" }}
          />
          <div className="absolute inset-0 bg-black/65" />
        </div>

        {/* Content */}
        <div className="relative z-10 container text-center">
          <Badge className="bg-[#EA2B1F] text-white mb-6 px-4 py-2 text-sm font-medium">GET VERIFIED</Badge>

          <h2 className="text-4xl md:text-5xl font-owners font-normal text-white mb-4">
            Join our next Showcase
            <br />
            on July 10th
          </h2>

          <p className="text-white/90 text-base mb-8">USA Stadium, 4351 Babe Howard Blvd, Millington, TN at 9AM</p>

          <Link href="/pricing">
            <Button variant="secondary" size="lg" yclassName="group">
              Reserve your spot
              <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </div>
      </section>

      {/* For Scouts & Coaches Section */}
      <section className="bg-black py-20">
        <div className="container">
          <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-16 gap-6">
            <div className="flex-1">
              <div className="mb-4">
                <Image
                  src="https://statabase.b-cdn.net/red%20dashes%20accent.svg"
                  alt="Red dashes accent"
                  width={65}
                  height={8}
                  className="mb-2"
                />
                <span className="text-white text-sm font-medium uppercase tracking-wider">For Scouts & Coaches</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-owners font-normal text-white mb-4">
                Why top recruiters use Statabase
              </h2>
            </div>
            <div className="w-full md:w-auto md:text-right">
              <Link href="/signup?type=recruiter">
                <Button
                  variant="secondary"
                  className="w-full md:w-auto group mb-2"
                >
                  Sign up
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <p className="text-white/60 text-base">Recruiter Accounts are free forever</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Verified Data */}
            <div className="space-y-4">
              <h3 className="text-2xl font-owners font-normal text-white">Verified Data, Zero Guesswork</h3>
              <p className="text-white/80 leading-relaxed text-base">
                Unlike profiles on recruiting websites and social media showcases, so you know they're accurate. No more
                chasing unverified stats or missing hidden gems.
              </p>
            </div>

            {/* Build Stronger Teams */}
            <div className="space-y-4">
              <h3 className="text-2xl font-owners font-normal text-white">Build Stronger Teams Faster</h3>
              <p className="text-white/80 leading-relaxed text-base">
                Access a searchable database of prospects updated regularly. Filter athletes by position, metrics, and
                region — or attend a showcase yourself.
              </p>
            </div>

            {/* Fee-Free Forever */}
            <div className="space-y-4">
              <h3 className="text-2xl font-owners font-normal text-white">Fee-Free Forever</h3>
              <p className="text-white/80 leading-relaxed text-base">
                Unlike the other recruiting websites, when you sign up, you will have permanent access as long as you
                stay associated with a college or professional team.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Team Section */}
      <section className="bg-gradient-to-b from-black to-[#002A5C] py-20">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="mb-4">
                <Image
                  src="https://statabase.b-cdn.net/red%20dashes%20accent.svg"
                  alt="Red dashes accent"
                  width={65}
                  height={8}
                  className="mb-2"
                />
                <span className="text-white text-sm font-medium uppercase tracking-wider">Our Team</span>
              </div>

              <h2 className="text-4xl md:text-5xl font-owners font-normal text-white mb-6">Changing the game</h2>

              <p className="text-white/90 text-base leading-relaxed">
                For over 30 years, our founder, former athletes, and scouts—have witnessed firsthand how youth sports
                shifted from nurturing talent to prioritizing profit. Skyrocketing costs have sidelined countless
                athletes, burdening families and erasing opportunities for exposure to college recruiters and scouts.
                This all-out assault on youth sports for financial gain from corporate-type minds, many of whom have
                never played the sport at a high level, has forced our hand. We have created to rewrite the game and
                level the playing field.
              </p>
            </div>

            <div className="relative">
              <div className="aspect-[4/3] relative rounded-lg overflow-hidden">
                <Image
                  src="https://statabase.b-cdn.net/IMG_9833.jpeg"
                  alt="Baseball team and coaches"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
