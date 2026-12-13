import cluster from "node:cluster"
import process from "node:process"
import http from "node:http"
import { availableParallelism } from "node:os"
import Logger from "../utils/logger.js"

if (cluster.isPrimary) {
  Logger.info(`Primary process ${process.pid} is running.`);

  for (let i = 0; i < availableParallelism; i++) {
    Logger.info(`CPU: ${i}`);
    cluster.fork();
  }

  cluster.on("exit", (worker) => {
    Logger.info(`Worker ${worker.process.pid} died.`);
  })
} else {
  http.createServer((_, response) => {
    response.writeHead(200);
    response.end("Hello world \n");
  }).listen(8000);
}
