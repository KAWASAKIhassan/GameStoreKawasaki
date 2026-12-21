// Source of truth for the approved catalog. Both price columns are kept exactly as supplied.
const makeProduct = (id, gameId, gameName, title, catalogGroup, yer, usd) => ({
  id,
  gameId,
  gameName,
  title,
  catalogGroup,
  description: `${title} — شحن ${gameName}.`,
  prices: { YER: yer, USD: usd },
  requiresPlayerId: true,
});

const pubgPrices = [
  [60, 550, 1.03],
  [120, 1050, 1.97],
  [325, 2500, 4.70],
  [385, 3000, 5.64],
  [445, 3700, 6.95],
  [660, 5100, 9.59],
  [720, 5750, 10.81],
  [900, 7200, 13.53],
  [1045, 7990, 15.02],
  [1440, 10900, 20.49],
  [1800, 12900, 24.25],
  [3850, 24600, 46.24],
  [4175, 26900, 50.56],
  [8100, 48800, 91.73],
];

const freeFireTierOne = [
  [110, 650, 1.22],
  [210, 1250, 2.35],
  [310, 2000, 3.76],
  [530, 2850, 5.36],
  [1080, 5600, 10.53],
];

const freeFireTierTwo = [
  [110, 750, 1.41],
  [231, 1400, 2.63],
  [341, 2100, 3.95],
  [583, 3100, 5.83],
  [1188, 6100, 11.47],
];

export const products = [
  ...pubgPrices.map(([uc, yer, usd]) => makeProduct(`pubg-uc-${uc}`, 'pubg-mobile', 'PUBG MOBILE', `${uc} UC`, 'pubg-mobile', yer, usd)),
  ...freeFireTierOne.map(([diamonds, yer, usd]) => makeProduct(`freefire-tier-1-${diamonds}`, 'free-fire', 'FREE FIRE', `${diamonds} Diamonds — الفئة الأولى`, 'free-fire-tier-1', yer, usd)),
  ...freeFireTierTwo.map(([diamonds, yer, usd]) => makeProduct(`freefire-tier-2-${diamonds}`, 'free-fire', 'FREE FIRE', `${diamonds} Diamonds — الفئة الثانية`, 'free-fire-tier-2', yer, usd)),
];
