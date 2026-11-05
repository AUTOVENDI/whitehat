// System diagrams, one per project, drawn from known facts only (brief
// section 3: "Where no photograph exists, draw a true system diagram from
// known facts using traces"). Every label traces back to the project's
// sources in content/work. Coordinates are in SVG units, 440 wide.

export interface DNode {
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
  sub?: string[];
  core?: boolean;
  concept?: boolean;
}
export interface DWire {
  points: [number, number][];
  label?: { x: number; y: number; text: string; anchor?: 'start' | 'middle' | 'end' };
}
export interface Diagram {
  title: string;
  desc: string;
  width: number;
  height: number;
  nodes: DNode[];
  wires: DWire[];
  legends?: { x: number; y: number; text: string; anchor?: 'start' | 'middle' | 'end' }[];
  caption?: string;
}

const node = (x: number, y: number, w: number, h: number, label: string, sub: string[] = [], extra: Partial<DNode> = {}): DNode => ({ x, y, w, h, label, sub, ...extra });
const down = (x: number, y1: number, y2: number): [number, number][] => [[x, y1], [x, y2]];

export const diagrams: Record<string, Diagram> = {
  skylock: {
    title: 'How SKYLOCK fits together',
    desc: 'The camera on the gimbal streams live video over RTSP to the ground control station. There a YOLO26 model, from Ultralytics and run through TensorRT, finds the drone in each frame, and a Kalman filter predicts where it is going. The STM32 control hardware turns the gimbal towards the prediction, which moves the camera, and the loop starts again. The operator console, a PySide6 desktop application, shows the live view and the tracking readouts and offers a joystick, pointer tracking and auto track.',
    width: 440,
    height: 322,
    nodes: [
      node(24, 0, 176, 66, 'Gimbal camera', ['Live video', 'over RTSP']),
      node(240, 0, 200, 66, 'Operator console', ['PySide6: joystick,', 'pointer, auto track']),
      node(24, 116, 416, 66, 'Ground control station', ['YOLO26 on TensorRT finds the drone,', 'a Kalman filter predicts its path'], { core: true }),
      node(24, 236, 176, 82, 'Control hardware', ['STM32: turns', 'the gimbal to', 'the prediction']),
      node(240, 236, 200, 66, 'Console readouts', ['Detection score,', 'tracking error']),
    ],
    wires: [
      { points: down(112, 66, 116) },
      { points: down(340, 66, 116), label: { x: 352, y: 96, text: 'mode, steering' } },
      { points: down(112, 182, 236) },
      { points: down(340, 182, 236) },
      { points: [[24, 277], [8, 277], [8, 33], [24, 33]], label: { x: 14, y: 96, text: 'loop' } },
    ],
    caption: 'Drawn from the project descriptions and what the console shows on screen.',
  },

  'quality-platform': {
    title: 'How the quality inspection platform fits together',
    desc: 'Inspection on the floor feeds a web app built in React and TypeScript. The web app talks to an API in Node.js and Express, with secure sign-in and audit logs, which stores records in PostgreSQL with Supabase. From the API come the managers\' dashboards, the admin portal for teams, bag models, shifts and QR codes, and reports exported to Excel and PDF.',
    width: 440,
    height: 416,
    nodes: [
      node(70, 0, 300, 66, 'Inspection on the floor', ['Logs the defect, marks the fault,', 'accepts, reworks or rejects']),
      node(70, 110, 300, 50, 'Web app', ['React, TypeScript, Tailwind CSS']),
      node(0, 204, 250, 66, 'API', ['Node.js and Express,', 'secure sign-in, audit logs'], { core: true }),
      node(290, 212, 150, 50, 'Database', ['PostgreSQL, Supabase']),
      node(0, 330, 136, 50, 'Dashboards', ['Recharts']),
      node(152, 330, 136, 82, 'Admin portal', ['Teams, bag', 'models, shifts,', 'QR codes']),
      node(304, 330, 136, 50, 'Reports', ['Excel and PDF']),
    ],
    wires: [
      { points: down(220, 66, 110) },
      { points: [[220, 160], [220, 182], [125, 182], [125, 204]] },
      { points: [[250, 237], [290, 237]] },
      { points: down(68, 270, 330) },
      { points: down(220, 270, 330) },
      { points: [[240, 270], [240, 300], [372, 300], [372, 330]] },
    ],
    caption: 'Drawn from the project description. The client and its screens are not shown.',
  },

  harp: {
    title: 'How HARP fits together',
    desc: 'Vision for face tracking and visual odometry, and a gamepad for remote control, feed HARP\'s onboard computing, built around a Raspberry Pi 5. On board, it runs the language model and navigation on a predefined map, using SLAM. It turns the head towards the person, drives the mobile base, shows a face and a body screen, and answers in real time.',
    width: 440,
    height: 290,
    nodes: [
      node(0, 0, 200, 66, 'Vision', ['Face tracking,', 'visual odometry']),
      node(240, 0, 200, 50, 'Gamepad', ['Remote control']),
      node(20, 116, 400, 66, 'Onboard computing', ['Built around a Raspberry Pi 5:', 'language model, SLAM, navigation'], { core: true }),
      node(0, 236, 104, 50, 'Head', ['Turns to you']),
      node(112, 236, 104, 50, 'Base', ['Drives itself']),
      node(224, 236, 104, 50, 'Screens', ['Face, body']),
      node(336, 236, 104, 50, 'Conversation', ['In real time']),
    ],
    wires: [
      { points: down(100, 66, 116) },
      { points: down(340, 50, 116) },
      { points: down(52, 182, 236) },
      { points: down(164, 182, 236) },
      { points: down(276, 182, 236) },
      { points: down(388, 182, 236) },
    ],
  },

  'auto-vendi': {
    title: 'How Auto Vendi fits together',
    desc: 'The phone app sends the order and destination, and a depth camera under the lid sees the way. Navigation and detection, with visual SLAM, YOLOv8 and obstacle avoidance, drive the four wheels on their linked suspension. When the delivery arrives, the app releases the compartment lock and the person lifts the lid.',
    width: 440,
    height: 310,
    nodes: [
      node(0, 0, 200, 66, 'Phone app', ['Order and', 'destination']),
      node(240, 0, 200, 50, 'Depth camera', ['Under the lid']),
      node(40, 120, 360, 66, 'Navigation and detection', ['Visual SLAM, YOLOv8,', 'obstacle avoidance'], { core: true }),
      node(0, 240, 200, 66, 'Drive', ['Four wheels on a', 'linked suspension']),
      node(240, 240, 200, 66, 'Compartment', ['Locked on the way,', 'released by the app']),
    ],
    wires: [
      { points: down(100, 66, 120) },
      { points: down(340, 50, 120) },
      { points: down(100, 186, 240) },
      { points: down(340, 186, 240), label: { x: 352, y: 218, text: 'lock release' } },
    ],
    caption: 'The depth camera is the sensor visible under the lid in the photograph.',
  },

  scenescribe: {
    title: 'How SceneScribe fits together',
    desc: 'The wearer presses a button and asks a question into the microphone, and the headset camera captures the scene. The question becomes text. An explainer agent reads the image with the question, a wellness agent works on the reply, and text to speech plays it through the earphones. Separately, the cane, with an ESP32 for obstacle detection, connects to a Wi-Fi access point that the headset\'s Raspberry Pi creates.',
    width: 440,
    height: 564,
    nodes: [
      node(0, 0, 200, 66, 'Button, microphone', ["The wearer's", 'question']),
      node(240, 0, 200, 66, 'Headset camera', ['The scene in', 'front of them']),
      node(0, 110, 200, 50, 'Speech to text', ['The question as text']),
      node(60, 204, 320, 66, 'Explainer agent', ['Reads the image with', 'the question'], { core: true }),
      node(60, 310, 320, 50, 'Wellness agent', ['Works on the reply']),
      node(60, 400, 320, 50, 'Text to speech', ['Spoken through earphones']),
      node(0, 494, 200, 66, 'Cane, ESP32', ['Obstacle', 'detection']),
      node(240, 494, 200, 66, 'Headset Pi', ['Its own Wi-Fi', 'access point']),
    ],
    wires: [
      { points: down(100, 66, 110) },
      { points: down(100, 160, 204) },
      { points: down(340, 66, 204) },
      { points: down(220, 270, 310) },
      { points: down(220, 360, 400) },
      { points: [[200, 527], [240, 527]], label: { x: 220, y: 519, text: 'Wi-Fi', anchor: 'middle' } },
    ],
  },

  reflex: {
    title: 'How the ReFlex control loop works',
    desc: 'An EMG sensor reads the forearm muscle signal. A moving average and a threshold, calibrated at start-up, decide whether the change is big enough to act on. If the hand is closed, the motors drive back until the fingers reach their rest position. If it is open, the palm camera and a MobileNetV2 model running through TensorFlow Lite on a Raspberry Pi 5 choose a pinch or tripod grip, and the finger motors close until each encoder reaches its limit or the finger stalls. Then the loop starts again.',
    width: 440,
    height: 556,
    nodes: [
      node(60, 0, 320, 50, 'EMG sensor', ['Forearm muscle signal']),
      node(60, 94, 320, 66, 'Moving average, threshold', ['Calibrated at start-up', 'to the wearer']),
      node(0, 204, 240, 34, 'Hand closed?'),
      node(270, 196, 150, 50, 'Open the hand', ['Motors back to rest']),
      node(0, 282, 240, 66, 'Palm camera, Pi 5', ['MobileNetV2 on', 'TensorFlow Lite'], { core: true }),
      node(0, 392, 240, 50, 'Grip', ['Pinch or tripod']),
      node(0, 486, 240, 66, 'Close the fingers', ['Stop on encoder limit', 'or stall']),
    ],
    wires: [
      { points: down(220, 50, 94) },
      { points: down(120, 160, 204) },
      { points: [[240, 221], [270, 221]], label: { x: 255, y: 213, text: 'yes', anchor: 'middle' } },
      { points: down(120, 238, 282), label: { x: 130, y: 265, text: 'no' } },
      { points: down(120, 348, 392) },
      { points: down(120, 442, 486) },
      { points: [[240, 519], [432, 519], [432, 25], [380, 25]], label: { x: 424, y: 290, text: 'loop', anchor: 'end' } },
      { points: [[420, 221], [432, 221]] },
    ],
  },

  bovine: {
    title: 'How Bovine Sense fits together',
    desc: 'The ear tag, a real 3D-printed part with its own ID and QR code, is the base. Temperature monitoring and a phone app for herd records and alerts are part of the concept.',
    width: 440,
    height: 274,
    nodes: [
      node(80, 0, 280, 66, 'Ear tag A00027', ['3D-printed, its own ID', 'and QR code']),
      node(80, 110, 280, 50, 'Temperature monitoring', ['Concept'], { concept: true }),
      node(80, 204, 280, 66, 'Phone app', ['Herd records and alerts,', 'concept'], { concept: true }),
    ],
    wires: [{ points: down(220, 66, 110) }, { points: down(220, 160, 204) }],
    caption: 'Built: the tag. Concept: the sensing and the app.',
  },

  nerc: {
    title: 'How the tree-planting robot fits together',
    desc: 'A grid map selected for the course sets the route. A QTR-8A sensor array reads the black grid lines and PID control keeps the robot on them, driving it along the grid, while a purpose-built payload mechanism carries and places the tree-marked blocks.',
    width: 440,
    height: 280,
    nodes: [
      node(80, 0, 280, 50, 'Grid map', ['Selected for the course']),
      node(0, 96, 200, 66, 'QTR-8A array', ['Reads the black', 'grid lines']),
      node(240, 96, 200, 66, 'PID control', ['Keeps the robot', 'on the line'], { core: true }),
      node(0, 210, 200, 50, 'Drive', ['Moves along the grid']),
      node(240, 210, 200, 66, 'Payload mechanism', ['Carries and places', 'the blocks']),
    ],
    wires: [
      { points: [[300, 50], [300, 73], [340, 73], [340, 96]] },
      { points: [[200, 129], [240, 129]] },
      { points: down(340, 162, 210) },
      { points: [[260, 162], [260, 186], [100, 186], [100, 210]] },
    ],
  },
};
