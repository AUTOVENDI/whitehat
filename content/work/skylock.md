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
does: Finds drones in live camera feeds, predicts where each one is going and keeps a gimbal camera on it, from the operator's console or on its own.
facts: skylock
anchors: [skylock]
photos:
  - id: skylock-console
    screen: true
    alt: The SKYLOCK desktop application in auto track. A red box marks a small drone against a pale sky, with its detection score above it, and a cross marks the centre of the view. A small circle sits just ahead of the drone, where the software predicts it is going. Gimbal angles run down the left side, and an inset on the right shows the camera gimbal on its tripod outdoors.
    caption: The console in auto track, with the gimbal itself in the inset.
  - id: skylock-gimbal
    alt: The camera gimbal from behind, out of focus in the foreground of a garden, with a small drone in a clear sky above the trees.
    caption: The gimbal outdoors, with a drone above the trees.
clips: [skylock-tracking]
diagram: skylock
how:
  - title: Watch the sky
    text: The camera on the gimbal streams its video over RTSP to the ground control station.
  - title: Find the drone
    text: A YOLO26 detection model, from Ultralytics and run through TensorRT, finds drones in each frame and scores how sure it is.
  - title: Predict its path
    text: A Kalman filter predicts where the drone is going, and the console marks that point on screen beside the drone.
  - title: Keep it in view
    text: The console offers a joystick, pointer tracking and auto track. In auto track the gimbal follows the drone on its own, with no operator needed.
notClaimed:
  - No detection range, accuracy or response time is published yet. They will appear here once measured, with their conditions.
  - The readings on screen in the photograph and the clip are moments from one run, not measured results.
questions:
  - q: What is SKYLOCK?
    a: SKYLOCK is a drone detection and tracking system designed and built by WhiteHat Design Studio. It is a ground control station that finds drones in live camera feeds and turns a camera gimbal to keep them in view.
  - q: Can SKYLOCK follow a drone on its own?
    a: Yes. The first phase was remote operation, with the operator steering from the console. The second was full autonomy. In auto track the gimbal follows the drone with no operator needed.
  - q: Which AI model does SKYLOCK use?
    a: A YOLO26 detection model from Ultralytics, run through TensorRT, finds drones in each frame, and a Kalman filter predicts where each one is going.
  - q: Is this SKYLOCK connected to other drone products with the same name?
    a: No. This SKYLOCK is WhiteHat Design Studio's own system. It has no connection with any other company or product that uses the name.
sources:
  - label: WhiteHat Design Studio, the SKYLOCK project description and tracking recording, 2026
  - label: TechXpert engineering portfolio, SKYLOCK, 2026
seo:
  title: SKYLOCK drone detection and tracking
  description: A ground control station that finds drones in live video with YOLO26 and TensorRT, predicts their path with a Kalman filter and keeps a gimbal camera on them.
---

SKYLOCK is a drone detection and tracking system designed and built by WhiteHat Design Studio. It keeps a camera on a drone. Video from the camera on the gimbal reaches the ground control station, a detection model finds the drone in each frame, and the gimbal turns to keep it in view while the operator watches the console.

We built it in two phases. The first was remote operation: the operator steers from the console, at a distance from the equipment. The second was full autonomy: SKYLOCK picks up a drone and moves by itself to follow it, with no operator needed.

It joins three inputs. A is the physical system, with its STM32 control hardware. B is the console, a PySide6 desktop application with the live view, the controls and the tracking readouts. C is the detection and prediction that find the drone in every frame.
