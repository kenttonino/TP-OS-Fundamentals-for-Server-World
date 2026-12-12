import fs from "node:fs";

// @ts-check
/**
 * @param number port
 */
export default function details(port) {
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

  console.log(`Process ID: ${pid}`);
  console.log(`Process Threads: ${threads}`)
  console.log(`Process Total Memory: ${residentSetSize()} MB`)
  console.log(`Server Port: ${port}`)
  console.log('Demo: Worker Threads')
}
