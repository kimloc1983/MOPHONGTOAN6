import express from "express";
import { createServer as createViteServer } from "vite";
import Database from "better-sqlite3";
import path from "path";

const db = new Database("database.sqlite");

// Initialize Database
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE,
    name TEXT,
    avatar TEXT,
    role TEXT DEFAULT 'student',
    completed_lessons TEXT DEFAULT '[]',
    completed_practices TEXT DEFAULT '[]'
  );
`);

// Seed admin if not exists
const admin = db.prepare("SELECT * FROM users WHERE role = 'admin'").get();
if (!admin) {
  db.prepare("INSERT INTO users (username, name, role) VALUES (?, ?, ?)").run("admin", "Quản trị viên", "admin");
}

async function startServer() {
  const app = express();
  app.use(express.json());
  const PORT = 3000;

  // API Routes
  app.post("/api/login", (req, res) => {
    const { username, name, avatar, role } = req.body;
    let user = db.prepare("SELECT * FROM users WHERE username = ?").get(username);
    
    if (!user) {
      const info = db.prepare("INSERT INTO users (username, name, avatar, role) VALUES (?, ?, ?, ?)").run(username, name, avatar, role || 'student');
      user = db.prepare("SELECT * FROM users WHERE id = ?").get(info.lastInsertRowid);
    }
    res.json(user);
  });

  app.get("/api/users", (req, res) => {
    const users = db.prepare("SELECT * FROM users WHERE role = 'student'").all();
    res.json(users);
  });

  app.put("/api/users/:id", (req, res) => {
    const { name, completed_lessons, completed_practices } = req.body;
    db.prepare("UPDATE users SET name = ?, completed_lessons = ?, completed_practices = ? WHERE id = ?").run(name, completed_lessons, completed_practices, req.params.id);
    res.json({ success: true });
  });

  app.delete("/api/users/:id", (req, res) => {
    db.prepare("DELETE FROM users WHERE id = ?").run(req.params.id);
    res.json({ success: true });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(process.cwd(), "dist")));
    app.get("*", (req, res) => {
      res.sendFile(path.join(process.cwd(), "dist/index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
