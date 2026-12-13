import { rmSync } from "node:fs";
import Eleventy from "@11ty/eleventy";
process.env.NODE_ENV = "production";
rmSync("_site", { recursive: true, force: true });
await new Eleventy().write();
