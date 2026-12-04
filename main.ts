const fs = require('fs');
const path = require('path');

// Angle: a whole week of office self-care you can read faster than one actual stretch break.
const TEXT = "SEVEN-DAY DESK-BREAK PLAN (5 min/day, no equipment). Day 1 Neck + shoulders: slow neck half-circles 5 each way, shoulder rolls 10, chest opener against a door frame 30 sec x2. Day 2 Eyes + posture: 20-20-20 eye rest, chin tucks 8, seated spinal twist 20 sec/side. Day 3 Wrists + hands: prayer stretch 20 sec, finger spreads 10, wrist circles 8 each way. Day 4 Hips + glutes: standing hip circles 6/side, glute squeezes 10 x 5 sec, calf raises 12. Day 5 Back: cat-cow seated 8, shoulder-blade squeezes 10, side bends 5/side. Day 6 Breathing reset: box breathing 4-4-4-4 for 2 min, then slow neck rolls. Day 7 Full loop: 30 sec each of neck rolls, chest opener, twist, calf raises, box breathing. Safety: move slowly, stop at any sharp pain, keep stretches gentle - no bouncing.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, 'entry.txt'), TEXT + '\n');
