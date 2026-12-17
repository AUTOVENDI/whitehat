---
title: Auto Vendi, an autonomous delivery robot
name: Auto Vendi
kind: case-study
order: 3
summary: A delivery robot that takes an order from a phone app, drives itself through the building and brings a locked compartment to the person who ordered, who releases it from the app.
sector: Last-mile logistics
inputs: [A, B, C]
builtWith:
  - visual SLAM
  - YOLOv8 object detection
  - Gazebo simulation
  - phone app with compartment locks
does: Maps its route, avoids obstacles and delivers in a locked compartment that the phone app releases.
facts: auto-vendi
anchors: [auto-vendi]
photos:
  - id: auto-vendi
    alt: Auto Vendi II, a white box-shaped robot on four large wheels with a linked suspension, against a black background. A depth camera sits under the lid.
    caption: Auto Vendi II. Four large wheels on a linked suspension, and a depth camera under the lid.
  - id: autovendi-corridor
    alt: Auto Vendi driving along an indoor corridor while a person walks ahead of it.
    caption: Corridor navigation test.
  - id: autovendi-delivery
    alt: Auto Vendi crossing a tiled lobby towards the camera.
    caption: On its way to the person who ordered.
clips: [autovendi-delivery, autovendi-corridor]
diagram: auto-vendi
how:
  - title: Order
    text: The person chooses what they want and where it should go, in a phone app.
  - title: Map and drive
    text: Visual SLAM builds the map as the robot moves, and it plans its route and avoids obstacles as they appear.
  - title: See
    text: YOLOv8 object detection runs alongside the mapping.
  - title: Hand over
    text: The compartment stays locked on the way. When the robot arrives, the app releases the lock and the person lifts the lid.
notClaimed:
  - The published tests are indoors, in corridors and a lobby. The chassis is built for smooth and rough ground, but no outdoor test is published yet.
  - No measured result is published yet.
questions:
  - q: What is Auto Vendi?
    a: Auto Vendi is an autonomous delivery robot designed and built by WhiteHat Design Studio. It takes an order from a phone app, drives itself through the building and brings a locked compartment to the person who ordered.
  - q: How does the person get their delivery?
    a: The compartment stays locked on the way. When the robot arrives, the phone app releases the lock and the person lifts the lid.
  - q: Has Auto Vendi been tested outdoors?
    a: Not in a published test. The published tests are indoors, in corridors and a lobby. The chassis is built for smooth and rough ground.
sources:
  - label: WhiteHat Design Studio, project page, 2026
    url: https://www.whitehatdesignstudio.com/project_details.html
  - label: TechXpert engineering portfolio, Auto Vendi
    url: https://www.techxpert.io/portfolio
seo:
  title: Auto Vendi autonomous delivery robot
  description: Auto Vendi, a delivery robot by WhiteHat Design Studio, maps its route with visual SLAM, avoids obstacles and brings a locked compartment to the person.
---

Auto Vendi is an autonomous delivery robot designed and built by WhiteHat Design Studio. A delivery robot fails in the gaps. The robot can drive perfectly and still be useless if the app cannot tell it where to go, or if the compartment will not release for the right person. Auto Vendi joins three inputs in one prototype: A, the robot and its lock; B, the app that takes the order and releases the lock; C, the mapping and detection that get it there.

The full sequence is on film: an order on the phone, the robot crossing a lobby and a corridor, and at the end the lock released from the phone and the lid lifted by hand.
