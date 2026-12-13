import crypto from "node:crypto"
import threads_list from "../threads/threads_list.js"

// @ts-check
/**
 * @param {import('node:http').ServerResponse} response
 */
export default function route_async(
  response
) {
  return crypto.pbkdf2('pw', 'salt', 100_000, 64, 'sha512', () => {
    const threads = threads_list();
    return response.end(JSON.stringify({ count: threads.length, threads }, null, 2) + '\n');
  });
}
