import http from "node:http";
import fs from "node:fs";
import crypto from "node:crypto"

const port = 3000;

function listThreads() {
  return fs.readdirSync(`/proc/${process.pid}/task`).flatMap((taskId) => {
    try {
      const name = fs.readFileSync(`/proc/${process.pid}/task/${taskId}/comm`, 'utf8').trim();
      const stat = fs.readFileSync(`/proc/${process.pid}/task/${taskId}/stat`, 'utf8');
      const state = stat.slice(stat.lastIndexOf(')') + 2).split(' ')[0];
      return [{ taskId: Number(taskId), name, state}];
    } catch {
      return [];
    }
  })
}

http.createServer((request, response) => {
  // -------------------------------------------------------------- //
  // Should return the default number of threads in a Node program. //
  // -------------------------------------------------------------- //
  if (request.method === 'GET' && request.url === '/info') {
    const threads = listThreads();
    response.writeHead(200, { 'Content-Type': 'application/json' });
    return response.end(JSON.stringify({ count: threads.length, threads }, null, 2) + '\n');
  }

  // ------------------------------------------------------------------ //
  // Should trigger the libuv pool and increase the thread count by +4.
  // ------------------------------------------------------------------ //
  if (request.method === 'GET' && request.url === '/async') {
    return crypto.pbkdf2('pw', 'salt', 100_000, 64, 'sha512', () => {
      const threads = listThreads();
      return response.end(JSON.stringify({ count: threads.length, threads }, null, 2) + '\n');
    });
  }

  response.writeHead(404);
  response.end();
}).listen(port, () => {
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
});
