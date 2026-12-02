import http from "node:http";
import fs from "node:fs";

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
  const processId = process.pid;
  console.log(`Server PID: ${processId}`)

  if (request.method === 'GET' && request.url === '/info') {
    const threads = listThreads();
    response.writeHead(200, { 'Content-Type': 'application/json' });
    return response.end(JSON.stringify({ count: threads.length, threads }, null, 2) + '\n');
  }

  response.writeHead(404);
  response.end();
}).listen(3000, () => {
  console.log(`Server Port: 3000`);
});
