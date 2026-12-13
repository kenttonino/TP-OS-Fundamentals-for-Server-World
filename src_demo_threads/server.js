import http from "node:http";
import route_404 from "./routes/route_404.js"
import route_info from "./routes/route_info.js"
import route_async from "./routes/route_async.js"
import process_details from "./process/process_details.js"
import Logger from "../utils/logger.js"

const port = 3000;

http.createServer((request, response) => {
  // -------------------------------------------------------------- //
  // Should return the default number of threads in a Node program. //
  // -------------------------------------------------------------- //
  if (request.method === "GET" && request.url === "/info") {
    Logger.route("GET", "/info");
    return route_info(response);
  }

  // ------------------------------------------------------------------ //
  // Should trigger the libuv pool and increase the thread count by +4. //
  // ------------------------------------------------------------------ //
  if (request.method === "GET" && request.url === "/async") {
    Logger.route("GET", "/async");
    return route_async(response);
  }

  Logger.error("Route Not Found");
  return route_404(response);
}).listen(port, () => {
  // ------------------------------- //
  //  Obtain the number of threads.  //
  // ------------------------------- //
  process_details(port);
});
