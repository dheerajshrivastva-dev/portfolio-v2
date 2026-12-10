import { Download, Mail, Phone } from 'lucide-react'
import { Section } from '@/components/section'
import { ButtonLink } from '@/components/ui/button'
import { GitHubIcon, LinkedInIcon, NpmIcon } from '@/components/ui/brand-icons'
import { profile } from '@/data/content'

export function Contact() {
  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title="Let's build something"
      intro="I read every email. Best for full-time roles, full-stack contracts and product work where shipping matters more than slides."
    >
      <div className="flex flex-wrap gap-3">
        <ButtonLink href={`mailto:${profile.email}`}>
          <Mail /> {profile.email}
        </ButtonLink>
        <ButtonLink href={profile.resume} download="dheeraj_shrivastva_resume.pdf" variant="outline">
          <Download /> Download resume
        </ButtonLink>
      </div>
      <div className="mt-3 flex flex-wrap gap-3">
        <ButtonLink href={profile.links.linkedin} external variant="outline">
          <LinkedInIcon /> LinkedIn
        </ButtonLink>
        <ButtonLink href={profile.links.github} external variant="outline">
          <GitHubIcon /> GitHub
        </ButtonLink>
        <ButtonLink href={profile.links.npm} external variant="outline">
          <NpmIcon /> npm
        </ButtonLink>
        <ButtonLink href={profile.phoneHref} variant="outline">
          <Phone /> {profile.phone}
        </ButtonLink>
      </div>
      <p className="mt-8 text-sm text-muted-foreground">{profile.location}</p>
    </Section>
  )
}
