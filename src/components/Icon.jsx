const shapes = {
  ArrowUpRight: <><path d="M7 17 17 7" /><path d="M7 7h10v10" /></>,
  ArrowDown: <><path d="M12 5v14" /><path d="m19 12-7 7-7-7" /></>,
  Menu: <><path d="M4 7h16" /><path d="M4 12h16" /><path d="M4 17h16" /></>,
  X: <><path d="m18 6-12 12" /><path d="m6 6 12 12" /></>,
  Github: <><path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 6v-3.9a3.4 3.4 0 0 0-1-2.7c3.3-.4 6.7-1.6 6.7-7.2A5.6 5.6 0 0 0 19.2 4 5.2 5.2 0 0 0 19.1.2S17.9-.2 15 1.7a13.4 13.4 0 0 0-7 0C5.1-.2 3.9.2 3.9.2A5.2 5.2 0 0 0 3.8 4 5.6 5.6 0 0 0 2.3 8c0 5.6 3.4 6.8 6.7 7.2a3.4 3.4 0 0 0-1 2.7V22" /></>,
  Linkedin: <><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6Z" /><path d="M2 9h4v12H2z" /><circle cx="4" cy="4" r="2" /></>,
  Mail: <><rect x="2" y="4" width="20" height="16" rx="2" /><path d="m22 7-10 7L2 7" /></>,
  Globe2: <><circle cx="12" cy="12" r="10" /><path d="M2 12h20" /><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10Z" /></>,
  GraduationCap: <><path d="m22 10-10-5L2 10l10 5 10-5Z" /><path d="M6 12v5c3.5 3 8.5 3 12 0v-5" /><path d="M22 10v6" /></>,
}
export function Icon({ name, size = 18, className = '' }) {
  return <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{shapes[name]}</svg>
}
export const ArrowUpRight = props => <Icon name="ArrowUpRight" {...props} />
export const ArrowDown = props => <Icon name="ArrowDown" {...props} />
export const Menu = props => <Icon name="Menu" {...props} />
export const X = props => <Icon name="X" {...props} />
export const Github = props => <Icon name="Github" {...props} />
export const Linkedin = props => <Icon name="Linkedin" {...props} />
export const Mail = props => <Icon name="Mail" {...props} />
export const Globe2 = props => <Icon name="Globe2" {...props} />
export const GraduationCap = props => <Icon name="GraduationCap" {...props} />
