// Main file

const http = require("http");

const myserver = http.createServer((req, res) => {
    console.log(req.headers);
    console.log("Request received");
    res.end("Hello from server");
});

myserver.listen(8000, () => {
    console.log("Server is listening on port 8000");
});