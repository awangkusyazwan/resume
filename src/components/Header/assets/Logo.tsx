import { Box } from 'braid-design-system';

interface LogoProps {
  href: string;
  label: string;
  logo: JSX.Element;
}

export const Logo = ({ href, label, logo }: LogoProps) => (
  <Box href={href} component="a" aria-label={label}>
    {logo}
  </Box>
);
