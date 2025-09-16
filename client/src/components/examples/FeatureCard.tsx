import { FeatureCard } from '../FeatureCard'
import { Zap } from 'lucide-react'

export default function FeatureCardExample() {
  return (
    <div className="p-4 bg-background">
      <FeatureCard
        title="Fast Performance"
        description="Built with modern React patterns and optimized for speed and efficiency."
        icon={Zap}
      />
    </div>
  )
}