// The five steps (brand book, Messaging, "Built to leave the lab").
// Titles are approved copy. The lines under them restate the step and add
// no promise that content/facts.yaml has not confirmed.
export const STEPS = [
  {
    title: 'Define what working means',
    short: 'Agree what it has to do, where it will run and how we will know.',
    happens: 'Before anything is built, we agree what the product has to do, where it will run and how we will know that it works. Numbers carry a unit and a condition from the start.',
    need: 'The people who will use it, and the conditions it has to survive.',
  },
  {
    title: 'Prototype the riskiest part first',
    short: 'If it is going to fail, it should fail early and cheaply.',
    happens: 'We find the part most likely to fail, whether that is a motor, a model, a protocol or a market, and build that first. If it is going to fail, it should fail early and cheaply.',
    need: 'Access to the hardest case: the line, the site or the data.',
  },
  {
    title: 'Test it where it will live, and share the log',
    short: 'On the floor, the road or the bench where it will run. You see the log.',
    happens: 'We test on the floor, the road or the bench where it will run, not only in the lab, and you see what passed and what failed.',
    need: 'Time on site, and someone who knows the place.',
  },
  {
    title: 'Deploy and hand over the files',
    short: 'It goes into service, and the files go to you.',
    happens: 'It goes into service, and the files go to you. The handover checklist lists what any supplier should give you at this point.',
    need: 'Where the files should go, and who should own each account.',
  },
  {
    title: 'Launch, measure and improve',
    short: 'Customers arrive, the numbers come in, and we act on them.',
    happens: 'Customers arrive, the numbers come in, and we act on them. Growth is measured against the number your business counts.',
    need: 'The number that matters to you, agreed at the start.',
  },
] as const;
