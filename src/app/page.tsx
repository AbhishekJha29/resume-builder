import TerimalOverlay from "@/components/TerimalOverlay"
import { Button } from "@/components/ui/button"
import UserPrograms from "@/components/UserPrograms"
import { ArrowRightIcon } from "lucide-react"
import Link from "next/link"

const Homepage = () => {
  return (
    <div className="flex flex-col min-h-screen text-foreground overflow-hidden">
      <section className="relative z-10 py-24 flex-grow">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative">

            {/* Decorative border */}
            <div className="absolute -top-10 left-0 w-40 h-40 border-l-2 border-t-2 border-border" />

            {/* LEFT CONTENT */}
            <div className="lg:col-span-7 space-y-8 relative">
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight">
                <div><span>Transform</span></div>
                <div><span className="text-primary">Your Body</span></div>
                <div className="pt-2"><span>With Advanced</span></div>
                <div className="pt-2">
                  <span>AI </span>
                  <span className="text-primary">Technology</span>
                </div>
              </h1>

              <div className="h-px w-full bg-gradient-to-r from-primary via-secondary to-primary opacity-50" />

              <p className="text-xl text-muted-foreground w-2/3">
                Talk to our AI assistant and get personalized diet plans and workout routines
                designed just for you
              </p>

              {/* STATS */}
              <div className="flex items-center gap-10 py-6 font-mono">
                <div className="flex flex-col">
                  <div className="text-2xl text-primary">500+</div>
                  <div className="text-xs uppercase tracking-wider">Active Users</div>
                </div>

                <div className="h-12 w-px bg-border" />

                <div className="flex flex-col">
                  <div className="text-2xl text-primary">3min</div>
                  <div className="text-xs uppercase tracking-wider">Generation</div>
                </div>

                <div className="h-12 w-px bg-border" />

                <div className="flex flex-col">
                  <div className="text-2xl text-primary">100%</div>
                  <div className="text-xs uppercase tracking-wider">Personalized</div>
                </div>
              </div>

              {/* CTA */}
              <Button
                size="lg"
                asChild
                className="bg-primary text-primary-foreground px-8 py-6 text-lg font-medium"
              >
                <Link href="/generate-program" className="flex items-center font-mono">
                  Build Your Program
                  <ArrowRightIcon className="ml-2 size-5" />
                </Link>
              </Button>
            </div>

            {/* RIGHT IMAGE */}
            <div className="lg:col-span-5 relative">
              <div className="absolute -inset-4 pointer-events-none">
                <div className="absolute top-0 left-0 w-16 h-16 border-l-2 border-t-2 border-border" />
                <div className="absolute top-0 right-0 w-16 h-16 border-r-2 border-t-2 border-border" />
                <div className="absolute bottom-0 left-0 w-16 h-16 border-l-2 border-b-2 border-border" />
                <div className="absolute bottom-0 right-0 w-16 h-16 border-r-2 border-b-2 border-border" />
              </div>

              <div className="relative aspect-square max-w-lg mx-auto">
                <div className="relative overflow-hidden rounded-lg bg-cyber-black">
                  <img
                    src="/assets/hero-ai3.png"
                    alt="AI Fitness Coach"
                    className="w-full h-full object-cover"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
                </div>

                <TerimalOverlay/>
              </div>
            </div>

          </div>
        </div>
      </section>

      <UserPrograms/>
    </div>
  )
}

export default Homepage
