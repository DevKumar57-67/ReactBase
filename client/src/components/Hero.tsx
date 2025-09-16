import { Button } from "@/components/ui/button"
import { ArrowRight, Code2 } from "lucide-react"

export function Hero() {
  return (
    <section className="w-full py-12 md:py-24 lg:py-32 xl:py-48" id="home">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center space-y-4 text-center">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">
              Modern React Development
            </div>
            <h1 className="text-3xl font-semibold tracking-tighter sm:text-4xl md:text-5xl lg:text-6xl/none">
              Build Amazing Web Applications
            </h1>
            <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl">
              A clean, modern React.js application showcasing best practices, responsive design, 
              and interactive components for modern web development.
            </p>
          </div>
          <div className="space-x-4">
            <Button 
              className="inline-flex h-9 items-center justify-center gap-2"
              data-testid="button-get-started"
              onClick={() => console.log('Get Started clicked')}
            >
              <Code2 className="h-4 w-4" />
              Get Started
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button 
              variant="outline" 
              data-testid="button-learn-more"
              onClick={() => console.log('Learn More clicked')}
            >
              Learn More
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}