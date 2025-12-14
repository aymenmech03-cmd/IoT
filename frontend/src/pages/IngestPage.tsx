import React, { useState } from "react";

type IngestPayload = {
  sensor_token: string;
  temperature: number;
  humidity: number;
};

const SENSOR_TOKEN = "913901f7a717ee67bb9e08df47fcd52b";

const IngestPage: React.FC = () => {
  const [temperature, setTemperature] = useState<number>(0);
  const [humidity, setHumidity] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<boolean>(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setLoading(true);
    setError(null);
    setSuccess(false);

    const payload: IngestPayload = {
      sensor_token: SENSOR_TOKEN,
      temperature,
      humidity,
    };

    try {
      const response = await fetch("http://localhost:8000/api/ingest/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const text = await response.text();
        throw new Error(text || "Request failed");
      }

      setSuccess(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: 400, margin: "40px auto" }}>
      <h1>Sensor Ingest</h1>

      <form onSubmit={handleSubmit}>
        <div>
          <label>Sensor Token</label>
          <input
            type="text"
            value={SENSOR_TOKEN}
            disabled
            style={{ width: "100%" }}
          />
        </div>

        <div>
          <label>Temperature</label>
          <input
            type="number"
            value={temperature}
            onChange={(e) => setTemperature(Number(e.target.value))}
            required
            style={{ width: "100%" }}
          />
        </div>

        <div>
          <label>Humidity</label>
          <input
            type="number"
            value={humidity}
            onChange={(e) => setHumidity(Number(e.target.value))}
            required
            style={{ width: "100%" }}
          />
        </div>

        <button type="submit" disabled={loading}>
          {loading ? "Sending…" : "Send"}
        </button>
      </form>

      {success && <p>Data sent successfully.</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}
    </div>
  );
};

export default IngestPage;
