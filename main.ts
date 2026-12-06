import { deliverEdition } from './src/deliver.ts';

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const result = deliverEdition(outputDir);
console.log(`entry.png ready: ${result.width}x${result.height}, ${result.bytes} bytes`);
