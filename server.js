const http = require("http");
const os = require("os");
const fs = require("fs").promises;
const path = require("path");

const PORT = 3000;

const server = http.createServer(async (req, res) => {
  if (req.url === "/" && req.method === "GET") {
    const osData = {
      type: os.type(),
      hostname: os.hostname(),
      cpu_count: os.cpus().length,
      total_memory_mb: Math.floor(os.totalmem() / 1024 / 1024),
      uptime_hours: (os.uptime() / 3600).toFixed(2),
    };

    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify(osData));
  } else if (req.url === "/view" && req.method === "GET") {
    try {
      const filePath = path.join(__dirname, "assets", "week1.html");
      const data = await fs.readFile(filePath);
      const osData = {
        type: os.type(),
        hostname: os.hostname(),
        cpu_num: os.cpus().length,
        total_mem: Math.floor(os.totalmem() / 1024 / 1024) + " MB",
        uptime_hours: (os.uptime() / 3600).toFixed(2),
      };
      html = data
        .toString()
        .replace("{{type}}", osData.type)
        .replace("{{hostname}}", osData.hostname)
        .replace("{{cpu_num}}", osData.cpu_num)
        .replace("{{total_mem}}", osData.total_mem)
        .replace("{{uptime_hours}}", osData.uptime_hours);

      res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
      res.end(html);
    } catch (err) {
      res.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
      res.end("error: file not found");
    }
  } else if (req.url === "/health" && req.method === "GET") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ status: "ok" }));
  } else {
    res.writeHead(404, { "Content-Type": "application/json" });
    res.end(
      JSON.stringify({
        error: "Not Found",
        message: "요청하신 경로를 찾을 수 없습니다.",
      }),
    );
  }
});

// 서버 실행 (0.0.0.0으로 설정하면 외부 모든 IP에서 접속 허용)
server.listen(PORT, "0.0.0.0", () => {});
