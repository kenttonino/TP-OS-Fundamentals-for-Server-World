import { Worker, isMainThread } from "node:worker_threads"
import list_threads from "../threads/list.js"

function runFibonacci(num) {
  if (isMainThread) {
    return new Promise((resolve, reject) => {
     const worker = new Worker(
       "/home/kenttonino/Documents/projects/TP-OS-Fundamentals-for-Server-World/src_demo_worker_threads/worker_threads/fibonacci.js",
       {
         workerData: num
       }
     );

     worker.on("message", resolve);
     worker.once("error", reject);
     worker.once("exit", (code) => {
       if (code !== 0) {
         reject(new Error(`Worker stopped with exit code ${code}`));
       }
     });
   });
  }
}

// @ts-check
/**
 * @param {import('node:http').ServerResponse} response
 */
export default async function route_worker(
  response
) {
  const fibonacci_result = await runFibonacci(10);

  const threads = list_threads();
  response.writeHead(200, { 'Content-Type': 'application/json' });
  return response.end(JSON.stringify({ count: threads.length, fibonacci_result, threads }, null, 2) + '\n');
}
