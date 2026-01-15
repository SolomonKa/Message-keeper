import type MessageType from "../../type/MessageType";
import "./Cards.css";

type CardProps = {
  message: MessageType;
};

function Cards({ message }: CardProps) {
  return (
    <>
      <div className="card" style={{ backgroundColor: message.color }}>
        <p className="card-message">{message.message}</p>
        {message.user_name !== "" ? (
          <p className="card-author">{message.user_name}</p>
        ) : (
          "Anonymous"
        )}
      </div>
    </>
  );
}

export default Cards;
