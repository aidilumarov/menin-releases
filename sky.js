import { skyAt } from './platform.js';

// The sky follows the visitor's clock, like the app's cockpit.
document.getElementById('sky')?.setAttribute('data-sky', skyAt(new Date().getHours()));
