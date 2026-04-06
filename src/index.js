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

// Middleware to parse JSON bodies
app.use(express.json());

function generateRandomToken() {
    return Math.random().toString(36).slice(2);
}

const users = []; // In-memory user storage (for demonstration only)

// Root route
app.get("/", (req, res) => {
    res.send("Hello world");
});

app.post("/signup", (req, res) => {
    const username = req.body.username;
    const password = req.body.password;

    users.push({
        username: username,
        password: password
    });

    res.json({ 
        message: "User is signed up" 
    });

    console.log(users);
});

// Sign-in route
// This route checks the provided username and password from the request bodyagainst the in memory stored users
// If a match is found, a random token is generated and stored with the user, and a success message along with the token is returned in the response. If no match is found, an error message is returned indicating invalid credentials.
app.post("/signin", (req, res) => {
    const username = req.body.username;
    const password = req.body.password;

    const user = users.find(u => u.username === username && u.password === password);

    if (user) {
        const token = generateRandomToken();
        user.token = token; // Store token with user
        res.json({ 
            message: "User signed in successfully",
            token: token 
        });
        console.log(users);
    } else {
        res.status(401).json({ 
            message: "Invalid credentials" 
        });
        console.log(users);
    }
});

//authenticated route or endpoint
// This route requires a valid token in the headers to access the user's profile
// The token is checked against the stored tokens in the users array to verify authentication
// If the token is valid, the user's profile information is returned; otherwise, an error message is sent
app.get("/profile", (req, res) => {
    const token = req.headers.token;

    const user = users.find(u => u.token === token);

    if (user) {
        res.json({ 
            message: "Profile retrieved successfully",
            user: {
                username: user.username,
                password: user.password
            }
        });
    } else {
        res.status(401).json({ 
            message: "Invalid token" 
        });
    }
});

// 404 handler (correct replacement for "*" route)
app.use((req, res) => {
    res.status(404).sendFile(path.join(__dirname, "frontend", "404.html"));
});

// Start server
app.listen(port, () => {
    console.log(`Server running on port localhost:${port}`);
});
