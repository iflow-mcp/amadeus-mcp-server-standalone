#!/usr/bin/env node
import { main } from './index.js';

// Start stdio server
main().catch((error: unknown) => {
  console.error('Fatal error:', error);
  process.exit(1);
});