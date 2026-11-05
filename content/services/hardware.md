---
letter: A
name: Hardware
order: 1
line: Machines that survive the real world.
includes: Robotics and autonomous platforms, embedded systems on STM32 and ESP32, motor control, sensors and communications, IoT devices, mechanical design and industrial automation.
without: The board fails in the field.
intro: We design the boards, the firmware and the mechanics, and we test them where they will run. Prototypes are easy. Deployments are the job.
audiences:
  - who: Founders and CTOs at robotics and device companies
    fear: The prototype never becomes a product.
    answer: We take the demo and make it survive the real world, starting with the riskiest part and testing it where it will live.
  - who: Software companies meeting hardware
    fear: Firmware is unknown territory.
    answer: We write the firmware and the interface your app talks to, so your team works with messages, not registers.
  - who: Manufacturers and operators
    fear: Vendors who blame each other.
    answer: The sensor, the board and the software that reads them come from one team, so there is nobody else to point at.
build:
  - title: Robots and autonomous platforms
    text: Mobile bases, navigation and the onboard computers that run them. HARP and Auto Vendi both find their own way through a building.
  - title: Embedded systems
    text: Firmware on STM32 and ESP32 for control, sensing and communications, and Raspberry Pi 5 where a system needs Linux and onboard AI.
  - title: Motor control
    text: Drives for wheels, heads and fingers. ReFlex stops each finger on encoder feedback, so the grip ends where it should.
  - title: Sensors and communications
    text: Cameras, depth sensors, muscle-signal (EMG) sensing and line sensors, and the links between devices. SceneScribe's cane joins the headset over its own Wi-Fi access point.
  - title: IoT devices
    text: Small connected devices and the records they feed. Bovine Sense is an ear tag prototype built around animal identity and temperature.
  - title: Mechanical design
    text: Frames, enclosures, mechanisms and printed parts. The ReFlex fingers are 3D-printed in TPU 95A and pulled closed by strings, like tendons.
evidence: [harp, auto-vendi, reflex, scenescribe, bovine-sense, tree-planting-robot]
connections:
  - to: B
    title: Hardware and software
    text: Auto Vendi's compartment locks and unlocks from a phone app. The lock, the robot and the app are one prototype, so the button and the lock agree.
  - to: C
    title: Hardware and AI
    text: HARP runs its language model on the robot's own Raspberry Pi 5, so the conversation happens on the robot, and the board, the power and the model all have to fit together.
  - to: D
    title: Hardware and growth
    text: A device that works and nobody knows about has still failed. When the hardware is ready, growth is how buyers hear about it, in claims the engineers who built it would sign.
limits: [hardware-no-volume, hardware-no-certify]
faqs:
  - q: Which microcontrollers and boards do you work with?
    a:
      text: STM32 and ESP32 for embedded control and communications, and Raspberry Pi 5 where a system needs Linux and onboard AI. HARP and the ReFlex hand both run on a Raspberry Pi 5.
  - q: Can you take our prototype and make it reliable?
    a:
      text: Yes. We agree what working means first, prototype the riskiest part, and test it where it will be used. Prototypes are easy. Deployments are the job.
  - q: Do you do mechanical design as well as electronics?
    a:
      text: Yes. Mechanical design is part of input A. The ReFlex fingers were designed in Fusion 360 and SolidWorks and printed in TPU 95A, and the tree-planting robot carried its own payload mechanism.
  - q: Do we get the schematics, board files and firmware source?
    a:
      claim: files-handover
  - q: Do you manufacture in volume?
    a:
      claim: hardware-no-volume
seo:
  title: Hardware design for robots, embedded systems and IoT
  description: Robotics, embedded systems on STM32 and ESP32, motor control, sensors, IoT devices and mechanical design, tested where they will run. WhiteHat Design Studio, offices in Pakistan and the UK.
---
