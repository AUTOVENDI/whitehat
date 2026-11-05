---
letter: C
name: AI
order: 3
line: Intelligence that runs where the work is.
includes: Real-time computer vision, detection and tracking, onboard language models and edge deployment.
without: The model works in the lab and not on the floor.
intro: We put models on the device that needs them, whether that is a robot, a hand, a headset or a camera on a line. A model only counts when it works on data from where it will run.
audiences:
  - who: Founders and CTOs at robotics and device companies
    fear: The prototype never becomes a product.
    answer: Models sized for the robot's own computer, so the machine still works when the network does not.
  - who: Heads of operations and quality leads
    fear: A model that works in the lab and not on the floor.
    answer: Your line's cameras and light are what the model has to handle, so that is what it is tested on.
build:
  - title: Real-time computer vision
    text: Cameras that understand what they see, fast enough to act on. HARP finds faces and turns its head towards the person in front of it.
  - title: Detection and tracking
    text: Finding objects in each frame and following each one between frames, so a system can count, follow or avoid them. Auto Vendi runs YOLOv8 detection alongside its mapping.
  - title: Onboard language models
    text: Conversation and description close to the person. HARP holds a conversation on its own Raspberry Pi 5, and SceneScribe answers a spoken question about what its camera sees.
  - title: Edge deployment
    text: Models sized for the hardware they run on. ReFlex runs a custom-trained MobileNetV2 through TensorFlow Lite on a Raspberry Pi 5 to choose a grip.
evidence: [harp, auto-vendi, reflex, scenescribe]
connections:
  - to: A
    title: AI and hardware
    text: In ReFlex the palm camera, the model and the finger motors are one loop. See the object, choose a pinch or tripod grip, close the fingers, stop on encoder feedback.
  - to: B
    title: AI and software
    text: SceneScribe's agents sit inside a workflow. Record the question, capture the image, turn speech into text, ask the agents, speak the answer.
  - to: D
    title: AI and growth
    text: Claims about AI need conditions. We write them the way we measure them, so a buyer's engineer can check them.
limits: [ai-conditions, ai-real-data, no-emotion-recognition]
faqs:
  - q: Does the model run on the device or in the cloud?
    a:
      text: Where the work needs it. HARP runs its language model on the robot's own Raspberry Pi 5, and ReFlex runs its grip model through TensorFlow Lite on a Raspberry Pi 5 in the hand.
  - q: What does detection and tracking mean in practice?
    a:
      text: Detection finds objects in each camera frame. Tracking follows each one from frame to frame, so a system can count them, follow them or keep clear of them.
  - q: How do you measure accuracy?
    a:
      claim: ai-conditions
  - q: Do you build face or emotion recognition?
    a:
      claim: no-emotion-recognition
seo:
  title: Computer vision, edge AI and onboard language models
  description: Real-time computer vision, detection and tracking, onboard language models and edge deployment on robots, wearables and production lines. WhiteHat Design Studio, offices in Pakistan and the UK.
---
