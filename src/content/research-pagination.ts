export const RESEARCH_PAGE_SIZE = 12
export const researchPageCount = (total: number) => Math.max(1, Math.ceil(total / RESEARCH_PAGE_SIZE))
export const researchPagePath = (page: number) => page <= 1 ? '/research' : `/research/page/${page}`
