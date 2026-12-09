import { Text, Inline, Stack } from 'braid-design-system';

import { useResumeData } from '../contexts/ResumeData';

import { GitHubLogo } from './assets/GitHubLogo';
import { LinkedInLogo } from './assets/LinkedInLogo';
import { Logo } from './assets/Logo';
import { SeekLogo } from './assets/SeekLogo';
import { YouTubeLogo } from './assets/YouTubeLogo';

const Profiles = () => {
  const { linkedInHref, youTubeHref, gitHubHref, seekHref } = useResumeData();

  return (
    <Stack space="small">
      <Text
        weight="strong"
        tone="promote"
        size="small"
        align={{ mobile: 'center', tablet: 'left' }}
      >
        My Profiles
      </Text>
      <Inline
        space="xxsmall"
        collapseBelow="tablet"
        align={{ mobile: 'left', tablet: 'center' }}
      >
        <Logo href={seekHref} label="SEEK profile" logo={<SeekLogo />} />
        <Logo
          href={linkedInHref}
          label="LinkedIn profile"
          logo={<LinkedInLogo />}
        />
        <Logo
          href={youTubeHref}
          label="YouTube channel"
          logo={<YouTubeLogo />}
        />
        <Logo href={gitHubHref} label="GitHub profile" logo={<GitHubLogo />} />
      </Inline>
    </Stack>
  );
};

export default Profiles;
