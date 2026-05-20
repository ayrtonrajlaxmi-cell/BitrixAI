import { useState } from "react";

export default function ChatMessage({
  message
}) {

  const [copied, setCopied] =
    useState(false);

  async function copyResponse() {

    const textToCopy =
      message.text ||
      JSON.stringify(
        message.data,
        null,
        2
      );

    await navigator.clipboard.writeText(
      textToCopy
    );

    setCopied(true);

    setTimeout(() => {

      setCopied(false);

    }, 2000);

  }

  return (

    <div
      className={`mb-6 flex ${
        message.role === "user"
          ? "justify-end"
          : "justify-start"
      }`}
    >

      <div
        className={`max-w-5xl w-full p-4 rounded-2xl relative ${
          message.role === "user"
            ? "bg-black text-white max-w-xl"
            : "bg-[#444654] text-white"
        }`}
      >

        {/* COPY BUTTON */}

        {message.role === "ai" && (

          <button
            onClick={copyResponse}
            className="absolute top-3 right-3 text-xs bg-gray-700 hover:bg-gray-600 px-3 py-1 rounded-lg transition"
          >

            {copied
              ? "Copied!"
              : "Copy"}

          </button>

        )}

        {/* TEXT */}

        {message.text && (

          <p className="whitespace-pre-wrap mb-4">

            {message.text}

          </p>

        )}

{/* USER PROFILE CARD */}

{message.data &&
 Array.isArray(message.data) &&
 message.data.length === 1 &&
 message.data[0].email &&
 message.data[0].full_name && (

  <div className="bg-[#343541] rounded-2xl p-6 border border-gray-700 max-w-md">

    <div className="flex items-center gap-4">

      <img
  src={
    message.data[0]
      ?.profile_image &&
    message.data[0]
      ?.profile_image !== "null"
      ? message.data[0]
          .profile_image
      : `https://ui-avatars.com/api/?name=${encodeURIComponent(
          message.data[0]
            .full_name
        )}`
  }
  alt="profile"
  className="w-20 h-20 rounded-full object-cover border border-gray-600"
/>

      <div>

        <h2 className="text-2xl font-bold">

          {
            message.data[0]
              .full_name
          }

        </h2>

        <p className="text-gray-400">

          {
            message.data[0]
              .designation
          }

        </p>

      </div>

    </div>

    <div className="mt-6 space-y-2 text-sm">

      <p>
        📧 {
          message.data[0]
            .email
        }
      </p>

      <p>
        📱 {
          message.data[0]
             .phone || "Not Available"
        }
      </p>

      <p>
        🏢 {
          message.data[0]
            .department
        }
      </p>

    </div>

  </div>

)}

        {/* TABLE */}

        {message.data &&
          Array.isArray(message.data) &&
          message.data.length > 0 && (

          <div className="overflow-x-auto rounded-xl border border-gray-700">

            <table className="w-full text-sm">

              <thead>

                <tr className="bg-[#343541]">

                  {Object.keys(
                    message.data[0]
                  ).map((key) => (

                    <th
                      key={key}
                      className="border-b border-gray-700 p-3 text-left capitalize"
                    >

                      {key.replaceAll(
                        "_",
                        " "
                      )}

                    </th>

                  ))}

                </tr>

              </thead>

              <tbody>

                {message.data.map(
                  (row, index) => (

                    <tr
                      key={index}
                      className="hover:bg-[#50535f]"
                    >

                      {Object.values(
                        row
                      ).map(
                        (
                          value,
                          i
                        ) => (

                          <td
                            key={i}
                            className="border-b border-gray-700 p-3"
                          >

                            {typeof value === "object" &&
 value !== null ? (

  value.full_name ? (

    <div className="flex items-center gap-3 min-w-[300px]">

      <img
        src={
          value?.profile_image &&
          value?.profile_image !== "null"
            ? value.profile_image
            : `https://ui-avatars.com/api/?name=${encodeURIComponent(
                value.full_name
              )}`
        }
        alt="profile"
        className="w-14 h-14 rounded-full object-cover border border-gray-600"
      />

      <div>

        <div className="font-bold text-base">
          {value.full_name}
        </div>

        <div className="text-sm text-gray-300">
          {value.designation}
        </div>

        <div className="text-sm">
          📧 {value.email}
        </div>

        <div className="text-sm">
          📱 {value.phone || "Not Available"}
        </div>

      </div>

    </div>

  ) : (

    JSON.stringify(value)

  )

) : (

  String(value)

)}

                          </td>

                        )
                      )}

                    </tr>

                  )
                )}

              </tbody>

            </table>

          </div>

        )}

      </div>

    </div>

  );

}