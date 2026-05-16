import {
  Link,
  useLocation
} from "react-router-dom";

export default function Sidebar() {

  const location = useLocation();

  const menu = [
    {
      name: "AI Chat",
      path: "/chat"
    },
    {
      name: "Dashboard",
      path: "/dashboard"
    }
  ];

  return (

    <div className="w-64 bg-[#202123] text-white h-screen p-4 flex flex-col">

      <h1 className="text-2xl font-bold mb-8">
        Bitrix AI By Sudhir
      </h1>

      <div className="flex flex-col gap-2">

        {menu.map((item) => (

          <Link
            key={item.path}
            to={item.path}
            className={`p-3 rounded-lg transition ${
              location.pathname === item.path
                ? "bg-[#343541]"
                : "hover:bg-[#2A2B32]"
            }`}
          >
            {item.name}
          </Link>

        ))}

      </div>

    </div>

  );

}