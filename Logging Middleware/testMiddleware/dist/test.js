import { log } from './loggingMiddleware.js';
import 'isomorphic-fetch'; // Polyfill fetch for Node.js
async function runTest() {
    console.log('Starting logging middleware test...');
    await log({
        stack: 'frontend',
        level: 'info',
        package: 'middleware',
        message: 'This is a test log from a simple Node.js script.',
    });
    console.log('Test finished. Check the output above.');
}
runTest();
