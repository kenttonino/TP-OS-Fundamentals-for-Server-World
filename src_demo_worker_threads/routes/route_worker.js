import list_threads from "../threads/list.js"
import { fibonacci_worker } from "../worker_threads/fibonacci_worker.js"

/**
 * @param {import('node:http').ServerResponse} response
 */
export default async function route_worker(
  response
) {
  const fibonacci_result = await fibonacci_worker(10);

  const threads = list_threads();
  response.writeHead(200, { 'Content-Type': 'application/json' });
  return response.end(JSON.stringify({ count: threads.length, fibonacci_result, threads }, null, 2) + '\n');
}
