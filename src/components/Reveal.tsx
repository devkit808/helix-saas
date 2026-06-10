'use client'
import { useEffect, useRef } from 'react'

type Dir = 'up' | 'left' | 'right' | 'scale'

interface Props {
  children: React.ReactNode
  dir?: Dir
  delay?: number
  className?: string
}

export default function Reveal({ children, dir = 'up', delay = 0, className = '' }: Props) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.style.animationDelay = `${delay}ms`
          el.classList.add('visible', `dir-${dir}`)
          observer.unobserve(el)
        }
      },
      { threshold: 0.12 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [dir, delay])

  return (
    <div ref={ref} className={`reveal ${className}`}>
      {children}
    </div>
  )
}
