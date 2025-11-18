export function findTheLightestImage(links) {
  const lightestTypesRanked = [
    '~thumb',
    '~small',
    '~medium',
    '~large',
    '~orig'
  ]

  let typeRanking = 0

  while (typeRanking < lightestTypesRanked.length) {
    const type = lightestTypesRanked[typeRanking]

    for (const link of links) {
      if (link.href.includes(type)) {
        return link.href
      }
    }

    typeRanking++
  }
}
