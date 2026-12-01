const http = require("http");

const server = http.createServer((req, res) => {
    console.log("Request received. Waiting 60 seconds...");

    setTimeout(() => {
        res.writeHead(200, {
            "Content-Type": "text/plain"
        });

        res.end("OK - response delayed by 60 seconds");
    }, 60000);
});

server.listen(process.env.PORT || 3000, "0.0.0.0");