// A notes app — now backed by a real SQLite database instead of an array.
const express = require("express");
const db = require("./db");
const app = express();

// Parse form posts (application/x-www-form-urlencoded) into req.body.
app.use(express.urlencoded({ extended: false }));

// Render a list of note rows as the page body (reused by / and /search).
function renderNotes(notes, heading) {
  const items = notes
    .map(
      (n) => `<li>
        <a href="/notes/${n.id}">${n.body}</a>
        <form method="POST" action="/notes/${n.id}/edit">
          <input name="body" value="${n.body}" />
          <button>Save</button>
        </form>
        <form method="POST" action="/notes/${n.id}/delete">
          <button>Delete</button>
        </form>
      </li>`
    )
    .join("");
  return `<h1>${heading}</h1><ul>${items}</ul>
    <form method="GET" action="/search">
      <input name="q" placeholder="Search notes" />
      <button>Search</button>
    </form>
    <form method="POST" action="/notes">
      <input name="body" placeholder="New note" />
      <button>Add</button>
    </form>`;
}

// Read: list every note.
app.get("/", (req, res) => {
  const notes = db.prepare("SELECT id, body FROM notes ORDER BY id").all();
  res.send(renderNotes(notes, "Notes"));
});

// Search: list only notes whose body matches the term, via a parameterized LIKE.
app.get("/search", (req, res) => {
  const term = `%${req.query.q ?? ""}%`; // wrap with % wildcards for "contains"
  const notes = db
    .prepare("SELECT id, body FROM notes WHERE body LIKE ? ORDER BY id")
    .all(term);
  res.send(renderNotes(notes, `Results for "${req.query.q ?? ""}"`));
});

// Read one: fetch a SINGLE note by id with .get(). Guard the missing case.
app.get("/notes/:id", (req, res) => {
  const note = db
    .prepare("SELECT id, body FROM notes WHERE id = ?")
    .get(req.params.id);
  if (!note) {
    return res.status(404).send("<h1>404 — note not found</h1>");
  }
  res.send(`<h1>Note ${note.id}</h1><p>${note.body}</p><a href="/">Back</a>`);
});

// Create: insert the submitted note.
app.post("/notes", (req, res) => {
  db.prepare("INSERT INTO notes (body) VALUES (?)").run(req.body.body);
  res.redirect("/");
});

// Update: change ONE note's body, found by its id.
app.post("/notes/:id/edit", (req, res) => {
  db.prepare("UPDATE notes SET body = ? WHERE id = ?").run(
    req.body.body,
    req.params.id
  );
  res.redirect("/");
});

// Delete: remove ONE note by id.
app.post("/notes/:id/delete", (req, res) => {
  db.prepare("DELETE FROM notes WHERE id = ?").run(req.params.id);
  res.redirect("/");
});

app.listen(3000, () => console.log("http://localhost:3000"));
