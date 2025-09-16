import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Minus, Plus, RotateCcw } from "lucide-react"

export function Counter() {
  const [count, setCount] = useState(0)

  const increment = () => {
    setCount(prev => prev + 1)
    console.log('Counter incremented to:', count + 1)
  }

  const decrement = () => {
    setCount(prev => prev - 1)
    console.log('Counter decremented to:', count - 1)
  }

  const reset = () => {
    setCount(0)
    console.log('Counter reset to 0')
  }

  return (
    <Card className="w-full max-w-sm mx-auto">
      <CardHeader className="text-center">
        <CardTitle>Interactive Counter</CardTitle>
        <CardDescription>
          Demonstrating React state management
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="text-center">
          <div className="text-4xl font-bold text-primary" data-testid="text-counter-value">
            {count}
          </div>
        </div>
        <div className="flex items-center justify-center gap-2">
          <Button
            variant="outline"
            size="icon"
            onClick={decrement}
            data-testid="button-counter-decrement"
          >
            <Minus className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            onClick={reset}
            data-testid="button-counter-reset"
          >
            <RotateCcw className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            onClick={increment}
            data-testid="button-counter-increment"
          >
            <Plus className="h-4 w-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}