/** IssueOps Categories */
export enum Category {
  VALIDATION = 'validation',
  EVIDENCE = 'evidence',
  PURGE = 'purge'
}

/** Display order and titles used by the home page and the sidebar */
export const Categories: { category: Category; title: string }[] = [
  { category: Category.VALIDATION, title: 'Validation' },
  { category: Category.EVIDENCE, title: 'Evidence' },
  { category: Category.PURGE, title: 'Purge' }
]
