import {
  IconMail,
  HiddenVisually,
  TextLink,
  IconPhone,
  IconGlobe,
  Text,
  Inline,
} from 'braid-design-system';

import { useResumeData } from '../contexts/ResumeData';

const PrintablePointsOfContact = () => {
  const { email, website, phoneNumber, emailHref, websiteHref, telNoHref } =
    useResumeData();
  return (
    <>
      <Inline space="xsmall">
        <Text
          weight="strong"
          tone="promote"
          align={{ mobile: 'center', tablet: 'left' }}
          size="small"
        >
          Points-of-contact
        </Text>
        <Text size="small" icon={<IconMail tone="positive" />}>
          <TextLink href={emailHref}>
            <HiddenVisually>Email: </HiddenVisually>
            {email}
          </TextLink>
        </Text>
        <Text size="small" icon={<IconPhone tone="positive" />}>
          <TextLink href={telNoHref}>
            <HiddenVisually>Phone: </HiddenVisually>
            {phoneNumber}
          </TextLink>
        </Text>
        <Text size="small" icon={<IconGlobe tone="positive" />}>
          <TextLink href={websiteHref}>
            <HiddenVisually>Website: </HiddenVisually>
            {website}
          </TextLink>
        </Text>
      </Inline>
    </>
  );
};

export default PrintablePointsOfContact;
