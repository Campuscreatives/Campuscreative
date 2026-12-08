/**
 * The five scenes.
 *
 * Each one is a real screen rather than an abstract shape: the storefront we
 * built, the same storefront on a phone, a CRM pipeline, an HR dashboard, and
 * finally the whole set of devices together.
 */
export const SCENES = [
  {
    key: 'site',
    index: '01',
    title: 'A website that arrives',
    body: 'We start with the work itself. A storefront, a catalogue, a checkout that takes payment. That is the thing being designed, so it is the thing you see.',
  },
  {
    key: 'mobile',
    index: '02',
    title: 'The same thing on a phone',
    body: 'Most people will meet your business on a phone, so the phone is not a smaller version of the site. It is the version that has to be quick and clear.',
  },
  {
    key: 'crm',
    index: '03',
    title: 'The pipeline behind it',
    body: 'Once the enquiry lands, it has to go somewhere. A CRM gives the team one place for the conversation, the follow up and the history.',
  },
  {
    key: 'hrm',
    index: '04',
    title: 'The people behind it',
    body: 'And behind that, the people doing the work. Attendance, leave, open roles. An HR system that saves the admin, not the working day.',
  },
  {
    key: 'system',
    index: '05',
    title: 'One system, not a stack of tabs',
    body: 'The point is not that we can build all of it. The point is that we build the parts that fit together, and hand it over so you own all of it.',
  },
]
