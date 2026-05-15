import {
  useState
} from "react";

import api from "../api/axios";

import ChatMessage
from "./ChatMessage";

export default function ChatBox() {

  const [question, setQuestion] =
    useState("");

  const [messages, setMessages] =
    useState([]);

  const [loading, setLoading] =
    useState(false);

  async function sendMessage() {

    if (!question.trim()) return;

    const userMessage = {
      role: "user",
      text: question
    };

    setMessages((prev) => [
      ...prev,
      userMessage
    ]);

    setLoading(true);

    try {

      const response =
        await api.post("/chat", {
          question
        });

      const aiMessage = {

  role: "ai",

  text:
  JSON.stringify(
    response.data.data,
    null,
    2
  ),

  data:
    response.data.data

};

      setMessages((prev) => [
        ...prev,
        aiMessage
      ]);

    } catch (error) {

      setMessages((prev) => [
        ...prev,
        {
          role: "ai",
          text: "AI request failed"
        }
      ]);

    }

    setQuestion("");

    setLoading(false);

  }

  return (

    <div className="bg-white rounded-xl shadow-md p-6 h-[80vh] flex flex-col">

      <div className="flex-1 overflow-y-auto mb-4">

        {messages.map(
          (msg, index) => (

            <ChatMessage
              key={index}
              message={msg}
            />

          )
        )}

        {loading && (

          <p className="text-gray-500">

             Bitrix AI thinking...

          </p>

        )}

      </div>

      <div className="flex gap-2">

        <input
          value={question}
          onChange={(e) =>
            setQuestion(
              e.target.value
            )
          }
          placeholder="Ask Bitrix AI..."
          className="flex-1 border rounded p-3"
        />

        <button
          onClick={sendMessage}
          className="bg-black text-white px-6 rounded"
        >

          Send

        </button>

      </div>

    </div>

  );

}