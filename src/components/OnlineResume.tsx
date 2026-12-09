import { PageBlock, Box } from 'braid-design-system';

import NavBar from '../components/NavBar';
import { PageContent } from '../components/Segments/PageContent';
import { PageFooter } from '../components/Segments/PageFooter';
import PageHeader from '../components/Segments/PageHeader';
import { SkipLink } from '../components/Segments/SkipLink';

export const OnlineResume = () => (
  <>
    <SkipLink />
    <NavBar />
    <Box component="main" id="main-content" tabIndex={-1}>
      <PageBlock width="medium">
        <Box height="touchable" />
        <PageHeader />
        <PageContent />
        <Box height="touchable" />
        <PageFooter />
        <Box height="touchable" />
      </PageBlock>
    </Box>
  </>
);

export default OnlineResume;
