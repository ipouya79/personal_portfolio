import { Heart } from 'lucide-react'
import { SocialLinks } from '@/components/common/SocialLinks'
import { portfolioData } from '@/data/portfolio'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground flex items-center gap-1">
            &copy; {year} {portfolioData.name}. Built with
            <Heart className="h-3.5 w-3.5 text-red-500 fill-red-500" />
          </p>
          <SocialLinks links={portfolioData.socialLinks} size="sm" />
        </div>
      </div>
    </footer>
  )
}
