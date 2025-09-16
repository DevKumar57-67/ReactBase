import { ThemeProvider } from '../ThemeProvider'
import { Button } from "@/components/ui/button"

export default function ThemeProviderExample() {
  return (
    <ThemeProvider defaultTheme="light">
      <div className="p-4 bg-background text-foreground">
        <h2 className="text-lg font-semibold mb-2">Theme Provider Example</h2>
        <p className="text-muted-foreground">
          This component provides theme context for the entire application.
        </p>
        <Button className="mt-2">Sample Button</Button>
      </div>
    </ThemeProvider>
  )
}