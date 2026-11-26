let http = require('http');
//import http from "http";

http.createServer(function (req, res) {
  res.writeHead(200, {'Content-Type': 'text/plain'});
  res.end('Hello World!');
}).listen(3200, () => {
  console.log("Server running at http://localhost:3200");
})