// What is in the workbench: one repository across the four inputs. The code is
// written for this page. It is real code, in the languages named, and the
// previews beside it run: src/scripts/workbench.ts simulates the motor loop and
// the Kalman filter below in the visitor's browser, with the same equations.
// Silkscreen rule from the brand book: if it is not true, it is not printed.
import type { InputKey } from './site';
import { highlightLine, type Lang } from './highlight';

export type FileId = 'readme' | 'motor' | 'phone' | 'web' | 'track' | 'flow' | 'sql';
export type PreviewId = 'gate' | 'motor' | 'apps' | 'track' | 'flow' | 'report';

export interface WbFile {
  id: FileId;
  name: string;
  folder: string;
  input?: InputKey;
  lang: Lang;
  langName: string;
  preview: PreviewId;
  previewTitle: string;
  /** The command the terminal shows for this file. */
  command: string;
  code: string;
  /** Line numbers to walk through while it runs, 1-based. */
  runLines: number[];
}

export const FOLDERS: { name: string; input?: InputKey; label: string }[] = [
  { name: '', label: 'whitehat-studio' },
  { name: 'hardware', input: 'A', label: 'hardware' },
  { name: 'software', input: 'B', label: 'software' },
  { name: 'ai', input: 'C', label: 'ai' },
  { name: 'growth', input: 'D', label: 'growth' },
];

