---
title: How to move quality inspection off paper
name: Quality inspection off paper
order: 5
answer: >-
  Record each defect where it is found, by the person who found it, on a
  screen that takes no longer than the paper form. Give every item one of
  three outcomes: accepted, rework or rejected. Then the dashboard, the audit
  log and the reports all come from that one record.
inputs: [B]
services: [software, mobile-and-web-apps]
work: [quality-inspection-platform]
photo:
  id: quality-plant-display
  alt: The plant performance display of the quality inspection platform. Across the top, today's production, the accepted rate, the rework rate and the rejection rate, all at zero. Below, seven-day production and the top ten stitchers of the day, both waiting for their first records.
  caption: The quality inspection platform's plant display, made for a screen on the factory floor.
diagram: quality-platform
clip: quality-dashboard
faqs:
  - q: Should we buy quality software or have it built?
    a: Buy first if your process fits a product as it stands. Have it built when your items, your defect types or your reports do not fit, or when the records have to join machines and systems a product cannot reach.
  - q: What should a digital inspection record contain?
    a: The item, the defect, where on the item it is, the outcome, who inspected it, on which shift and when. With those, a manager can answer most questions without asking anyone.
  - q: Can inspection records come from machines instead of people?
    a: Yes. Once inspection is digital, a sensor on the line can write the same record, and a vision model's count can appear on the same dashboard.
sources:
  - label: WhiteHat Design Studio, the quality inspection platform case study
    url: https://www.whitehatdesignstudio.com/work/quality-inspection-platform/
seo:
  title: Moving quality inspection off paper
  description: What a factory floor inspection record must hold, who uses each screen, and when to build rather than buy, from a quality system we built.
---

## Why paper fails

A paper inspection sheet works until someone needs an answer from it. The sheet reaches the office at the end of the shift, someone types it in, and by then the line has made the same defect for hours. Nobody can see which model, which shift or which part of the item the faults cluster on until it is too late to act.

The fix is not a cleverer form. It is a record made once, where the defect is found, that everyone else reads.

## What every record needs

We built a quality inspection platform for a factory floor. It records each defect and where it is on the item, the outcome for every item, and the teams, models and shifts behind them. A record built that way holds these fields:

| Field | Why it matters |
|---|---|
| The item and its model | Faults are counted against the right product |
| The defect | The same names every time, so faults can be counted |
| Where it is on the item | A marked location shows clusters a list never would |
| The outcome: accepted, rework or rejected | Every item ends in one of three states, and the record says which |
| Who inspected it, on which shift | Patterns by person and by shift, and a name to ask |
| When | The time the fault was found, not the time it was typed |

## Three people, three screens

1. **The inspector, on the floor.** A screen that is faster than the paper it replaces, or it will not be used. Choose the item, mark the defect, choose the outcome.
2. **The manager, in the office.** A dashboard that shows production quality as the records come in, not at the end of the week.
3. **The administrator.** A portal to manage teams, item models, shifts and QR codes, so the system keeps up with the factory.

Behind all three sit sign-in, an audit log of who changed what, and reports that export to Excel and PDF for the people who still want them on paper.

## Build or buy

Buy a quality product first if your process fits it as it stands. Have one built when it does not: when your items, your defect types or your reports are your own, or when the records have to join machines and systems a product cannot reach. If you do have one built, make sure the code, the database and the accounts are in your name.

## Rolling it out

- **Run it beside the paper first.** Keep both for a short period and compare them, so nobody has to trust the new system on day one.
- **Test it on the floor.** Gloves, noise, bad light and a queue of items show problems a desk never will.
- **Agree what counts as working before you start,** such as the time an inspection takes or the share of records complete at the end of a shift, and measure it.

## What comes next

Once inspection is digital, other inputs can write to the same record. A sensor on the line can log a fault the same way a person does, and a vision model's count can appear on the same dashboard. That is the point where [software](/services/software/) meets [hardware](/services/hardware/) and [AI](/services/ai/).

The [quality inspection platform case study](/work/quality-inspection-platform/) shows the system we built. The client's name and screens stay private.
