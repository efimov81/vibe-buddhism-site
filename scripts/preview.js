import server from "@11ty/eleventy-dev-server";
import { production } from "../site.js";
server.getServer("preview", "_site", { pathPrefix: production.pathname }).serve(8081);
