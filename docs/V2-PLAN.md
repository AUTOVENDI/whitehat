# Site version 2: the plan

The owner, 6 November 2026, after using the launch build: "overall website can
be improved greatly". Take inspiration from the Beart & Gibson site (hover
dropdown header, the VS Code style section, the cursor tracking hero, the light
theme), add AI automations and mobile and web applications to services "with
proper animations that showcase what it will all look like", and go beyond that
list.

## The diagnosis

Version 1 has the better proof and the weaker presentation. Below the hero it
reads as a document: lists of text, small photographs, a lot of empty black.
Beart & Gibson's advantage is that it shows systems running. WhiteHat has real
machines, real footage and real engineering, so the job is to make the site
show them working, in WhiteHat's own language.

## The idea that holds it together: invert

The brand book says "The logo stays white on black. On white, bring the black
with it." The owner said "maybe invert the blacks and whites". So:

- The site is white by default, and black panels are brought in for the hat, the
  workbench and the moments that matter. A dark mode swaps the page ground.
- The hero's cursor is a window onto the other side of the page: under the
  pointer, anywhere in the hero, everything inverts. On the white the wiring
  under the headline lights up; on the black panel the hat turns black on white.
- Cards invert on hover, wiping from the pin 1 corner along 45 degrees.
- Theme changes wipe across the page on the same 45 degree line.

## What stays, whatever else changes

- The logo, unredrawn. The owner changed this one after seeing the first light
  build: on the white header it is now the kit's one-ink logo in black, and the
  white logo on black. The only black hat is the copy inside the hero's lens.
- Lime means live. On white it is only a fill holding black text.
- Pin 1 cut, no rounded corners, no shadows, no gradients, no glows.
- Traces at 0, 45 and 90 degrees, connecting real things.
- Invent nothing. Sample screens say they are sample data. Code that runs in the
  browser is real, and its numbers are computed live.
- No crosshair or targeting overlays. The automated gun appears nowhere.
- Voice, banned words, sentence case, one lime button per viewport.
- Strict CSP, no framework, nothing hidden without JavaScript, reduced motion
  respected, every automated gate green.

## What gets built

1. Foundations: light default, dark mode, a pause for all motion, header with
   hover menus and live previews, new footer, command palette (Ctrl K).
2. Hero: the inverting lens, pointer depth, the gate with traces that are black
   on white and lime on black.
3. Services: six practices under the four inputs, adding Mobile and web
   applications and AI automations. Every practice gets a scripted scene that
   shows what it will look like, with steps a reader can click.
4. Workbench: a VS Code style window. Explorer, tabs, code, a live preview, a
   terminal and a status bar. The previews really run: a PID simulation, a
   Kalman filter on your pointer, a phone app feeding a dashboard, an automation
   with a person's approval, a report. Run all four inputs and Y goes to 1.
5. Home: hero, proof, the idea, services showcase, workbench, work, one system
   scroll story, how we work, commitments, tools, questions, closing band.
6. Work and case studies: bento index with colour and clip previews on hover, case
   studies with a large lead, a pinned diagram that follows the steps.
7. Everything else restyled to match.
8. Gates, tests, docs.
