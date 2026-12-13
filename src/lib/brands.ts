import { Category } from './enums'

/** Visual identity and texts of each portal variant */
export type Brand = {
  id: 'default' | 'quironsalud'
  /** Route prefix inside the site ('' for the default portal) */
  prefix: string
  lang: string
  /** Extra class on <html>; the theme variables live in globals.css */
  themeClass: string
  title: string
  description: string
  sidebarTitle: string
  /** Path under public/, or undefined to use the default icon */
  logo?: string
  categoriesLabel: string
  categoryTitles: Record<Category, string>
  goLabel: string
  disabledLabel: string
  disabledTooltip: string
  footerNote?: string
  linksLabel: string
  /** Extra links shown in the sidebar */
  links: { title: string; url: string }[]
  /** Use description_es from the catalog */
  spanish: boolean
}

export const DefaultBrand: Brand = {
  id: 'default',
  prefix: '',
  lang: 'en',
  themeClass: 'dark',
  title: 'gx-recon Self-Service Portal',
  description: 'IssueOps requests for gx-recon reconciliation runs',
  sidebarTitle: 'gx-recon Self-Service',
  categoriesLabel: 'Categories',
  categoryTitles: {
    [Category.VALIDATION]: 'Validation',
    [Category.EVIDENCE]: 'Evidence',
    [Category.PURGE]: 'Purge'
  },
  goLabel: 'Go',
  disabledLabel: 'Not automated',
  disabledTooltip: 'No workflow processes this request yet',
  linksLabel: 'Portals',
  links: [{ title: 'Quirónsalud', url: '/quironsalud' }],
  spanish: false
}

export const QuironsaludBrand: Brand = {
  id: 'quironsalud',
  prefix: '/quironsalud',
  lang: 'es',
  themeClass: 'theme-quironsalud',
  title: 'Portal de autoservicio gx-recon',
  description: 'Solicitudes IssueOps de reconciliación con gx-recon',
  sidebarTitle: 'Autoservicio gx-recon',
  logo: '/quironsalud/logo-quironsalud.png',
  categoriesLabel: 'Categorías',
  categoryTitles: {
    [Category.VALIDATION]: 'Validación',
    [Category.EVIDENCE]: 'Evidencias',
    [Category.PURGE]: 'Purga'
  },
  goLabel: 'Solicitar',
  disabledLabel: 'No automatizado',
  disabledTooltip: 'Todavía no hay un workflow que procese esta solicitud',
  footerNote:
    'Portal interno de solicitudes de plataforma. No es un canal de atención al paciente.',
  linksLabel: 'Portales',
  links: [],
  spanish: true
}

/** Prefixes a path under public/ with the site basePath */
export function assetPath(path: string): string {
  return `${process.env.NEXT_PUBLIC_BASE_PATH ?? ''}${path}`
}
