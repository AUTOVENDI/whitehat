---
title: Quality inspection and production monitoring
name: Quality inspection platform
ask: the quality inspection platform
kind: case-study
order: 1
summary: A system for logging defects on the factory floor, with dashboards for managers and an admin portal for the people who run the line.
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
diagram: quality-platform
how:
  - title: Log the defect
    text: An inspector records each defect and marks where it is on the item.
  - title: Classify the item
    text: Every item is accepted, sent for rework or rejected, and the record says which.
  - title: Watch the line
    text: Management dashboards track production quality as the records come in.
  - title: Run the system
    text: An admin portal manages teams, bag models, shifts and QR codes.
  - title: Keep the trail
    text: Sign-in is secured, the system keeps audit logs, and reports export to Excel and PDF.
notClaimed:
  - The client's name, its screens and its numbers stay unpublished until the client agrees.
  - No measured result is published yet. When there is one, it will carry its unit and the conditions it was measured in.
questions:
  - q: What does the quality inspection platform do?
    a: It moves quality inspection off paper. Inspectors log each defect on the factory floor and mark where it is on the item, managers watch production quality on dashboards, and an admin portal runs the system.
  - q: What happens to each inspected item?
    a: Every item is accepted, sent for rework or rejected, and the record says which.
  - q: Can the records be exported?
    a: Yes. Reports export to Excel and PDF, sign-in is secured, and the system keeps audit logs.
sources:
  - label: WhiteHat Design Studio, project page, 2026
    url: https://www.whitehatdesignstudio.com/project_details.html
seo:
  title: Quality inspection system for factories
  description: A factory-floor system that logs defects, marks fault locations and classifies items as accepted, rework or rejected, with dashboards and Excel and PDF exports.
---

The quality inspection platform is a system WhiteHat Design Studio built for logging defects on a factory floor. Quality data is only useful if it is recorded where the defect is found, by the person who found it, and reaches the manager before the shift ends. This system puts inspection on the floor and the picture on the manager's screen.

It is software only, input B. It is also the kind of system the other inputs plug into: the same records can come from a sensor on the line, and the same dashboards can carry a vision model's count.
