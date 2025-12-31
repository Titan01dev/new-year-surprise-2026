import { useState } from "react";

export default function PasswordGate({ children }) {
  const [pass, setPass] = useState("");
  const [ok, setOk] = useState(false);

  if (!ok)
    return (
      <div className="text-white text-center space-y-4">
        <p>Hint: The name and emoji I use to call you 🌻</p>
        <input
          className="p-2 text-black rounded"
          onChange={(e) => setPass(e.target.value)}
        />
        <button
          onClick={() => setOk(pass === "Sunflower")}
          className="px-4 py-2 bg-roseGold text-black rounded"
        >
          Unlock
        </button>
      </div>
    );

  return children;
}
