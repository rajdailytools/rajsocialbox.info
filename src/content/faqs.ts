export interface SiteFAQ {
  id: string;
  question: string;
  answer: string;
}

export const HOME_FAQS: SiteFAQ[] = [
  {
    id: 'what-is-rajsocialbox-info',
    question: 'What is RajSocialBox.info?',
    answer:
      'RajSocialBox.info is the dedicated educational and tutorial website of the RajToolBox Network, founded by Raj Singh Sengar. It provides structured, step-by-step guides that explain how to use social media tools and plan better content.',
  },
  {
    id: 'difference-info-and-online',
    question: 'How is RajSocialBox.info different from RajSocialBox.online?',
    answer:
      'RajSocialBox.online hosts the actual browser-based social media tools, while RajSocialBox.info is exclusively focused on tutorials, tool usage instructions, and social media learning guides. Keeping tools and tutorials separate makes both websites faster and easier to navigate.',
  },
  {
    id: 'why-draft-status',
    question: 'Why are the initial tutorials marked as Draft?',
    answer:
      'Every tutorial published on RajSocialBox.info is written and verified directly by Raj Singh Sengar with genuine step-by-step instructions, screenshots, and real examples. Draft entries indicate topics currently in preparation so visitors never encounter filler or fabricated instructions.',
  },
  {
    id: 'account-access-policy',
    question: 'Do tutorials claim that tools access private social media accounts?',
    answer:
      'No. RajSocialBox.info maintains strict educational accuracy. Our guides never claim that browser-based utilities can access private account analytics, automatically publish content, check live username availability, or pull private platform data unless an official authorized integration exists.',
  },
  {
    id: 'request-a-tutorial',
    question: 'Can I suggest a new social media tool tutorial?',
    answer:
      'Yes. You can suggest a tutorial topic or ask a question via our Contact Us page or by emailing rajtoolboxofficial@gmail.com. New guides are organized into our 15 expandable learning categories as they are published.',
  },
];
