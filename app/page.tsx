import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import Navigation from "@/components/navigation"
import Link from "next/dist/client/link"
import { Smartphone } from "lucide-react"


export default function Home() {

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <Navigation />

      {/* Hero Section */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-5 gap-16 items-center">
            <div className="md:col-span-2">
              <h2 className="text-4xl md:text-5xl font-extrabold mb-6 leading-tight text-gray-900">
                Elevate Your Training Business
              </h2>

              <p className="text-lg md:text-xl mb-8 text-gray-600 leading-relaxed">
                The ultimate platform designed specifically for personal trainers and fitness coaches to grow their
                client base, streamline operations, and maximize their earning potential.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="https://app.bestrep.co.za/register" target="_blank" rel="noopener noreferrer">
                  <Button size="lg" className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3">
                    Start On Web
                  </Button>
                </Link>
                <Link href="/#mobile-section" target="_blank" rel="noopener noreferrer">
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-gray-300 text-gray-700 hover:bg-gray-50 px-8 py-3 bg-transparent"
                  >
                    Start On Mobile
                  </Button>
                </Link>
              </div>
            </div>

            <div className="relative md:col-span-3">

              <Image
                src="images/hero2.png"
                alt="Best Rep fitness app interface showing dashboard, workout tracking, and client management"
                width={1500}
                height={800}
                className="object-cover w-full h-full"
              />

            </div>
          </div>
        </div>
      </section>


      {/* Features Section */}
      <section id="features" className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Everything You Need as a Trainer</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Best Rep provides comprehensive tools specifically designed for personal trainers and fitness coaches to
              manage their business, connect with clients, and grow their revenue.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-16 items-center mb-20">
            <div>
              <h3 className="text-3xl font-bold text-gray-900 mb-6">Client Management Made Simple</h3>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="h-8 w-8 rounded-full bg-orange-500 flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-white text-sm font-bold">✓</span>
                  </div>
                  <div>
                    <h4 className="text-xl font-semibold text-gray-900 mb-2">Centralized Client Dashboard</h4>
                    <p className="text-gray-600">
                      Keep track of all your clients, their progress, workout plans, fitness goals, and more in one centralized dashboard. Never lose track of important client information again.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="h-8 w-8 rounded-full bg-orange-500 flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-white text-sm font-bold">✓</span>
                  </div>
                  <div>
                    <h4 className="text-xl font-semibold text-gray-900 mb-2">Progress Tracking & Analytics</h4>
                    <p className="text-gray-600">
                      Monitor your clients' fitness journey with detailed progress tracking,
                      and performance metrics that help you adjust training programs for optimal results.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="h-8 w-8 rounded-full bg-orange-500 flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-white text-sm font-bold">✓</span>
                  </div>
                  <div>
                    <h4 className="text-xl font-semibold text-gray-900 mb-2">Custom Workout Builder</h4>
                    <p className="text-gray-600">
                      Create personalized workout plans and
                      customizable templates that save you hours of planning time.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative">
              <Image
                src="/images/client_section.png"
                alt="Personal trainer working with client using app"
                width={1200}
                height={800}
                className="rounded-lg shadow-xl"
              />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="order-2 md:order-1 relative">
              <Image
                src="/images/Elevate.png"
                alt="Professional trainer profile and program creation interface"
                width={1200}
                height={800}
                className="rounded-lg shadow-xl"
              />
            </div>
            <div className="order-1 md:order-2">
              <h3 className="text-3xl font-bold text-gray-900 mb-6">Grow Your Business</h3>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="h-8 w-8 rounded-full bg-orange-500 flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-white text-sm font-bold">✓</span>
                  </div>
                  <div>
                    <h4 className="text-xl font-semibold text-gray-900 mb-2">Effortless Scheduling System</h4>
                    <p className="text-gray-600">
                      Save hours every week with automated scheduling that handles bookings, and cancellations, No mo excel spreadsheets or manual tracking required.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="h-8 w-8 rounded-full bg-orange-500 flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-white text-sm font-bold">✓</span>
                  </div>
                  <div>
                    <h4 className="text-xl font-semibold text-gray-900 mb-2">Professional Program Creation</h4>
                    <p className="text-gray-600">
                      Create stunning, professional workout programs and training plans that showcase your expertise.
                      and Assign them to clients with just a few clicks. Impress clients with detailed, customized programs that demonstrate your value as a trainer.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="h-8 w-8 rounded-full bg-orange-500 flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-white text-sm font-bold">✓</span>
                  </div>
                  <div>
                    <h4 className="text-xl font-semibold text-gray-900 mb-2">Professional Trainer Profile</h4>
                    <p className="text-gray-600">
                      Build credibility with a polished, professional profile that highlights your certifications,
                      specialties, and training philosophy. Stand out from the competition and attract quality clients.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">How Best Rep Works for Trainers</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Getting started is simple. Follow these three steps to transform your personal training business.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="text-center p-8 border-2 hover:border-orange-500 transition-colors">
              <CardContent className="pt-6">
                <div className="w-16 h-16 bg-orange-500 rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="text-white text-2xl font-bold">1</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Create Your Profile</h3>
                <p className="text-gray-600 mb-6">
                  Register your account and set up your professional trainer profile.
                </p>
                <Image
                  src="/images/profile.jpg"
                  alt="Trainer profile setup interface"
                  width={300}
                  height={200}
                  className="rounded-lg mx-auto"
                />
              </CardContent>
            </Card>

            <Card className="text-center p-8 border-2 hover:border-orange-500 transition-colors">
              <CardContent className="pt-6">
                <div className="w-16 h-16 bg-orange-500 rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="text-white text-2xl font-bold">2</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Connect with Clients</h3>
                <p className="text-gray-600 mb-6">
                  Invite your existing clients through email or share your profile link to attract new clients. Manage your existing clients with our comprehensive client management tools, scheduling system, and communication features.
                </p>
                <Image
                  src="/images/New User.png"
                  alt="Trainer connecting with clients"
                  width={300}
                  height={200}
                  className="rounded-lg mx-auto"
                />
              </CardContent>
            </Card>

            <Card className="text-center p-8 border-2 hover:border-orange-500 transition-colors">
              <CardContent className="pt-6">
                <div className="w-16 h-16 bg-orange-500 rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="text-white text-2xl font-bold">3</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Scale Your Business</h3>
                <p className="text-gray-600 mb-6">
                  Use our analytics and business tools to track your growth, optimize your services, and scale your
                  personal training business to new heights with data-driven insights.
                </p>
                <Image
                  src="/images/graph.png"
                  alt="Business growth analytics for trainers"
                  width={300}
                  height={200}
                  className="rounded-lg mx-auto"
                />
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Download App Section */}
      <section id="mobile-section" className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="mb-8">
            <div className="w-20 h-20 bg-orange-500 rounded-full flex items-center justify-center mx-auto mb-6">
              <Smartphone className="w-10 h-10 text-white" />
            </div>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Download Best Rep Today</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Get the Best Rep mobile app and take your training business with you wherever you go. Available now on
              Android.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <div className="flex flex-col items-center">
              <p className="text-lg font-semibold text-gray-900 mb-4">Available on Android</p>
              <a href="https://play.google.com/store/apps/details?id=com.bestrep.coach&pcampaignid=web_share" target="_blank" rel="noopener noreferrer" className="inline-block">
                <div className="bg-black text-white px-6 py-3 rounded-lg flex items-center gap-3 hover:bg-gray-800 transition-colors">
                  <svg width="64px" height="64px" viewBox="0 0 960 960" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M629.816 562.299C541.126 473.91 530.44 493.685 632.812 410.289C742.674 488.691 763.349 464.421 629.816 562.299Z" fill="white" />
                    <path d="M531.639 463.122C256.782 200.251 271.963 188.066 592.163 384.121C595.06 387.117 606.645 389.614 601.352 394.708C577.981 417.279 555.309 439.951 531.639 463.122Z" fill="white" />
                    <path d="M338.578 701.226C398.004 635.209 463.722 573.985 525.345 509.666C530.239 504.672 532.136 504.572 536.83 509.366C558.603 531.438 580.376 553.611 602.149 575.783C536.431 633.71 436.656 681.351 346.868 703.124C343.172 702.225 340.875 701.725 338.578 701.226Z" fill="white" />
                    <path d="M310.314 691.039C298.529 701.226 289.141 663.274 291.638 656.881C288.542 629.016 259.877 202.35 317.106 289.441C373.935 347.069 431.163 404.197 488.192 461.626C492.587 469.815 513.56 478.504 505.97 488.093C439.253 554.21 372.736 620.827 310.314 691.039Z" fill="white" />
                    <path d="M592.163 384.121C271.963 188.066 256.782 200.251 531.639 463.123C555.309 439.952 577.881 417.28 601.351 394.708C606.645 389.515 595.059 387.018 592.163 384.121ZM602.15 575.782C580.378 553.709 558.605 531.437 536.832 509.365C532.138 504.571 530.24 504.771 525.346 509.664C463.723 573.984 398.006 635.208 338.58 701.225C340.877 701.724 343.174 702.224 346.869 703.023C436.657 681.35 536.432 633.61 602.15 575.782ZM632.812 410.289C530.44 493.684 541.127 473.909 629.816 562.299C763.349 464.421 742.675 488.691 632.812 410.289ZM317.107 289.44C259.878 202.349 288.542 628.915 291.639 656.88C289.242 663.272 298.63 701.225 310.315 691.038C372.737 620.825 439.154 554.209 505.971 488.191C513.561 478.503 492.587 469.914 488.193 461.724C431.164 404.296 373.936 347.068 317.107 289.44ZM593.062 873.31C214.335 904.371 55.234 834.458 88.7921 425.769C89.9906 245.095 135.034 90.1888 344.472 87.2924C773.436 57.7294 905.671 114.658 870.016 572.386C856.732 756.756 794.11 872.211 593.062 873.31Z" fill="#000000" />
                  </svg>
                  <div className="text-left">
                    <div className="text-xs">GET IT ON</div>
                    <div className="text-lg font-semibold">Google Play</div>
                  </div>
                </div>
              </a>
            </div>

            <div className="text-gray-400 text-sm">
              <p>iOS version coming soon!</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-900">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">Ready to Transform Your Business?</h2>
          <p className="text-xl text-gray-300 mb-8">
            Start your journey to a more successful, organized, and profitable training career today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="https://app.bestrep.co.za/register" target="_blank" rel="noopener noreferrer">
              <Button size="lg" className="bg-orange-500 hover:bg-orange-600 text-white px-12 py-4 text-lg">
                Start Your Free Trial
              </Button>
            </Link>
          </div>
          <p className="text-gray-400 mt-6">No credit card required • 30-day free trial • Cancel anytime</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white py-12">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="relative h-8 w-8 bg-white rounded-full flex items-center justify-center p-1">
                  <Image
                    src="/images/best-rep-logo.png"
                    alt="Best Rep Logo"
                    width={24}
                    height={24}
                    className="object-contain"
                  />
                </div>
                <span className="text-xl font-bold">Best Rep</span>
              </div>
              <p className="text-gray-400">
                Empowering personal trainers and fitness coaches to build better businesses and serve their clients more
                effectively.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">For Trainers</h4>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <a href="#" className="hover:text-white">
                    Client Management
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Scheduling Tools
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Business Analytics
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Client Discovery
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <a href="#" className="hover:text-white">
                    Help Center
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Contact Us
                  </a>
                </li>
                {/*<li>
                  <a href="#" className="hover:text-white">
                    Trainer Community
                  </a>
                </li>*/}
                <li>
                  <a href="https://blog.bestrep.co.za" className="hover:text-white">
                    Training Resources
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <a href="#" className="hover:text-white">
                    About
                  </a>
                </li>
                <li>
                  <a href="https://blog.bestrep.co.za" className="hover:text-white">
                    Blog
                  </a>
                </li>
                {/* <li>
                  <a href="#" className="hover:text-white">
                    Careers
                  </a>
                </li>*/}
                <li>
                  <a href="https://app.bestrep.co.za/privacy-policy" className="hover:text-white">
                    Privacy
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>© {new Date().getFullYear()} Best Rep. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
