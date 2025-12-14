import express from "express";
import cors from "cors";
import httpProxy from "http-proxy";
const proxy = httpProxy.createProxyServer();

const app = express();
app.use(cors());

app.get("/", (req, res) =>
  res.json({ message: "API Gateway health is OK ✅" })
);

app.use("/auth", (req, res) => {
  proxy.web(req, res, { target: "http://localhost:3001" });
});
app.use("/category", (req, res) => {
  proxy.web(req, res, { target: "http://localhost:3002" });
});

const PORT = 8000;
app.listen(PORT, () => console.log(`🚀 API Gateway started on port ${PORT}`));
