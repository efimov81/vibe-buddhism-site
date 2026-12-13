import server from "@11ty/eleventy-dev-server";
import { production } from "../site.ts";
server.getServer("preview", "_site", { pathPrefix: production.pathname }).serve(8081);
