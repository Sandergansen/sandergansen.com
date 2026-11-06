export const researchConsolidations = [
  {
    from: 'i40-ai-matters-technical-validation-service-catalogue',
    to: 'i03-ai-matters-manufacturing-testing-and-experimentation-facility',
    ids: ['I03', 'I40'],
  },
  {
    from: 'i39-eu-public-buyers-community-on-ai-procurement',
    to: 'i51-european-commission-ai-act-model-contractual-clauses-for-procurement',
    ids: ['I39', 'I51'],
  },
  { from: 'inbound-order-agents', to: 'f33-choco', ids: ['F33', 'inbound-order-agents'] },
  {
    from: 'configuration-versus-engineering',
    to: 'i27-supra-cabinets-swedish-furniture-digital-configuration-case',
    ids: ['I27', 'configuration-versus-engineering'],
  },
] as const

export const researchConsolidationFor = (slug: string) => researchConsolidations.find(pair => pair.from === slug)
export const supersededResearchSlugs = new Set<string>(researchConsolidations.map(pair => pair.from))
