import http from "node:http"

const port = 3000

http.createServer((_, response) => response.end()).listen(port, () => {
  const pid = process.pid;
  console.log(`PID: ${pid}`);
  console.log(`Server Port: ${port}`)
})
