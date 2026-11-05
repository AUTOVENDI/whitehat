---
letter: B
name: Software
order: 2
line: Software that runs the operation.
includes: Web and Android apps, dashboards, admin portals, workflow automation, IT and cloud.
without: The app does not talk to the machine.
intro: We build the software people use to run the work, from the inspector's tablet to the manager's dashboard and the app that calls a robot. It is built to talk to real machines and real records.
audiences:
  - who: Heads of operations and quality leads
    fear: Paper records, and vendors who blame each other.
    answer: Inspection recorded on the floor, dashboards for managers, an audit log behind every change, and exports to Excel and PDF.
  - who: Product leads and CTOs at software companies meeting hardware
    fear: Firmware is unknown territory.
    answer: Your software is ready. Now it has to talk to a machine. We build both ends of that conversation.
build:
  - title: Web apps and admin portals
    text: React and TypeScript front ends with Node.js and Express behind them. The quality platform's admin portal manages teams, bag models, shifts and QR codes.
  - title: Dashboards
    text: Live views for the people who run the line, built with Recharts. The quality platform tracks production quality as inspectors record it.
  - title: Android and phone apps
    text: Apps people carry onto the floor or use to call a machine. Auto Vendi's app takes the order and opens the robot's compartment when it arrives.
  - title: Workflow automation
    text: Records that used to live on paper, moved into a system with sign-in, an audit log and exports to Excel and PDF.
  - title: IT and cloud
    text: Databases, authentication and hosting, with PostgreSQL and Supabase where they fit.
evidence: [quality-inspection-platform, auto-vendi, scenescribe]
connections:
  - to: A
    title: Software and hardware
    text: Auto Vendi's app does more than show a status. It opens the compartment on the robot when the delivery arrives.
  - to: C
    title: Software and AI
    text: SceneScribe's software turns a spoken question and a camera image into a short spoken answer, through a chain of language model agents.
  - to: D
    title: Software and growth
    text: The website, the enquiry form and the analytics are software too. Built by the same team as the product, the enquiries reach someone who can answer them.
limits: [software-real-machine, software-no-lock-in]
faqs:
  - q: Can your software talk to our machines?
    a:
      text: That is the point of input B. The quality platform takes inspection records from the factory floor, and Auto Vendi's app opens the robot's compartment.
  - q: Which stack do you use?
    a:
      text: On the web, React and TypeScript with Node.js and Express behind them and PostgreSQL for data, as in the quality platform. Android for phone apps. We choose per project and say why.
  - q: Can it export to Excel and PDF?
    a:
      text: Yes. The quality platform exports both and keeps an audit log of every change.
  - q: Do we own the code and the accounts?
    a:
      claim: software-no-lock-in
seo:
  title: Software for operations, dashboards and connected machines
  description: Web and Android apps, dashboards, admin portals and workflow automation that talk to real machines and real records. WhiteHat Design Studio, offices in Pakistan and the UK.
---
