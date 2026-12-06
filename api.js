const http = require("http");

const users = [
  { id: 1, name: "สมชาย" },
  { id: 2, name: "สมหญิง" }
];

const server = http.createServer((req, res) => {
  if (req.url === "/api/users" && req.method === "GET") {
    res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
    res.end(JSON.stringify(users));
  } else {
    res.writeHead(404);
    res.end("Not Found");
  }
});

server.listen(3000, () => {
  console.log("API running at http://localhost:3000/api/users");
});