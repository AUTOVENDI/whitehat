// The five steps (brand book, Messaging, "Built to leave the lab").
// Titles are approved copy. The lines under them say what the step is and
// promise nothing: a promise appears only through a commitment or claim in
// content/facts.yaml, and only once it is confirmed.
export const STEPS: {
  title: string;
  short: string;
  happens: string;
  need: string;
  commitment?: string;
  claim?: string;
}[] = [
  {
    title: 'Define what working means',
    short: 'What it has to do, where it will run and how anyone will know.',
    happens: 'Working gets defined first: what the product has to do, where it will run and how anyone will know. Numbers carry a unit and a condition from the start.',
    need: 'The people who will use it, and the conditions it has to survive.',
    claim: 'pass-criteria',
  },
  {
    title: 'Prototype the riskiest part first',
    short: 'If it is going to fail, it should fail early and cheaply.',
    happens: 'Find the part most likely to fail, whether that is a motor, a model, a protocol or a market, and build that first. If it is going to fail, it should fail early and cheaply.',
    need: 'Access to the hardest case: the line, the site or the data.',
  },
  {
    title: 'Test it where it will live, and share the log',
    short: 'On the floor, the road or the bench where it will run.',
    happens: 'The test that counts is on the floor, the road or the bench where it will run, not only in the lab.',
    need: 'Time on site, and someone who knows the place.',
    commitment: 'test-results',
  },
  {
    title: 'Deploy and hand over the files',
    short: 'It goes into service, and the checklist says what to ask for.',
    happens: 'It goes into service. The handover checklist lists what any supplier should give you at this point.',
    need: 'Where the files should go, and who should own each account.',
    commitment: 'files-handover',
  },
  {
    title: 'Launch, measure and improve',
    short: 'Customers arrive, the numbers come in, and we act on them.',
    happens: 'Customers arrive, the numbers come in, and we act on them. Growth is measured against the number your business counts.',
    need: 'The number that matters to you, agreed at the start.',
  },
];
