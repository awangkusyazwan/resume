import { Box, Heading, HiddenVisually } from 'braid-design-system';

interface SectionWrapperProps {
  children: React.ReactNode;
  title: string;
}

const SectionWrapper = ({ children, title }: SectionWrapperProps) => (
  <Box marginBottom="medium" paddingY="small">
    <HiddenVisually>
      <Heading level="2">{title}</Heading>
    </HiddenVisually>
    {children}
  </Box>
);

export default SectionWrapper;
