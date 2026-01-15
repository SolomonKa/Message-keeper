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
        {message.user_name !== null ? (
          <p className="card-author">{message.user_name}</p>
        ) : (
          <p className="card-author">Anonymous</p>
        )}
      </div>
    </>
  );
}

export default Cards;
