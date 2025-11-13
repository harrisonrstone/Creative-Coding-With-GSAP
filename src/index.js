// This is the code being run on webflow, anything coded must be added here

import { Clock } from "./clock.js";
import { reveal } from "./helpers/reveal.js";

const clock = new Clock(".hero_clock");
reveal();