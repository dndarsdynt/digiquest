// Bintang dan XP. Salah menjawab tidak pernah membuat hasil nol: anak tetap menyelesaikan misi.
export const calcStars = (attempts) => (attempts <= 1 ? 3 : attempts === 2 ? 2 : 1)
export const calcXp = (base, attempts) => Math.round(base * (attempts <= 1 ? 1 : attempts === 2 ? 0.75 : 0.5))
