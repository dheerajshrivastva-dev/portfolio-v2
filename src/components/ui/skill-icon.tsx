import {
  siClaude, siCloudflare, siConfluence, siCoolify, siCursor, siDocker, siExpo, siExpress,
  siFlask, siGit, siGithub, siGithubactions, siGithubcopilot, siGraphql, siHostinger, siJavascript,
  siJest, siJira, siJsonwebtokens, siK6, siKotlin, siLinux, siMongodb, siMysql, siNestjs,
  siNextdotjs, siNginx, siNodedotjs, siNuxt, siPostgresql, siReact, siRedis, siRedux,
  siSocketdotio, siTypeorm, siTypescript, type SimpleIcon,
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
}

export function SkillIcon({ name, className }: { name: string; className?: string }) {
  const icon = ICONS[name]
  if (!icon) return null
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <path d={icon.path} />
    </svg>
  )
}
