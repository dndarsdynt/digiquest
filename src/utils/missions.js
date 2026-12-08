// Aturan misi: misi pertama selalu terbuka; misi berikutnya terbuka setelah misi sebelumnya selesai.
export function missionStatus(cases, index, completed) {
  if (completed[cases[index].id]) return 'done'
  if (index === 0 || completed[cases[index - 1].id]) return 'open'
  return 'locked'
}
export function worldStats(world, completed) {
  const done = world.cases.filter((c) => completed[c.id])
  return {
    done: done.length,
    total: world.cases.length,
    xp: done.reduce((sum, c) => sum + (completed[c.id].xp ?? 0), 0),
    nextIndex: world.cases.findIndex((c, i) => missionStatus(world.cases, i, completed) === 'open'),
  }
}
