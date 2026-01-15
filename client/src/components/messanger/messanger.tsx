import Cards from "../Cards/Cards";
import "./messanger.css";
import { useEffect, useRef, useState } from "react";
import type MessageType from "../../type/MessageType";

type placeholderType = {
  text: string;
  name: string;
};

const initialPlaceholder = {
  text: "Écrit ton souhait, une blague ou quoi que ce soit d'autre...",
  name: "Signe si tu sohuet...",
  color: "",
};

const colors = [
  "var(--Soft-Rose)",
  "var(--Lavender)",
  "var(--Mint-Green)",
  "var(--Sky-Blue)",
  "var(--Butter-Yellow)",
  "var(--Peach)",
];

function Messanger() {
  const [inputContent, setInputContent] = useState<MessageType>({
    message: "",
    user_name: null,
    color: "",
  });
  const [messagesFromBackend, setMessagesFromBackend] = useState<MessageType[]>(
    [],
  );
  const [placeholders, setPlaceholders] =
    useState<placeholderType>(initialPlaceholder);

  const messagesRef = useRef<HTMLDivElement>(null);

  const handleInputs = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;

    const indx = Math.floor(Math.random() * colors.length);

    setInputContent((prev) => {
      return {
        ...prev,
        [name === "content" ? "message" : name]: value,
        color: colors[indx],
      };
    });
  };

  useEffect(() => {
    fetchAllMessages();
  }, []);

  async function fetchData() {
    try {
      const res = await fetch("http://localhost:3310/api/messanger", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(inputContent),
      });

      if (!res.ok) throw new Error("Insert Failed");

      const newMessage = await res.json();
      console.log("Message inserted", newMessage);

      setInputContent({ message: "", user_name: null, color: "" });
      await fetchAllMessages();
    } catch (err) {
      console.error("Error", err);
    }
  }

  async function fetchAllMessages() {
    try {
      const res = await fetch("http://localhost:3310/api/messanger");
      const message = await res.json();
      setMessagesFromBackend(message);
    } catch (err) {
      console.error("GET Error", err);
    }
  }

  return (
    <>
      <section className="main-section">
        <div className="main-container">
          <h1 className="title">Wish Keeper for Kevin</h1>
          <h2 className="sub-title">Partage tes vœux, pensées ou blagues</h2>
          <form className="message-input-wraper">
            <textarea
              className="text-input"
              placeholder={placeholders.text}
              name="content"
              value={inputContent.message}
              onChange={handleInputs}
            />
            <input
              className="name-input"
              type="text"
              placeholder={placeholders.name}
              name="user_name"
              value={inputContent.user_name || ""}
              onChange={handleInputs}
            />
            <button
              type="submit"
              className="add-button"
              onClick={(e) => {
                e.preventDefault();
                setPlaceholders(initialPlaceholder);
                fetchData();

                messagesRef.current?.scrollIntoView({
                  behavior: "smooth",
                  block: "end",
                });
              }}
            >
              Ajouter un Vœu
            </button>
          </form>
        </div>
      </section>
      <section className="printable" ref={messagesRef}>
        <div className="message-content" id="printable">
          {/* {!messagesFromBackend.length && (
            <p className="ent-message">
              Sois le premier à dire quelque chose...
            </p>
          )} */}
          {messagesFromBackend
            .filter((i) => i.message !== "")
            .map((m) => (
              <Cards message={m} key={m.id} />
            ))}
        </div>
        <div className="print-button">
          {messagesFromBackend.length ? (
            <button type="button" onClick={() => window.print()}>
              Imprimer la Page
            </button>
          ) : (
            <p className="sub-title">Be the first one to say something...</p>
          )}
        </div>
      </section>
    </>
  );
}

export default Messanger;
