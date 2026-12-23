import { IconType } from 'react-icons'
import { VscVscode } from 'react-icons/vsc'
import {
  SiHtml5,
  SiJavascript,
  SiCss,
  SiGithub,
  SiPython,
  SiGoogleappsscript,
  SiNodedotjs,
  SiNpm,
  SiExpress,
  SiFirebase,
  SiTypescript,
  SiReact,
  SiVite,
  SiTailwindcss,
  SiCloudflare,
  SiShadcnui,
  SiTauri,
  SiTanstack,
  SiObsstudio,
  SiBlender,
  SiNextdotjs,
  SiZod
} from 'react-icons/si'

type SkillList = {
  name: string;
  icon: IconType;
}[]

export const skillList: SkillList = [
  { name: 'VSCode', icon: VscVscode },
  { name: 'HTML', icon: SiHtml5 },
  { name: 'JavaScript', icon: SiJavascript },
  { name: 'CSS', icon: SiCss },
  { name: 'GitHub', icon: SiGithub },
  { name: 'Python', icon: SiPython },
  { name: 'Google Apps Script', icon: SiGoogleappsscript },
  { name: 'Node.js', icon: SiNodedotjs },
  { name: 'npm', icon: SiNpm },
  { name: 'Express js', icon: SiExpress },
  { name: 'Firebase', icon: SiFirebase },
  { name: 'TypeScript', icon: SiTypescript },
  { name: 'React', icon: SiReact },
  { name: 'Vite', icon: SiVite },
  { name: 'Tailwind CSS', icon: SiTailwindcss },
  { name: 'Cloudflare', icon: SiCloudflare },
  { name: 'shadcn/ui', icon: SiShadcnui },
  { name: 'Tauri', icon: SiTauri },
  { name: 'Tanstack', icon: SiTanstack },
  { name: 'Blender', icon: SiBlender },
  { name: 'Next.js', icon: SiNextdotjs },
  { name: 'OBS', icon: SiObsstudio },
  { name: 'Zod', icon: SiZod },
]
