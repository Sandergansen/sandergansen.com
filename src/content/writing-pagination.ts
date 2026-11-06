export const WRITING_PAGE_SIZE = 12
export function writingPageCount(total: number) { return Math.max(1, Math.ceil(total / WRITING_PAGE_SIZE)) }
export function writingPagePath(page: number) { return page <= 1 ? '/writing' : `/writing/page/${page}` }
