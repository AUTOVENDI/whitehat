---
title: HARP, an assistive humanoid robot
name: HARP
kind: case-study
order: 2
summary: A humanoid robot that finds its own way through a building, turns to face the person in front of it and holds a conversation on its own onboard computer.
sector: Assistive robotics
inputs: [A, C]
builtWith:
  - Raspberry Pi 5
  - Visual odometry and SLAM
  - Onboard language model
  - Face tracking
  - Gamepad remote control
does: Navigates a mapped building, tracks faces and holds a conversation, all on a Raspberry Pi 5.
facts: harp
anchors: [harp]
photos:
  - id: harp-front
    alt: HARP, a white and dark blue humanoid robot with a screen for a face and a second screen on its body, standing on a tiled floor. The AUTOVENDI II delivery robot and a roll-up banner stand behind it.
    caption: HARP in the studio, full height, with Auto Vendi II behind it.
  - id: harp-demo
    alt: HARP in a lab with its face and body screens lit, as people stand near it.
    caption: The assembled robot in a lab demonstration.
  - id: harp-face-tracking
    alt: HARP's head on a bench beside a laptop that shows the camera view used for face tracking.
    caption: The head and its camera during face tracking development.
  - id: harp-mobility
    alt: HARP's mobile base, a black frame carrying a laptop, on a tiled floor, with a gamepad held in the foreground.
    caption: The mobile base under gamepad control.
clips: [harp-interaction, harp-face-tracking, harp-mobility]
diagram: harp
how:
  - title: Find its way
    text: Visual odometry and SLAM build a map, and HARP drives itself through the building on it. A gamepad takes over when an operator needs it.
  - title: Face the person
    text: A camera in the head finds faces, and the head turns to follow the person in front of it.
  - title: Hold a conversation
    text: An onboard language model answers in real time, on the robot's own Raspberry Pi 5.
  - title: Show it
    text: Two screens, an expressive face and a display on the body, show people what the robot is doing.
notClaimed:
  - No measured result is published yet. Navigation accuracy, response time and running time will appear here once measured, with their conditions.
  - HARP's camera is used to find and follow faces. It does not classify people.
sources:
  - label: WhiteHat Design Studio, project page, 2026
    url: https://www.whitehatdesignstudio.com/project_details.html
  - label: TechXpert engineering portfolio, HARP
    url: https://www.techxpert.io/portfolio
seo:
  title: HARP, an assistive humanoid robot
  description: HARP navigates a mapped building, tracks faces and holds a conversation on an onboard language model, all on a Raspberry Pi 5. Hardware and AI by WhiteHat Design Studio.
---

HARP is a platform for reception, guidance and research into how people and robots work together. It is modular, built to be set up for different settings.

It joins two inputs. A is the robot itself: the base, the head, the screens and the Raspberry Pi 5 that runs it. C is what lets it behave like a host rather than a kiosk: navigation that builds its own map, a camera that finds the person in front of it, and a language model that answers without leaving the robot.
