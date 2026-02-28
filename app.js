const express = require("express");
const app = express();
app.use(express.json());

// Repositorios
const BacklogRepository = require("./src/repositories/backlog.repository");
const UndoRepository = require("./src/repositories/undo.repository");
const QueueRepository = require("./src/repositories/queue.repository");

const backlogRepository = new BacklogRepository();
const undoRepository = new UndoRepository();
const queueRepository = new QueueRepository();

// Services
const BacklogService = require("./src/services/backlog.service");
const UndoService = require("./src/services/undo.service");
const QueueService = require("./src/services/queue.service");

const backlogService = new BacklogService(backlogRepository, undoRepository);
const undoService = new UndoService(undoRepository);
const queueService = new QueueService(queueRepository, backlogRepository);

// Controllers
const backlogController = require("./src/controllers/backlog.controller")(backlogService);
const undoController = require("./src/controllers/undo.controller")(undoService);
const queueController = require("./src/controllers/queue.controller")(queueService);

// Rutas
app.use("/backlog", backlogController);
app.use("/undo", undoController);
app.use("/queue", queueController);

// Servidor
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
