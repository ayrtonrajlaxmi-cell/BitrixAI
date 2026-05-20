import {
  useState,
  useEffect,
  useRef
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

const [listening, setListening] =
  useState(false);

  const [showLanguageModal, setShowLanguageModal] =
  useState(false);

  const [autoVoiceSend, setAutoVoiceSend] =
  useState(false);
  
 

    const messagesEndRef =
  useRef(null);

  useEffect(() => {

  messagesEndRef.current
    ?.scrollIntoView({
      behavior: "smooth"
    });

}, [messages, loading]);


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

  async function sendVoiceMessage(
  voiceText
) {

  if (!voiceText.trim()) return;

  const userMessage = {

    role: "user",

    text: voiceText

  };

  setMessages((prev) => [
    ...prev,
    userMessage
  ]);

  setLoading(true);

  try {

    const response =
      await api.post("/chat", {
        question: voiceText
      });

    const responseData =
      response.data.data;

    const aiMessage = {

      role: "ai",

      text:
        Array.isArray(responseData)
          ? ""
          : JSON.stringify(
              responseData,
              null,
              2
            ),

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
        text:
          "AI request failed"
      }
    ]);

  }

  setLoading(false);

}

function startListening(language) {
  const SpeechRecognition =
    window.SpeechRecognition ||
    window.webkitSpeechRecognition;

  if (!SpeechRecognition) {

    alert(
      "Speech Recognition not supported in this browser"
    );

    return;

  }

  const recognition =
    new SpeechRecognition();

recognition.lang = language;

  recognition.continuous = false;

  recognition.interimResults = false;

  recognition.start();

  setListening(true);

  recognition.onresult = (event) => {

  const transcript =
    event.results[0][0]
      .transcript;

  setQuestion(transcript);

  setListening(false);

  // AUTO SEND MODE

  if (autoVoiceSend) {

    setTimeout(() => {

      setQuestion(transcript);

      sendVoiceMessage(transcript);

    }, 2000);

  }

};

recognition.onerror = () => {

  setListening(false);

};

recognition.onend = () => {

  setListening(false);

};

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
<div ref={messagesEndRef} />
          </div>

        </div>



        {/* INPUT */}

        <div className="border-t border-gray-700 p-4 bg-[#40414F]">

<div className="max-w-4xl mx-auto flex gap-3 items-center">
  <div className="flex items-center gap-2 text-white">

  <span className="text-sm">
    Auto Voice Send
  </span>

  <button
    onClick={() =>
      setAutoVoiceSend(
        !autoVoiceSend
      )
    }
    className={`w-14 h-7 rounded-full transition relative ${
      autoVoiceSend
        ? "bg-green-500"
        : "bg-gray-600"
    }`}
  >

    <div
      className={`absolute top-1 w-5 h-5 bg-white rounded-full transition ${
        autoVoiceSend
          ? "left-8"
          : "left-1"
      }`}
    />

  </button>

</div>
            <input
  value={question}
    disabled={loading}
  onChange={(e) =>
    setQuestion(e.target.value)
  }

  onKeyDown={(e) => {

    if (e.key === "Enter") {

      e.preventDefault();

      sendMessage();

    }

  }}

  placeholder="Ask Bitrix AI..."
  className="flex-1 bg-[#343541] text-white border border-gray-600 rounded-xl p-4 outline-none"
/>

            <div className="flex gap-2">

  <button
     onClick={() =>
    setShowLanguageModal(true)
  }

    className={`px-4 rounded-xl font-semibold ${
      listening
        ? "bg-red-500 text-white"
        : "bg-gray-700 text-white"
    }`}
  >

    {listening ? "🎙️ Listening..." : "🎤"}

  </button>

  <button
    onClick={sendMessage}
    disabled={loading}
    className="bg-white text-black px-6 rounded-xl font-semibold"
  >

    Send

  </button>

</div>

          </div>

                </div>

      </div>

{/* LANGUAGE POPUP MODAL */}

{showLanguageModal && (

  <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">

    <div className="bg-[#40414F] p-6 rounded-2xl w-[320px] shadow-2xl border border-gray-700">

      <h2 className="text-white text-xl font-bold mb-5 text-center">

        Select Voice Language

      </h2>

      <div className="flex flex-col gap-3">

        <button
          onClick={() => {

            setShowLanguageModal(false);

            startListening("en-US");

          }}
          className="bg-white text-black py-3 rounded-xl font-semibold hover:bg-gray-200 transition"
        >

          🇺🇸 English

        </button>

        <button
          onClick={() => {

            setShowLanguageModal(false);

            startListening("hi-IN");

          }}
          className="bg-white text-black py-3 rounded-xl font-semibold hover:bg-gray-200 transition"
        >

          🇮🇳 Hindi

        </button>

      </div>

      <button
        onClick={() =>
          setShowLanguageModal(false)
        }
        className="mt-5 w-full text-gray-300 hover:text-white"
      >

        Cancel

      </button>

    </div>

  </div>

)}

    </div>

  );

}