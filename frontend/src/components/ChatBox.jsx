import {
  useState
} from "react";

import api from "../api/axios";

import ChatMessage from "./ChatMessage";
import Sidebar from "./Sidebar";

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

      const responseData =
  response.data.data;

const isTable =
  Array.isArray(responseData);

const isSimpleObject =

  typeof responseData ===
    "object" &&

  !Array.isArray(responseData);

let formattedText = "";

if (isSimpleObject) {

  formattedText =
    Object.entries(
      responseData
    )
      .map(
        ([key, value]) =>

          `${key
            .replaceAll("_", " ")
            .toUpperCase()}: ${value}`
      )
      .join("\n");

}

const aiMessage = {

  role: "ai",

  text: isTable
    ? ""
    : formattedText,

  data: responseData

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

    <div className="flex h-screen overflow-hidden">

      <Sidebar />

      <div className="flex flex-col flex-1 bg-[#343541]">

        {/* HEADER */}

        <div className="border-b border-gray-700 p-4 text-white text-xl font-semibold">

          Bitrix AI Assistant

        </div>

        {/* MESSAGES */}

        <div className="flex-1 overflow-y-auto p-6">

          <div className="max-w-4xl mx-auto">

            {messages.map((msg, index) => (

              <ChatMessage
                key={index}
                message={msg}
              />

            ))}

            {loading && (

              <div className="text-gray-300">
                Bitrix AI thinking...
              </div>

            )}

          </div>

        </div>

        {/* INPUT */}

        <div className="border-t border-gray-700 p-4 bg-[#40414F]">

          <div className="max-w-4xl mx-auto flex gap-3">

            <input
              value={question}
              onChange={(e) =>
                setQuestion(e.target.value)
              }
              placeholder="Ask Bitrix AI..."
              className="flex-1 bg-[#343541] text-white border border-gray-600 rounded-xl p-4 outline-none"
            />

            <button
              onClick={sendMessage}
              className="bg-white text-black px-6 rounded-xl font-semibold"
            >
              Send
            </button>

          </div>

        </div>

      </div>

    </div>

  );

}