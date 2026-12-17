import { site } from './site.ts';

export const privacyUpdated = '2026-12-17';

/** Describes what the site really does: update it if analytics, forms or cookies are ever added. */
export const privacySections: { heading: string; paragraphs: string[] }[] = [
  {
    heading: 'The short version',
    paragraphs: [
      'This website has no tracking, no analytics, no advertising and no sign-up forms, and it does not set cookies of its own. If you email us, we use your message to reply to you and to discuss your project.',
    ],
  },
  {
    heading: 'Who we are',
    paragraphs: [
      `This website is run by ${site.brand}, led by ${site.founder} in ${site.locality}, ${site.countryName}. For any privacy question, write to ${site.email}.`,
    ],
  },
  {
    heading: 'When you visit the website',
    paragraphs: [
      'The site is hosted by Hostinger. Like any web host, it may process technical details such as your IP address, browser type, the page requested and the time of the visit, in order to deliver the site and keep it secure. A copy of the site is also published on GitHub Pages, where GitHub may process the same kind of details.',
      'Pages link to other websites, such as GitHub and LinkedIn. Their own privacy policies apply once you follow a link.',
    ],
  },
  {
    heading: 'When you email us',
    paragraphs: [
      'We receive your email address, your name if you give it, and whatever you choose to write. We use this to answer you, prepare a proposal and carry out work you ask for. Our email is hosted by Google.',
      'We do not sell your details or add you to a mailing list. We keep messages for as long as they are needed for the conversation, the project or our legal obligations.',
      'Please do not send passwords, keys or confidential customer data by email. If a project needs them, we will agree a safe way to share them first.',
    ],
  },
  {
    heading: 'Your choices',
    paragraphs: [
      `You can ask for a copy of the personal details we hold about you, ask us to correct them or ask us to delete them. Write to ${site.email}. Depending on where you live, the law may give you further rights, including the right to complain to a data protection authority.`,
    ],
  },
  {
    heading: 'Changes to this policy',
    paragraphs: [
      'If the website starts to collect anything more, we will update this page first. The date at the top shows the latest version.',
    ],
  },
];
