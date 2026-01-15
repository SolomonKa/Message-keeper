import type MessageType from "../../type/MessageType";
import "./Cards.css";

type CardProps = {
  message: MessageType;
};

const colors = [
  "var(--Soft-Rose)",
  "var(--Lavender)",
  "var(--Mint-Green)",
  "var(--Sky-Blue)",
  "var(--Butter-Yellow)",
  "var(--Peach)",
];

function Cards({ message }: CardProps) {
  const indx = Math.floor(Math.random() * colors.length);
  const randomColor = colors[indx];
  console.log(randomColor);

  return (
    <>
      <div className="card" style={{ backgroundColor: randomColor }}>
        <p>{message.message}</p>
        {message.user_name !== "" ? (
          <p className="card-author">{message.user_name}</p>
        ) : (
          "Anonimous"
        )}
      </div>
    </>
  );
}

export default Cards;
