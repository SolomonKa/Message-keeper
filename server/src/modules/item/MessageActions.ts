import type { RequestHandler } from "express";

import MessageRepository from "./messageRepository";

const add: RequestHandler = async (req, res, next) => {
  try {
    const InputContent = req.body;
    console.log(InputContent);

    const insertId = await MessageRepository.create(InputContent);

    console.log("succesfully added with ID", insertId);

    res.status(201).json({
      succes: true,
      id: insertId,
      message: "Message added Successfuly",
    });
  } catch (err) {
    console.log("Error inserting message");
    next(err);
  }
};

const brows: RequestHandler = async (req, res, next) => {
  try {
    const messages = await MessageRepository.readAll();

    res.json(messages);
  } catch (err) {
    console.log("Error inserting message");
    next(err);
  }
};

export default { add, brows };
