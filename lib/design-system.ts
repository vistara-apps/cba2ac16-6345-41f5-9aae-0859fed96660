import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// Design System Constants
export const DESIGN_SYSTEM = {
  colors: {
    primary: 'hsl(222, 88%, 50%)',
    accent: 'hsl(36, 90%, 50%)',
    bg: 'hsl(210, 36%, 96%)',
    surface: 'hsl(0, 0%, 100%)',
    text: 'hsl(210, 29%, 27%)',
    muted: 'hsl(210, 40%, 66%)',
  },
  typography: {
    display: 'text-3xl font-bold',
    heading: 'text-2xl font-semibold',
    body: 'text-base font-normal',
    caption: 'text-sm font-medium',
  },
  spacing: {
    xs: '4px',
    sm: '8px',
    md: '12px',
    lg: '16px',
    xl: '24px',
  },
  radius: {
    sm: '4px',
    md: '8px',
    lg: '12px',
    xl: '16px',
  },
  shadows: {
    card: '0 4px 16px hsla(0, 0%, 0%, 0.08)',
    lift: '0 8px 24px hsla(0, 0%, 0%, 0.12)',
  },
}

// Animation utilities
export const animations = {
  fadeIn: 'animate-fade-in',
  slideUp: 'animate-slide-up',
  scaleIn: 'animate-scale-in',
}

// Component variants
export const variants = {
  button: {
    primary: 'btn-primary',
    secondary: 'btn-secondary',
  },
  card: 'card',
  input: 'input',
}

// Layout utilities
export const layout = {
  container: 'max-w-6xl mx-auto px-4',
  grid: 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-lg',
}

