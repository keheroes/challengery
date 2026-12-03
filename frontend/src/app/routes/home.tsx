import { HomeIntro } from '@/components/home-intro';
import { ChallengesOverview } from '@/features/challenges/components/ChallengesOverview';

export function HomeRoute() {
  return <ChallengesOverview audience="family" intro={<HomeIntro />} />;
}
