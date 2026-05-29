const express = require("express");
const cors = require("cors");
const Database = require("better-sqlite3");

const app = express();

app.use(cors());
app.use(express.json());

const PORT = 5000;

const db = new Database("database.db");

db.prepare(`
    CREATE TABLE IF NOT EXISTS posts (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        body TEXT NOT NULL
    )
`).run();

const count = db.prepare("SELECT COUNT(*) AS count FROM posts").get();

if (count.count === 0) {
    db.prepare("INSERT INTO posts (title, body) VALUES (?, ?)").run(
        "Резистор",
        "Електричний компонент для обмеження сили струму в колі."
    );

    db.prepare("INSERT INTO posts (title, body) VALUES (?, ?)").run(
        "Конденсатор",
        "Компонент для накопичення електричного заряду."
    );

    db.prepare("INSERT INTO posts (title, body) VALUES (?, ?)").run(
        "Діод",
        "Напівпровідниковий елемент, який пропускає струм в одному напрямку."
    );

    db.prepare("INSERT INTO posts (title, body) VALUES (?, ?)").run(
        "Транзистор",
        "Компонент для підсилення або перемикання електричних сигналів."
    );
}

app.get("/api/posts", (req, res) => {
    const posts = db.prepare("SELECT * FROM posts ORDER BY id DESC").all();

    res.json(posts);
});

app.get("/api/posts/:id", (req, res) => {
    const post = db
        .prepare("SELECT * FROM posts WHERE id = ?")
        .get(req.params.id);

    if (!post) {
        return res.status(404).json({
            message: "Запис не знайдено"
        });
    }

    res.json(post);
});

app.post("/api/posts", (req, res) => {
    const { title, body } = req.body;

    if (!title || !body) {
        return res.status(400).json({
            message: "Потрібно заповнити назву і характеристику"
        });
    }

    const result = db
        .prepare("INSERT INTO posts (title, body) VALUES (?, ?)")
        .run(title, body);

    const newPost = db
        .prepare("SELECT * FROM posts WHERE id = ?")
        .get(result.lastInsertRowid);

    res.status(201).json(newPost);
});

app.delete("/api/posts/:id", (req, res) => {
    const result = db
        .prepare("DELETE FROM posts WHERE id = ?")
        .run(req.params.id);

    if (result.changes === 0) {
        return res.status(404).json({
            message: "Запис не знайдено"
        });
    }

    res.json({
        message: "Компонент видалено"
    });
});

app.listen(PORT, () => {
    console.log(`Server started on port ${PORT}`);
});;