// This is the code being run on webflow, anything coded must be added here

// Import created modules here
import { Clock } from "./clock.js";
import { reveal } from "./helpers/reveal.js";
import { Marquee } from "./marquee.js";

// The Code below initializes the imported modules
const clock = new Clock(".hero_clock");
const marqueeElements = document.querySelectorAll(".marquee");
marqueeElements.forEach((marqueeElement) => new Marquee(marqueeElement));
reveal();