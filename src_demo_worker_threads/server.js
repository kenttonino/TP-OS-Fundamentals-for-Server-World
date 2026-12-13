import http from "node:http";
import route_404 from "./routes/route_404.js"
import process_details from "./process/process_details.js"
import route_info from "./routes/route_info.js"
import route_worker from "./routes/route_worker.js"
import Logger from "../utils/logger.js"

const port = 3000;

http.createServer((request, response) => {
  if (request.method === "GET" && request.url === "/info") {
    Logger.route("GET", "/info")
    return route_info(response);
  }

  if (request.method === "GET" && request.url === "/worker") {
    Logger.route("GET", "/worker");
    return route_worker(response);
  }

  Logger.error("Route Not Found");
  return route_404(response);
}).listen(port, () => {
  // ------------------------------- //
  //  Obtain the number of threads.  //
  // ------------------------------- //
  process_details(port);
});
