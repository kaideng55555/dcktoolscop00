import { useEffect, useState } from "react";
import MusicPlayer from "./components/MusicPlayer";
import { LineChart, Line, XAxis, YAxis, Tooltip } from "recharts";import { API_URL } from "./config";
import MusicPlayer from "./components/MusicPlayer";
import { LineChart, Line, XAxis, YAxis, Tooltip } from "recharts";

export default function App() {
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    async function fetchData() {
      try {
        // Simulated API data
        const mockData = {
          liquidity: 4210,
          volume: 152300,
          holders: 887,
        };
        setData(mockData);
      } catch (err) {
        console.error("fetch error:", err);
      }
    }

    fetchData();
    const interval = setInterval(fetchData, 10000);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <MusicPlayer />

      <main
        style={{
          fontFamily: "Poppins, sans-serif",
          background: "radial-gradient(circle at top, #0ff3, #111)",
          color: "#0ff",
          minHeight: "100vh",
          padding: 40,
          textShadow: "0 0 12px #0ff",
          transition: "all 0.3s ease",
        }}
      >
        <header
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <h1>💎 DCK Tools Dashboard</h1>
        </header>

        {data ? (
          <section style={{ marginTop: 40, textAlign: "center" }}>
            <h2>📊 DCK Market Overview</h2>
            <p>
              Liquidity: <strong>{data.liquidity} SOL</strong>
            </p>
            <p>
              Volume (24h): <strong>{data.volume} DCK</strong>
            </p>
            <p>
              Holders: <strong>{data.holders}</strong>
            </p>

            <div style={{ width: "100%", maxWidth: 600, margin: "40px auto" }}>
              <LineChart
                width={600}
                height={250}
                data={[
                  { name: "1h", value: data.volume * 0.8 },
                  { name: "2h", value: data.volume * 0.9 },
                  { name: "3h", value: data.volume },
                  { name: "4h", value: data.volume * 1.1 },
                  { name: "5h", value: data.volume * 1.3 },
                ]}
              >
                <XAxis dataKey="name" stroke="#00ffff" />
                <YAxis stroke="#00ffff" />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="value"
                  stroke="#00ffff"
                  strokeWidth={3}
                  dot={false}
                  animationDuration={1500}
                />
              </LineChart>
            </div>

            <p style={{ marginTop: 10, opacity: 0.7 }}>
              🔄 Live stats syncing soon…
            </p>
          </section>
        ) : (
          <p>Loading live data...</p>
        )}
      </main>
    </>
  );
}
