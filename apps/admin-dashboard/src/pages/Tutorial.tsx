import TutorialPlayer from '@project/components/app-shell/TutorialPlayer';
import { PageHeader } from '@project/components/app-shell';
import { STEPS, TUTORIAL_MEDIA } from '../lib/tutorialData';

export default function Tutorial() {
  return (
    <div className="mx-auto w-full max-w-7xl space-y-4">
      <PageHeader subtitle="Press Play, or pick the lesson you need" />
      <TutorialPlayer steps={STEPS} media={TUTORIAL_MEDIA} />
    </div>
  );
}
