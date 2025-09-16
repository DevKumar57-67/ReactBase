import { Header } from "@/components/Header"
import { Hero } from "@/components/Hero"
import { FeatureCard } from "@/components/FeatureCard"
import { Counter } from "@/components/Counter"
import { Zap, Shield, Smartphone, Code2, Palette, Settings } from "lucide-react"

// todo: remove mock functionality - feature data can be moved to real data source
const features = [
  {
    title: "Fast Performance",
    description: "Built with modern React patterns and optimized for speed and efficiency.",
    icon: Zap
  },
  {
    title: "Type Safe",
    description: "Written in TypeScript for better development experience and fewer runtime errors.",
    icon: Shield
  },
  {
    title: "Responsive Design",
    description: "Looks great on all devices with mobile-first responsive design principles.",
    icon: Smartphone
  },
  {
    title: "Modern Tooling",
    description: "Uses the latest React features, hooks, and development tools for productivity.",
    icon: Code2
  },
  {
    title: "Beautiful UI",
    description: "Clean, modern interface built with Tailwind CSS and shadcn/ui components.",
    icon: Palette
  },
  {
    title: "Customizable",
    description: "Easy to customize and extend with your own components and styling preferences.",
    icon: Settings
  }
]

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        
        <section className="w-full py-12 md:py-24 lg:py-32" id="features">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <h2 className="text-3xl font-semibold tracking-tighter sm:text-4xl md:text-5xl">
                  Features
                </h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Everything you need to build modern React applications with confidence.
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl items-center gap-6 py-12 lg:grid-cols-3 lg:gap-12">
              {features.map((feature, index) => (
                <FeatureCard
                  key={index}
                  title={feature.title}
                  description={feature.description}
                  icon={feature.icon}
                />
              ))}
            </div>
          </div>
        </section>

        <section className="w-full py-12 md:py-24 lg:py-32 bg-muted/30" id="about">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <h2 className="text-3xl font-semibold tracking-tighter sm:text-4xl md:text-5xl">
                  Interactive Demo
                </h2>
                <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Try out the interactive counter below to see React state management in action.
                </p>
              </div>
              <div className="w-full max-w-sm">
                <Counter />
              </div>
            </div>
          </div>
        </section>
      </main>
      
      <footer className="flex flex-col gap-2 sm:flex-row py-6 w-full shrink-0 items-center px-4 md:px-6 border-t">
        <p className="text-xs text-muted-foreground">
          © 2024 React App. Built with React and modern web technologies.
        </p>
        <nav className="sm:ml-auto flex gap-4 sm:gap-6">
          <a className="text-xs hover:underline underline-offset-4" href="#" data-testid="link-footer-terms">
            Terms of Service
          </a>
          <a className="text-xs hover:underline underline-offset-4" href="#" data-testid="link-footer-privacy">
            Privacy
          </a>
        </nav>
      </footer>
    </div>
  )
}