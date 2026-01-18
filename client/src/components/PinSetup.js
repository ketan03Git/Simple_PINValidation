import { useState } from "react";
import Alert from "./Alert";

function PinSetup() {
  const [pin, setPin] = useState("");
  const [alert, setAlert] = useState({ type: "", message: "" });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setAlert({ type: "", message: "" });
    setLoading(true);

    try {
      const res = await fetch("http://localhost:5000/api/pin/setup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pin })
      });

      const data = await res.json();

      if (!res.ok) {
        setAlert({ type: "error", message: data.message });
      } else {
        setAlert({ type: "success", message: data.message });
        setPin("");
      }

    } catch (error) {
      setAlert({
        type: "error",
        message: "Server unreachable. Please try again."
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: "300px", margin: "40px auto" }}>
      <h2>Set Your PIN</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="password"
          maxLength="4"
          placeholder="Enter 4-digit PIN"
          value={pin}
          onChange={(e) => setPin(e.target.value)}
          required
        />

        <button type="submit" disabled={loading}>
          {loading ? "Processing..." : "Submit"}
        </button>
      </form>

      <Alert type={alert.type} message={alert.message} />
    </div>
  );
}

export default PinSetup;
