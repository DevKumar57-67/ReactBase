import { ThemeToggle } from '../ThemeToggle'
import { ThemeProvider } from '../ThemeProvider'

export default function ThemeToggleExample() {
  return (
    <ThemeProvider defaultTheme="light">
      <div className="p-4 bg-background text-foreground">
        <div className="flex items-center gap-4">
          <span>Toggle theme:</span>
          <ThemeToggle />
        </div>
      </div>
    </ThemeProvider>
  )
}