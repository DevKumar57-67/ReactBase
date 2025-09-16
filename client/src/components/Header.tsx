import { ThemeToggle } from "./ThemeToggle"

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center justify-between px-4">
        <div className="flex items-center space-x-2">
          <h1 className="text-xl font-semibold" data-testid="text-app-title">
            React App
          </h1>
        </div>
        
        <nav className="hidden md:flex items-center space-x-6 text-sm font-medium">
          <a 
            href="#home" 
            className="transition-colors hover:text-foreground/80 text-foreground"
            data-testid="link-nav-home"
          >
            Home
          </a>
          <a 
            href="#features" 
            className="transition-colors hover:text-foreground/80 text-muted-foreground"
            data-testid="link-nav-features"
          >
            Features
          </a>
          <a 
            href="#about" 
            className="transition-colors hover:text-foreground/80 text-muted-foreground"
            data-testid="link-nav-about"
          >
            About
          </a>
        </nav>

        <div className="flex items-center space-x-2">
          <ThemeToggle />
        </div>
      </div>
    </header>
  )
}