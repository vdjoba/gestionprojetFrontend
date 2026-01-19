import "dotenv/config";
import express from "express";
import cors from "cors";
import usersRouter from "./routes/users.js";
import projectsRouter from "./routes/projects.js";
import forumRouter from "./routes/forum.js";
import eventsRouter from "./routes/events.js";
import healthRouter from "./routes/health.js";
import { initDb } from "./db.js";

const app = express();
const port = process.env.PORT || 3000;  // ✅ CORRECT
const originList = (process.env.ALLOWED_ORIGIN || "*").split(",").map(s=>s.trim());

app.use(cors({
  origin: function (origin, cb) {
    if (!origin || originList.includes("*") || originList.includes(origin)) return cb(null, true);
    return cb(new Error("Not allowed by CORS"));
  },
  methods: ["GET","POST","PUT","DELETE","OPTIONS"],
  allowedHeaders: ["Content-Type"]
}));
app.options("*", cors());
app.use(express.json());

// ROUTES API
app.use("/api/users", usersRouter);
app.use("/api/projects", projectsRouter);
app.use("/api/forum", forumRouter);
app.use("/api/events", eventsRouter);
app.use("/api/health", healthRouter);

// INIT DB + START SERVER
initDb()
  .then(() => {
    app.listen(port, () => {
      console.log(`✅ Backend GestionProjet démarré sur le port ${port}`);
    });
  })
  .catch((err) => {
    console.error("❌ Erreur d'initialisation de la base", err);
    process.exit(1);
  });

export default app;
