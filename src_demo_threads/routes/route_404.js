import list_threads from "../threads/list.js";

// @ts-check
/**
 * @param {import('node:http').ServerResponse} response
 */
export default function route_404(response) {
  response.writeHead(404, { "Content-Type": "application/json" });
  return response.end(
    JSON.stringify({ message: "Route not found." }, null, 2) + "\n",
  );
}
