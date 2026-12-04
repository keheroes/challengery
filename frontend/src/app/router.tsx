import { createBrowserRouter, type RouteObject } from 'react-router-dom';
import { MainLayout } from '@/components/layouts/main-layout';
import { paths } from '@/config/paths';

const routes: RouteObject[] = [
  {
    element: <MainLayout />,
    children: [
      {
        path: paths.home.path,
        lazy: async () => {
          const { HomeRoute } = await import('./routes/home');
          return { Component: HomeRoute };
        },
      },
      {
        path: paths.challenge.path,
        lazy: async () => {
          const { ChallengeDetailRoute } = await import('./routes/challenge-detail');
          return { Component: ChallengeDetailRoute };
        },
      },
      {
        path: paths.challengeRun.path,
        lazy: async () => {
          const { ChallengeRunRoute } = await import('./routes/challenge-run');
          return { Component: ChallengeRunRoute };
        },
      },
      {
        path: paths.adult.path,
        lazy: async () => {
          const { AdultLayoutRoute } = await import('./routes/adult-layout');
          return { Component: AdultLayoutRoute };
        },
        children: [
          {
            index: true,
            lazy: async () => {
              const { AdultHomeRoute } = await import('./routes/adult-home');
              return { Component: AdultHomeRoute };
            },
          },
          {
            path: paths.adult.challenge.path,
            lazy: async () => {
              const { AdultChallengeDetailRoute } = await import('./routes/challenge-detail');
              return { Component: AdultChallengeDetailRoute };
            },
          },
          {
            path: paths.adult.challengeRun.path,
            lazy: async () => {
              const { AdultChallengeRunRoute } = await import('./routes/challenge-run');
              return { Component: AdultChallengeRunRoute };
            },
          },
        ],
      },
      {
        path: '*',
        lazy: async () => {
          const { NotFoundRoute } = await import('./routes/not-found');
          return { Component: NotFoundRoute };
        },
      },
    ],
  },
];

export const router = createBrowserRouter(routes, {
  basename: import.meta.env.BASE_URL,
});