export const FILES: WbFile[] = [
  {
    id: 'readme',
    name: 'README.md',
    folder: '',
    lang: 'markdown',
    langName: 'Markdown',
    preview: 'gate',
    previewTitle: 'The output',
    command: 'cat README.md',
    runLines: [1, 3, 10],
    code: `# One system

Four inputs, one repository. Open a file and run it.

- hardware: the loop that moves the motor
- software: the app and the dashboard
- ai: the tracker and the automation
- growth: the report that shows it worked

y = hardware and software and ai and growth`,
  },
  {
    id: 'motor',
    name: 'motor_control.c',
    folder: 'hardware',
    input: 'A',
    lang: 'c',
    langName: 'C',
    preview: 'motor',
    previewTitle: 'Step response, simulated here',
    command: 'make sim',
    runLines: [15, 16, 17, 18, 19, 25, 26],
    code: `// Position loop for one motor on an STM32.
// A timer runs it 1,000 times a second.
#define KP 8.00f
#define KI 0.50f
#define KD 0.80f
#define DT 0.001f
#define TORQUE_MAX 2.0f

static float integral, last_error;

static float clamp(float x, float lo, float hi) {
    return x < lo ? lo : x > hi ? hi : x;
}

float pid_step(float goal, float angle) {
    float error = goal - angle;
    integral += error * DT;
    float rate = (error - last_error) / DT;
    last_error = error;
    return clamp(KP * error + KI * integral + KD * rate,
                 -TORQUE_MAX, TORQUE_MAX);
}

void TIM2_IRQHandler(void) {
    TIM2->SR = 0;
    motor_set_torque(pid_step(goal_angle, encoder_read()));
}`,
  },
  {
    id: 'phone',
    name: 'InspectionScreen.tsx',
    folder: 'software',
    input: 'B',
    lang: 'tsx',
    langName: 'TypeScript',
    preview: 'apps',
    previewTitle: 'The phone and the dashboard',
    command: 'npm run app',
    runLines: [3, 4, 6, 9, 10],
    code: `// The inspector's screen. One job, one result, one button.
export function InspectionScreen({ batch }: { batch: Batch }) {
  const [result, setResult] = useState<Result>('pass');
  const send = useRecord(batch.id);

  return (
    <Screen title={\`Batch \${batch.id}\`}>
      <Choice value={result} onChange={setResult} options={['pass', 'fault']} />
      <Button onPress={() => send({ result, at: Date.now() })}>
        Send
      </Button>
    </Screen>
  );
}`,
  },
  {
    id: 'web',
    name: 'Dashboard.tsx',
    folder: 'software',
    input: 'B',
    lang: 'tsx',
    langName: 'TypeScript',
    preview: 'apps',
    previewTitle: 'The phone and the dashboard',
    command: 'npm run web',
    runLines: [3, 4, 8, 9, 10],
    code: `// The manager's screen reads the same records as the phone.
export function Dashboard({ line }: { line: string }) {
  const records = useLive(\`lines/\${line}/records\`);
  const faults = records.filter((r) => r.result === 'fault');

  return (
    <Page title={\`Line \${line}\`}>
      <Stat label="Inspected" value={records.length} />
      <Stat label="Faults" value={faults.length} />
      <Bars data={groupByHour(records)} />
      <Table rows={records.slice(0, 5)} />
    </Page>
  );
}`,
  },
  {
    id: 'track',
    name: 'track.py',
    folder: 'ai',
    input: 'C',
    lang: 'python',
    langName: 'Python',
    preview: 'track',
    previewTitle: 'A Kalman filter, running here',
    command: 'python track.py',
    runLines: [14, 15, 19, 20, 21, 22],
    code: `import numpy as np

class Tracker:
    """Follows one object from noisy detections, frame by frame."""

    def __init__(self, dt=1 / 60):
        self.x = np.zeros(4)  # position and velocity
        self.P = np.eye(4) * 500
        self.F = np.eye(4) + np.array([[0, 0, dt, 0], [0, 0, 0, dt], [0] * 4, [0] * 4])
        self.H = np.eye(2, 4)
        self.Q = np.diag([0.5, 0.5, 120, 120])
        self.R = np.eye(2) * 64

    def predict(self):
        self.x = self.F @ self.x
        self.P = self.F @ self.P @ self.F.T + self.Q
        return self.x[:2]

    def update(self, z):
        y = z - self.H @ self.x
        S = self.H @ self.P @ self.H.T + self.R
        K = self.P @ self.H.T @ np.linalg.inv(S)
        self.x = self.x + K @ y
        self.P = (np.eye(4) - K @ self.H) @ self.P`,
  },
  {
    id: 'flow',
    name: 'enquiry.flow.yaml',
    folder: 'ai',
    input: 'C',
    lang: 'yaml',
    langName: 'YAML',
    preview: 'flow',
    previewTitle: 'One run of the automation',
    command: 'flow run enquiry-to-quote',
    runLines: [6, 9, 11, 13, 15, 18],
    code: `# An enquiry comes in. A person approves what goes out.
name: enquiry-to-quote
on: whatsapp.message

steps:
  - read:
      model: language-model
      extract: [item, quantity, needed_by]
  - match:
      customer: crm.find(message.sender)
  - check:
      stock: inventory.count(item)
  - draft:
      reply: templates/quote.md
  - ask:
      person: sales-lead
      action: approve
  - send:
      via: whatsapp
      save_to: crm`,
  },
  {
    id: 'sql',
    name: 'enquiries.sql',
    folder: 'growth',
    input: 'D',
    lang: 'sql',
    langName: 'SQL',
    preview: 'report',
    previewTitle: 'The report, from sample rows',
    command: 'psql -f enquiries.sql',
    runLines: [2, 6, 7, 8, 9],
    code: `-- The report starts with the number that counts.
SELECT channel,
       count(*)                          AS enquiries,
       count(*) FILTER (WHERE qualified) AS qualified,
       count(*) FILTER (WHERE sold)      AS sales
FROM   enquiries
WHERE  received_at >= now() - interval '30 days'
GROUP  BY channel
ORDER  BY qualified DESC;`,
  },
];

/** The values the sliders change. */
const BINDS: [RegExp, string, string][] = [
  [/(#define <\/span>)?KP <span class="tk-n">8\.00f<\/span>/, 'KP', '8.00'],
  [/KI <span class="tk-n">0\.50f<\/span>/, 'KI', '0.50'],
  [/KD <span class="tk-n">0\.80f<\/span>/, 'KD', '0.80'],
];

export function highlightedLines(f: WbFile): string[] {
  return f.code.split('\n').map((line) => {
    let html = highlightLine(line, f.lang);
    if (f.id === 'motor') {
      for (const [re, key, value] of BINDS) {
        html = html.replace(re, (m) => m.replace(`<span class="tk-n">${value}f</span>`, `<span class="tk-n"><span data-bind="${key}">${value}</span>f</span>`));
      }
    }
    if (f.id === 'sql') html = html.replace('30 days', '<span data-bind="range">30 days</span>');
    // Where the code wraps, on narrow screens, a long call may break after its
    // opening bracket rather than leave its first line empty. No tag holds one.
    return html.replace(/([([])(?![^<]*>)/g, '$1<wbr>');
  });
}
