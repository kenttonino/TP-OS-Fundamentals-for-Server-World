import http from "node:http";
import route_404 from "./routes/route_404.js"
import process_details from "./process/details.js"

const port = 3000;

http.createServer((_, response) => {
  return route_404(response);
}).listen(port, () => {
  // ------------------------------- //
  //  Obtain the number of threads.  //
  // ------------------------------- //
  process_details(port);
});
