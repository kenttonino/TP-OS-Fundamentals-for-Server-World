import { parentPort, workerData } from "node:worker_threads"
import Logger from "../../utils/logger.js"

function fibonacci(num) {
  if (num <= 1) {
    return num;
  } else {
    const compute_fibonacci = fibonacci(num - 1) + fibonacci(num - 2)
    Logger.info(`fibonacci num: ${compute_fibonacci}`);
    return compute_fibonacci;
  }
}

const result = fibonacci(workerData);
parentPort.postMessage(result);
