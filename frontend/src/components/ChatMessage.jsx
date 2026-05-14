export default function ChatMessage({
  message
}) {

  return (

    <div
      className={`p-4 rounded-xl mb-4 max-w-4xl ${
        message.role === "user"
          ? "bg-black text-white ml-auto"
          : "bg-gray-200 text-black"
      }`}
    >

      <p className="whitespace-pre-wrap mb-3">

        {message.text}

      </p>

      {/* SHOW TABLE DATA */}

      {message.data &&
        Array.isArray(message.data) &&
        message.data.length > 0 && (

        <div className="overflow-x-auto">

          <table className="w-full text-sm border">

            <thead>

              <tr className="bg-gray-300">

                {Object.keys(
                  message.data[0]
                ).map((key) => (

                  <th
                    key={key}
                    className="border p-2 text-left"
                  >

                    {key}

                  </th>

                ))}

              </tr>

            </thead>

            <tbody>

              {message.data.map(
                (row, index) => (

                  <tr key={index}>

                    {Object.values(row).map(
                      (value, i) => (

                        <td
                          key={i}
                          className="border p-2"
                        >

                          {String(value)}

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

  );

}