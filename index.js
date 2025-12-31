const http = require("http");

const PORT = 8080;

const server = http.createServer((req, res) => {
  console.log(`${req.method} ${req.url}`);

  res.writeHead(200, {
    "Content-Type": "text/plain",
  });

  res.end("Hello World");
});

server.listen(PORT, () => {
  console.log(`Server is listening on port ${PORT}`);
});
