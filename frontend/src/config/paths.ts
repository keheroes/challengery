export const paths = {
  home: { path: '/', getHref: () => '/' },
  challenge: { path: '/challenges/:id', getHref: (id: string) => `/challenges/${id}` },
  challengeRun: { path: '/challenges/:id/run', getHref: (id: string) => `/challenges/${id}/run` },
  adult: {
    path: '/pary',
    getHref: () => '/pary',
    challenge: { path: ':id', getHref: (id: string) => `/pary/${id}` },
    challengeRun: { path: ':id/run', getHref: (id: string) => `/pary/${id}/run` },
  },
} as const;
