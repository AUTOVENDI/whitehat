---
title: ReFlex, a prosthetic hand that chooses its grip
name: ReFlex
kind: research
order: 5
summary: A research prototype of a prosthetic hand that starts moving on the wearer's muscle signal and uses a camera in the palm to choose the grip.
sector: Assistive robotics
inputs: [A, C]
builtWith:
  - Raspberry Pi 5
  - MobileNetV2 on TensorFlow Lite
  - EMG sensing
  - encoder feedback
  - TPU 95A printed fingers
  - Fusion 360, SolidWorks, Prusa Slicer
  - Python, C and C++
does: Reads forearm muscle signals, chooses a pinch or tripod grip from what the palm camera sees, and stops each finger on encoder feedback.
facts: reflex
photos:
  - id: reflex-hand
    alt: The ReFlex hand, a pale flexible hand on a dark forearm sleeve with a small camera in its palm, reaching towards a person's hand.
    caption: The hand, with the camera in its palm.
  - id: reflex-lab
    alt: The ReFlex hand standing upright on a laboratory bench, with test instruments behind it.
    caption: The laboratory prototype on the bench.
diagram: reflex
how:
  - title: Calibrate
    text: At start-up the hand calibrates to the wearer's EMG signal and sets its threshold.
  - title: Sense intent
    text: An EMG sensor reads forearm muscle activity. A moving average smooths it, and a change above the threshold starts a movement.
  - title: See the object
    text: If the hand is open, the camera in the palm looks at the object. A custom-trained MobileNetV2 model, running through TensorFlow Lite on a Raspberry Pi 5, chooses the grip, such as pinch or tripod.
  - title: Close and stop
    text: The motors for that grip drive the string-driven fingers closed, and each one stops when its encoder reaches its limit or the finger stalls.
  - title: Open
    text: The next signal drives the motors back until the fingers reach their rest position.
notClaimed:
  - ReFlex is a laboratory research prototype. It is not a medical device.
  - Grip accuracy is not quoted here.
questions:
  - q: What is ReFlex?
    a: ReFlex is a research prototype of a prosthetic hand, designed and built by WhiteHat Design Studio. It starts moving on the wearer's muscle signal and uses a camera in the palm to choose the grip.
  - q: How does ReFlex choose a grip?
    a: The camera in the palm looks at the object, and a custom-trained MobileNetV2 model, running through TensorFlow Lite on a Raspberry Pi 5, chooses a grip such as pinch or tripod.
  - q: Is ReFlex a medical device?
    a: No. ReFlex is a laboratory research prototype. It is not a medical device.
sources:
  - label: TechXpert engineering portfolio, ReFlex
    url: https://www.techxpert.io/portfolio
seo:
  title: ReFlex prosthetic hand prototype
  description: ReFlex, a prosthetic hand prototype by WhiteHat Design Studio, moves on EMG muscle signals and picks a grip with a palm camera and a model on a Raspberry Pi 5.
---

ReFlex is a research prototype of a prosthetic hand, designed and built by WhiteHat Design Studio. The hard part of a hand is not any one input. It is coordinating three: what the wearer intends, what the object in front of them is, and where each finger actually is. ReFlex connects the mechanical design, the electronics and the control software into one working loop on the bench.

The fingers are 3D-printed in TPU 95A, a flexible material, and pulled closed by strings, much as tendons close a hand. A custom sleeve holds the assembly on the forearm.
