import http from "node:http";
import process_details from "./process/details.js";

const port = 3000;

http
  .createServer((_, response) => response.end())
  .listen(port, () => {
    // ------------------------------- //
    //  Obtain the number of threads.  //
    // ------------------------------- //
    process_details(port);
  });
