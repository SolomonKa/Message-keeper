import express from "express";

const router = express.Router();

// Define item-related routes
import MessageActions from "./modules/item/MessageActions";

router.post("/api/messanger", MessageActions.add);
router.get("/api/messanger", MessageActions.brows);

/* ************************************************************************* */

export default router;
