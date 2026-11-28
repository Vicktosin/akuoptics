/* Content blocks that appear on more than one page (from the website prototype). */

export const switchSteps = [
  { step: '01', title: 'Try it first', text: '14 days in a demo practice. Click everything. Nothing you do touches real patients.' },
  { step: '02', title: 'We bring it across', text: 'Patients, records and recalls from your current system, at no charge. You check it before you go live.' },
  { step: '03', title: 'We stay close', text: 'Your own WhatsApp channel with our team. Ask a question, get a person.' },
];

export const messageCosts = [
  { icon: 'message', title: 'WhatsApp', text: 'About 0.6p a message.' },
  { icon: 'phone', title: 'Text', text: 'About 4p a message.' },
  { icon: 'mail', title: 'Email', text: 'A fraction of a penny.' },
] as const;

export const startTicks = ['14 days free on demo data', 'We move your data, free', 'No contract'];

/** "What Aku adds" on every comparison page. */
export const akuAdds = [
  { title: 'Recalls worked every day', text: 'WhatsApp, text, email, then a letter, until the patient books.' },
  { title: 'The phone answered', text: 'Aku takes a message or puts the caller through to your team.' },
  { title: 'The diary watched', text: 'Gaps and likely no-shows flagged 48 hours ahead.' },
];
