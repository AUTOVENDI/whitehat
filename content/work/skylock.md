---
title: SKYLOCK, a drone detection and tracking system
name: SKYLOCK
kind: case-study
order: 0
summary: A ground control station that finds drones in live camera feeds and turns a camera gimbal to keep them in view, first steered by an operator and then on its own.
sector: Aerial surveillance
inputs: [A, B, C]
builtWith:
  - YOLO26 with Ultralytics
  - TensorRT
  - Kalman filter prediction
  - RTSP camera feeds
  - PySide6 desktop application
  - STM32 control hardware
does: Finds drones in live camera feeds, predicts where each one is going and turns a gimbal to keep it in view, from the operator's console or on its own.
facts: skylock
anchors: [skylock]
photos:
  - id: skylock-console
    alt: The SKYLOCK desktop application in auto track. A red box marks a small drone against a pale sky, with its detection score above it, and a cross marks the centre of the view. A small circle sits just ahead of the drone, where the software predicts it is going. Gimbal angles run down the left side, and an inset on the right shows the camera gimbal on its tripod outdoors.
    caption: The console in auto track, with the gimbal itself in the inset.
  - id: skylock-gimbal
    alt: The camera gimbal from behind, out of focus on its tripod in a garden, with a small drone in a clear sky above the trees.
    caption: The gimbal outdoors, with a drone above the trees.
clips: [skylock-tracking]
diagram: skylock
how:
  - title: Watch the sky
    text: The camera on the gimbal streams its video over RTSP to the ground control station.
  - title: Find the drone
    text: A YOLO26 detection model, from Ultralytics and run through TensorRT, finds drones in each frame and scores how sure it is.
  - title: Stay ahead of it
    text: A Kalman filter predicts where the drone will be next, so the gimbal turns towards where it is going, not where it was.
  - title: Keep it in view
    text: The STM32 control hardware turns the gimbal. The console offers a joystick, pointer tracking and auto track, in which the gimbal follows the drone on its own.
notClaimed:
  - No detection range, accuracy or response time is published yet. They will appear here once measured, with their conditions.
  - The readings on screen in the photograph and the clip are moments from one run, not measured results.
sources:
  - label: WhiteHat Design Studio, project page, 2026
    url: https://www.whitehatdesignstudio.com/project_details.html
  - label: TechXpert engineering portfolio, SKYLOCK
    url: https://www.techxpert.io/portfolio
seo:
  title: SKYLOCK drone detection and tracking system
  description: A ground control station that finds drones in live camera feeds with YOLO26 and TensorRT, predicts their path with a Kalman filter and turns a gimbal to follow them.
---

SKYLOCK keeps a camera on a drone. Video from the camera on the gimbal reaches the ground control station, a detection model finds the drone in each frame, and the gimbal turns to keep it in view while the operator watches the console.

We built it in two phases. The first was remote operation: the operator steers from the console, at a distance from the equipment. The second was full autonomy: SKYLOCK picks up a drone and moves by itself to follow it, with no operator needed.

It joins three inputs. A is the hardware: the camera gimbal and the STM32 control hardware. B is the console, a PySide6 desktop application with the live view, the controls and the tracking readouts. C is the detection and prediction that keep the drone in the frame.
