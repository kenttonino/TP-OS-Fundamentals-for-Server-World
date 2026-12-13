import { Worker, isMainThread } from "node:worker_threads"

/**
 * @param {number} num
 */
export function fibonacci_worker(num) {
  const cwd = process.cwd();

  if (isMainThread) {
    return new Promise((resolve, reject) => {
      const worker = new Worker(
        `${cwd}/src_demo_worker_threads/worker_threads/fibonacci.js`,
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
