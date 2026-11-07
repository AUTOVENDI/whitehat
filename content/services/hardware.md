---
letter: A
name: Hardware
short: Boards, firmware and machines
demo: hardware
order: 1
line: Machines that survive the real world.
includes: Robotics and autonomous platforms, embedded systems on STM32 and ESP32, motor control, sensors and communications, IoT devices, mechanical design and industrial automation.
without: The board fails in the field.
intro: WhiteHat Design Studio designs and builds robots and embedded systems in Pakistan, the boards, the firmware and the mechanics, for the day they leave the lab. Prototypes are easy. Deployments are the job.
audiences:
  - who: Founders and CTOs at robotics and device companies
    fear: The prototype never becomes a product.
    answer: You have a demo. We make it survive the real world, starting with the riskiest part.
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
    text: Cameras, depth sensors, muscle-signal (EMG) sensing and line sensors, and the links between devices.
  - title: IoT devices
    text: Small connected devices and what they talk to. SceneScribe's cane carries an ESP32 that joins the headset's own Wi-Fi access point.
  - title: Mechanical design
    text: Frames, enclosures, mechanisms and printed parts. The ReFlex fingers are 3D-printed in TPU 95A and pulled closed by strings, like tendons.
evidence: [skylock, harp, auto-vendi, reflex, scenescribe, tree-planting-robot]
connections:
  - to: B
    title: Hardware and software
    text: Auto Vendi's compartment lock is released from a phone app. The lock, the robot and the app are one prototype, so the button and the lock agree.
  - to: C
    title: Hardware and AI
    text: HARP runs its language model on the robot itself, so the conversation happens on board, and the computing, the power and the model all have to fit together.
  - to: D
    title: Hardware and growth
    text: A device that works and nobody knows about has still failed. When the hardware is ready, growth is how buyers hear about it, in claims the engineers who built it would sign.
limits: [hardware-no-volume, hardware-no-certify]
faqs:
  - q: Are you a robotics company?
    a:
      text: Yes. We design and build robots and the systems around them. HARP is an assistive humanoid robot, Auto Vendi is a delivery robot, and SKYLOCK keeps a camera gimbal on a moving drone.
  - q: Do you do STM32 and ESP32 firmware development?
    a:
      text: Yes. SKYLOCK uses STM32 control hardware, and the SceneScribe cane carries an ESP32 that joins the headset's own Wi-Fi access point. Our guide on choosing between the two explains when each one fits.
  - q: Which microcontrollers and boards do you work with?
    a:
      text: STM32 and ESP32 for embedded control and communications, and Raspberry Pi 5 where a system needs Linux and onboard AI. HARP is built around a Raspberry Pi 5, and ReFlex runs its grip model on one.
  - q: Can you take our prototype and make it reliable?
    a:
      text: You have a demo. We make it survive the real world. We define what working means, prototype the riskiest part first, and test it where it will live.
  - q: Do you design circuit boards?
    a:
      text: Yes. The boards, the firmware and the mechanics are all input A, and the design files and bills of materials are yours at handover.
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
  title: Robotics and embedded systems design
  description: Robotics, embedded systems on STM32 and ESP32, motor control, sensors, IoT devices and mechanical design. WhiteHat Design Studio, Pakistan.
---
