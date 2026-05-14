export default function ChatMessage({
  message
}) {

  return (

    <div
      className={`p-4 rounded-xl mb-4 max-w-3xl ${
        message.role === "user"
          ? "bg-black text-white ml-auto"
          : "bg-gray-200 text-black"
      }`}
    >

      <p className="whitespace-pre-wrap">

        {message.text}

      </p>

    </div>

  );

}