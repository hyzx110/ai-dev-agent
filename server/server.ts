import express from "express";
import cors from "cors";

import { runWorkflow } from "../src/workflow";

const app = express();

app.use(cors());
app.use(express.json());

app.post("/run", async (req, res) => {
  try {
    const { task } = req.body;

    const result = await runWorkflow(task);

    res.json({
      success: true,
      data: result,
    });
  } catch (err: any) {
    res.status(500).json({
      success: false,
      error: err.message,
    });
  }
});

app.listen(3000, () => {
  console.log("MVP Running At http://localhost:3000");
});
