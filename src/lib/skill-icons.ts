import {
  siClaude, siCloudflare, siConfluence, siCoolify, siCursor, siDocker, siExpo, siExpress,
  siFlask, siGit, siGithub, siGithubactions, siGithubcopilot, siGraphql, siHostinger, siJavascript,
  siJest, siJira, siJsonwebtokens, siK6, siKotlin, siLinux, siMongodb, siMysql, siNestjs,
  siNextdotjs, siNginx, siNodedotjs, siNuxt, siPostgresql, siReact, siRedis, siRedux,
  siSocketdotio, siTypeorm, siTypescript, siXstate, type SimpleIcon,
} from 'simple-icons'

// Brand logos from Simple Icons (CC0). Brands that asked to be removed from Simple Icons
// (AWS, Azure, Slack, MSSQL, VS Code) and non-tools (Agile, REST) have no entry and show as text.
const ICONS: Record<string, SimpleIcon> = {
  React: siReact,
  'Next.js': siNextdotjs,
  'React Native': siReact,
  Expo: siExpo,
  TypeScript: siTypescript,
  'JavaScript (ES6+)': siJavascript,
  Redux: siRedux,
  Nuxt: siNuxt,
  Kotlin: siKotlin,
  'Node.js': siNodedotjs,
  Express: siExpress,
  NestJS: siNestjs,
  TypeORM: siTypeorm,
  GraphQL: siGraphql,
  'Socket.IO / WebSockets': siSocketdotio,
  JWT: siJsonwebtokens,
  'Python (basic, Flask)': siFlask,
  PostgreSQL: siPostgresql,
  MySQL: siMysql,
  MongoDB: siMongodb,
  Redis: siRedis,
  Docker: siDocker,
  'GitHub Actions CI/CD': siGithubactions,
  Linux: siLinux,
  Nginx: siNginx,
  Coolify: siCoolify,
  'Hostinger VPS': siHostinger,
  'Cloudflare (Workers, R2, Tunnels)': siCloudflare,
  Jest: siJest,
  'k6 load testing': siK6,
  Claude: siClaude,
  Cursor: siCursor,
  'GitHub Copilot': siGithubcopilot,
  Jira: siJira,
  Confluence: siConfluence,
  Git: siGit,
  GitHub: siGithub,
  // Stately has no Simple Icons entry; XState (Stately's library) shares its mark
  'Stately (XState)': siXstate,
}

export const hasSkillIcon = (name: string) => name in ICONS
export const skillIcon = (name: string): SimpleIcon | undefined => ICONS[name]

// Names that have a logo, in order, without repeating a logo (React Native shares React's)
export function withLogos(names: string[]): string[] {
  const seen = new Set<string>()
  return names.filter((n) => {
    const icon = ICONS[n]
    if (!icon || seen.has(icon.path)) return false
    seen.add(icon.path)
    return true
  })
}
