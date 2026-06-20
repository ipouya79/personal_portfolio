import { Sun, Moon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useThemeContext } from '@/providers/ThemeProvider'

export function ThemeToggle() {
  const { isDark, toggleTheme } = useThemeContext()

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={toggleTheme}
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
      className="relative"
    >
      <Sun className="h-4 w-4 rotate-0 scale-100 transition-all duration-200 dark:-rotate-90 dark:scale-0" />
      <Moon className="absolute inset-0 m-auto h-4 w-4 rotate-90 scale-0 transition-all duration-200 dark:rotate-0 dark:scale-100" />
    </Button>
  )
}
