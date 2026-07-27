# Build a Database-Connected Web App

A from-scratch beginner project that connects a real Express web app to a real database. You start with a working app that keeps its notes in a plain array — and watch every note vanish the instant the server restarts. From there you wire SQLite into the app, create a table, and rebuild each route to read and write the database instead of memory. Along the way you learn parameterized queries and exactly why string-concatenated SQL is a security hole (SQL injection), then complete the full CRUD cycle — create, read, update, delete — over one notes table, all driven from web routes and rendered into the page. The payoff is the moment your data is still there after you kill and restart the server. This is where the SQL you learned in theory becomes a persistent application. One table, no ORM, no auth — just the durable foundation under every real web app.

Built step-by-step with [KhwajaLabs Build](https://khwajalabs.com).

## Stack
- JavaScript
- Node.js
- Express
- SQLite
- SQL
