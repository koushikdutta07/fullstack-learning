import "dotenv/config";
import express from "express";
import path from "path";
import { fileURLToPath } from "url";

const app = express();

// Recreate __dirname (ESM fix)
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Port fallback
const port = process.env.PORT || 3000;

// Serve static files (optional but useful)
app.use(express.static(path.join(__dirname, "frontend")));

// Root route
app.get("/", (req, res) => {
    res.send("Hello world");
});

// 404 handler (correct replacement for "*" route)
app.use((req, res) => {
    res.status(404).sendFile(path.join(__dirname, "frontend", "404.html"));
});

// Start server
app.listen(port, () => {
    console.log(`Server running on port "localhost:${port}"`);
});
