import fs from "node:fs";
import Logger from "../../utils/logger.js"

// @ts-check
/**
 * @param number port
 */
export default function process_details(port) {
  const pid = process.pid;

  // ------------------------------- //
  //  Obtain the number of threads.  //
  // ------------------------------- //
  const status = fs.readFileSync(`/proc/${pid}/status`, `utf8`);
  const threads = Number(status.match(/^Threads:\s+(\d+)/m)[1]);

  // --------------------------------------------------------- //
  //  Obtain the current total memory.                         //
  //  Note memory increase / varies once threads are working.  //
  // --------------------------------------------------------- //
  const residentSetSize = () => (process.memoryUsage.rss() / 1024 / 1024).toFixed(1);

  Logger.info(`Process ID: ${pid}`);
  Logger.info(`Process Threads: ${threads}`)
  Logger.info(`Process Total Memory: ${residentSetSize()} MB`)
  Logger.info(`Server Port: ${port}`)
  Logger.info('Demo: Worker Threads')
}
