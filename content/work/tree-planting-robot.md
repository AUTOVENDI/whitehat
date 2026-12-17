---
title: A tree-planting robot for the National Engineering Robotics Contest
name: Tree-planting robot
ask: the tree-planting robot
kind: competition
order: 7
summary: A competition robot that follows a grid of lines, works out where to plant and places tree-marked blocks, built for NERC between September 2023 and April 2024.
sector: Competition robotics
inputs: [A]
builtWith:
  - QTR-8A line sensor array
  - PID control
  - grid map selection
  - purpose-built payload mechanism
does: Follows the arena's lines, plans on a grid and places blocks with its own mechanism.
facts: tree-planting-robot
photos:
  - id: nerc-robot
    alt: The tree-planting robot, a compact wheeled frame of boards and wiring, carrying two small wooden blocks on the contest arena's grid.
    caption: The robot on the arena, carrying its blocks.
  - id: nerc-arena
    alt: The NERC arena, a white floor with a black line grid, with the robot and tree-marked blocks at different positions.
    caption: The contest arena.
  - id: nerc-payload
    alt: Close view of the robot's payload mechanism holding a wooden block, on the grid.
    caption: The payload mechanism.
  - id: nerc-navigation
    alt: The robot moving along the grid lines between blocks inside the walled arena.
    caption: Navigating on the grid.
clips: [nerc-arena]
diagram: nerc
how:
  - title: Plan on a grid
    text: The robot selects a grid map for the course, which sets the route to each planting position.
  - title: Follow the route
    text: A QTR-8A sensor array reads the black lines, and PID control keeps the robot on them.
  - title: Plant
    text: A purpose-built mechanism carries the tree-marked blocks and places them in the arena.
notClaimed:
  - This is a competition prototype, built for the contest arena and its rules.
questions:
  - q: What does the tree-planting robot do?
    a: It follows a grid of lines on the contest arena, works out where to plant and places tree-marked blocks with its own mechanism.
  - q: How does it follow the course?
    a: A QTR-8A sensor array reads the black lines, and PID control keeps the robot on them.
sources:
  - label: TechXpert engineering portfolio, tree-planting robot
    url: https://www.techxpert.io/portfolio
seo:
  title: Tree-planting competition robot
  description: A competition robot by WhiteHat Design Studio for NERC that follows a line grid with a QTR-8A array and PID control and places tree-marked blocks.
---

The tree-planting robot is a competition robot WhiteHat Design Studio built for the National Engineering Robotics Contest. The contest set a planting course: a walled arena, a grid of black lines and blocks marked as trees. The robot had to find its way around the grid and put each block where it belonged.
