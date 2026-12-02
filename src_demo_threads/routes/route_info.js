import list_threads from "../threads/list.js";

// @ts-check
/**
 * @param {import('node:http').ServerResponse} response
 */
export default function route_info(response) {
  const threads = list_threads();

  response.writeHead(200, { "Content-Type": "application/json" });
  return response.end(
    JSON.stringify({ count: threads.length, threads }, null, 2) + "\n",
  );
}
