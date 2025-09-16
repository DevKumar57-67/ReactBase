import { Header } from '../Header'
import { ThemeProvider } from '../ThemeProvider'

export default function HeaderExample() {
  return (
    <ThemeProvider defaultTheme="light">
      <div className="min-h-[200px] bg-background">
        <Header />
        <div className="p-4">
          <p className="text-muted-foreground">Header component with navigation and theme toggle</p>
        </div>
      </div>
    </ThemeProvider>
  )
}