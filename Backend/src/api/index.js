const http = require('http');

const server = http.createServer((req, res) => {
  res.end("Backend funcionando ");
});

server.listen(4002, () => {
  console.log("Servidor corriendo en puerto 4002");
});