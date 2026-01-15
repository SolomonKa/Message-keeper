import AbstractSeeder from "./AbstractSeeder";

class MessageSeeder extends AbstractSeeder {
  constructor() {
    super({ table: "message", truncate: true });
  }

  run() {
    for (let i = 0; i < 10; i += 1) {
      const fakeMessage = {
        user_name: this.faker.internet.username(),
        message: this.faker.lorem.paragraphs(2),
      };

      // Insert the fakeItem data into the 'item' table
      this.insert(fakeMessage); // insert into item(title, user_name)
    }
  }
}

// Export the MessageSeeder class
export default MessageSeeder;
