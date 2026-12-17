---
title: Quality inspection and production monitoring
name: Quality inspection platform
ask: the quality inspection platform
kind: case-study
order: 1
summary: A system for logging defects on the factory floor, with dashboards for managers, a display for the floor and an admin portal for the people who run the line.
sector: Manufacturing
inputs: [B]
builtWith:
  - React and TypeScript
  - Tailwind CSS
  - Node.js and Express
  - PostgreSQL and Supabase
  - Recharts
does: Logs defects, marks fault locations and exports to Excel and PDF.
facts: quality-inspection-platform
anchors: [digital-quality]
photos:
  - id: quality-plant-display
    screen: true
    alt: The plant performance display. Across the top, today's production, the accepted rate, the rework rate and the rejection rate, all at zero. Below, seven-day production and the top ten stitchers of the day, both waiting for their first records. A clock in the corner reads 4:33:44 PM.
    caption: The plant display, made for a screen on the factory floor.
  - id: quality-select-process
    screen: true
    alt: The first screen of the management dashboard, with two large buttons, In-line process and End-line process.
    caption: Inspection happens on the line and at the end of it. Each has its own dashboard.
  - id: quality-inline-dashboard
    screen: true
    alt: The in-line process dashboard. A bar shows it reports daily and updates every 30 seconds. Filters for date, shift, contractor and bag model sit above four counts, floor inspections today, the average per day, the best day and the most common fault, all empty.
    caption: The in-line dashboard. Its counts can be filtered by shift, contractor and bag model.
  - id: quality-fault-categories
    screen: true
    alt: The admin portal's fault categories. Each fault has a name, a category, the processes it applies to and a place for an image. The list begins with top panel faults, among them margin, slip stitch and double stitching.
    caption: Fault categories, set up in the admin portal.
clips: [quality-dashboard]
diagram: quality-platform
how:
  - title: Log the defect
    text: An inspector records each defect and marks where it is on the item.
  - title: Classify the item
    text: Every item is accepted, sent for rework or rejected, and the record says which.
  - title: Watch the line
    text: Dashboards for the in-line and the end-line process update every 30 seconds as the records come in, and a plant display puts the day on a screen the whole floor can see.
  - title: Run the system
    text: An admin portal registers inspectors, managers and stitchers, the bag models, contractor areas, shifts and fault categories, and gives each inspector a QR code.
  - title: Keep the trail
    text: Sign-in is secured, the system keeps audit logs, and reports export to Excel and PDF.
notClaimed:
  - The client's name and its production numbers stay unpublished until the client agrees.
  - The counters in the photographs and the clip read zero because no inspections were logged in the periods they show. They are not results.
  - No measured result is published yet. When there is one, it will carry its unit and the conditions it was measured in.
questions:
  - q: What does the quality inspection platform do?
    a: It moves quality inspection off paper. Inspectors log each defect on the factory floor and mark where it is on the item, managers watch production quality on dashboards, and an admin portal runs the system.
  - q: What happens to each inspected item?
    a: Every item is accepted, sent for rework or rejected, and the record says which.
  - q: What does the plant display show?
    a: Today's production with its accepted, rework and rejection rates, the last seven days of accepted, on-hold and rejected batches, and the ten stitchers of the day, with the three lowest fault percentages highlighted.
  - q: Can the records be exported?
    a: Yes. Reports export to Excel and PDF, sign-in is secured, and the system keeps audit logs.
sources:
  - label: WhiteHat Design Studio, project page, 2026
    url: https://www.whitehatdesignstudio.com/project_details.html
  - label: WhiteHat Design Studio, screen recording of the platform, 5 September 2026
seo:
  title: Quality inspection system for factories
  description: "A factory quality system by WhiteHat Design Studio: defects logged where they are found, items sorted into accepted, rework or rejected, and live dashboards."
---

The quality inspection platform is a system WhiteHat Design Studio built for logging defects on a factory floor. Quality data is only useful if it is recorded where the defect is found, by the person who found it, and reaches the manager before the shift ends. This system puts inspection on the floor and the picture on the manager's screen.

Inspection happens in two places, on the line and at the end of it, and each has its own dashboard. A plant display shows the day's production and its accepted, rework and rejection rates on a screen the whole floor can see. The recording on this page goes through all of it as a manager and an administrator see it.

It is software only, input B. It is also the kind of system the other inputs plug into: the same records can come from a sensor on the line, and the same dashboards can carry a vision model's count.
