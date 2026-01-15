import databaseClient from "../../../database/client";

import type { Result, Rows } from "../../../database/client";

type MessageType = {
  message: string;
  user_name: string | undefined;
};

class MessageRepository {
  async create(Message: MessageType) {
    const { message, user_name } = Message;

    const [result] = await databaseClient.query<Result>(
      "INSERT INTO message (message, user_name) VALUES(?, ?)",
      [message, user_name],
    );

    return result;
  }

  async readAll() {
    const [rows] = await databaseClient.query<Rows>("select * from message");

    return rows;
  }
}

export default new MessageRepository();
