import { skillIcon } from '@/lib/skill-icons'

export function SkillIcon({ name, className }: { name: string; className?: string }) {
  const icon = skillIcon(name)
  if (!icon) return null
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <path d={icon.path} />
    </svg>
  )
}
