const RAW_STATUS_TO_LABEL = { active: 'Active', quiet: 'Quiet', dead: 'Dead', agent: 'Israeli Agent' }

export function normalizeTerrorist(source, index) {
  const statusKey = (source.status || '').toLowerCase()
  return {
    id: index + 1,
    name: source.name,
    organization: source.organization,
    attackCount: source.attacksCount ?? 0,
    status: RAW_STATUS_TO_LABEL[statusKey] ?? source.status ?? 'Unknown',
    relationToIsrael: source.relationToIsraelSummary ?? '',
    imageUrl: source.imageUrl || '',
  }
}