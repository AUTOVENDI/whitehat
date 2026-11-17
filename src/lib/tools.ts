// What we build with, grouped by input, and where each one was used. Every
// entry comes from a project's own "built with" list in content/work, so a tool
// only appears here if a published project used it.
import type { InputKey } from './site';

export interface Tool {
  name: string;
  /** Work ids that used it. */
  work: string[];
}

/** The apps whose Figma files are in our design records (owner's "Deployment
 *  App Details" and design library, 17 Nov 2026). U-Grade has none on record. */
const FIGMA = ['prymo-sports', 'belius', 'els', 'earlybird-finds', 'my-inner-circle', 'sociepro-ai', 'arezio', 'snapestate', 'seek'];

export const TOOLS: { input: InputKey; title: string; tools: Tool[] }[] = [
  {
    input: 'A',
    title: 'Hardware',
    tools: [
      { name: 'STM32', work: ['skylock'] },
      { name: 'ESP32', work: ['scenescribe'] },
      { name: 'Raspberry Pi 5', work: ['harp', 'reflex'] },
      { name: 'PID control', work: ['tree-planting-robot'] },
      { name: 'EMG sensing', work: ['reflex'] },
      { name: 'Fusion 360', work: ['reflex'] },
      { name: 'SolidWorks', work: ['reflex'] },
    ],
  },
  {
    input: 'B',
    title: 'Software',
    tools: [
      { name: 'React', work: ['quality-inspection-platform'] },
      { name: 'TypeScript', work: ['quality-inspection-platform'] },
      { name: 'Tailwind CSS', work: ['quality-inspection-platform'] },
      { name: 'Node.js', work: ['quality-inspection-platform'] },
      { name: 'Express', work: ['quality-inspection-platform'] },
      { name: 'PostgreSQL', work: ['quality-inspection-platform'] },
      { name: 'Supabase', work: ['quality-inspection-platform'] },
      { name: 'Recharts', work: ['quality-inspection-platform'] },
      { name: 'PySide6', work: ['skylock'] },
      { name: 'Figma', work: FIGMA },
      { name: "eBay's API", work: ['earlybird-finds'] },
      { name: 'Stripe', work: ['arezio'] },
    ],
  },
  {
    input: 'C',
    title: 'AI',
    tools: [
      { name: 'YOLO26', work: ['skylock'] },
      { name: 'YOLOv8', work: ['auto-vendi'] },
      { name: 'TensorRT', work: ['skylock'] },
      { name: 'Kalman filter', work: ['skylock'] },
      { name: 'Visual SLAM', work: ['auto-vendi', 'harp'] },
      { name: 'MobileNetV2', work: ['reflex'] },
      { name: 'TensorFlow Lite', work: ['reflex'] },
      { name: 'Vision-language models', work: ['scenescribe'] },
      { name: 'Onboard language models', work: ['harp'] },
      { name: 'Gazebo', work: ['auto-vendi'] },
    ],
  },
];
