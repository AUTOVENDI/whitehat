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
  - visual odometry and SLAM
  - onboard language model
  - face tracking
  - gamepad remote control
does: Navigates a mapped building, tracks faces and holds a conversation with an onboard language model, built around a Raspberry Pi 5.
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
    text: HARP drives itself on a predefined map, using visual odometry and SLAM. A gamepad takes over when an operator needs it.
  - title: Face the person
    text: A camera in the head finds faces, and the head turns to follow the person in front of it.
  - title: Hold a conversation
    text: An onboard language model answers in real time, on the robot itself.
  - title: Show it
    text: Two screens, an expressive face and a display on the body, show people what the robot is doing.
notClaimed:
  - No measured result is published yet. Navigation accuracy, response time and running time will appear here once measured, with their conditions.
questions:
  - q: What is HARP?
    a: HARP is an assistive humanoid robot designed and built by WhiteHat Design Studio, for reception, guidance and research into how people and robots work together.
  - q: What computer does HARP use?
    a: HARP is built around a Raspberry Pi 5, and its language model runs on the robot itself.
  - q: Can HARP find its own way around a building?
    a: Yes. It drives itself on a predefined map, using visual odometry and SLAM, and a gamepad takes over when an operator needs it.
sources:
  - label: WhiteHat Design Studio, project page, 2026
    url: https://www.whitehatdesignstudio.com/project_details.html
  - label: TechXpert engineering portfolio, HARP
    url: https://www.techxpert.io/portfolio
seo:
  title: HARP assistive humanoid robot
  description: A humanoid robot built around a Raspberry Pi 5 that navigates a mapped building, tracks faces and holds a conversation with an onboard language model.
---

HARP is an assistive humanoid robot designed and built by WhiteHat Design Studio. It is a platform for reception, guidance and research into how people and robots work together. It is modular, built to be set up for different settings.

It joins two inputs. A is the robot itself: the base, the head, the screens and the computing on board, built around a Raspberry Pi 5. C is what lets it behave like a host rather than a kiosk: navigation on a predefined map, a camera that finds the person in front of it, and a language model that answers without leaving the robot.
