const express = require("express");
const path = require("path");
const { GameDig } = require('gamedig');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json({ limit: "32kb" }));
app.use(express.static(path.join(__dirname, "public")));

function parseAddress(input) {
  const value = String(input || "").trim();
  const match = value.match(/^([a-zA-Z0-9.-]+)(?::(\d{1,5}))?$/);
  if (!match) throw new Error("Įvesk IP arba domeną, pvz. 123.123.123.123:27015");
  const port = Number(match[2] || 27015);
  if (port < 1 || port > 65535) throw new Error("Neteisingas prievadas.");
  return { host: match[1], port };
}

app.post("/api/query", async (req, res) => {
  try {
    const { host, port } = parseAddress(req.body?.address);
    const state = await GameDig.query({
      type: "counterstrike16", host, port,
      socketTimeout: 3500, attemptTimeout: 5000, maxAttempts: 1
    });
    res.json({
      ok: true, address: `${host}:${port}`,
      name: state.name || "Nežinomas serveris",
      map: state.map || "—",
      players: state.players?.length ?? 0,
      maxPlayers: state.maxplayers ?? 0,
      password: Boolean(state.password),
      ping: state.ping ?? null,
      playersList: (state.players || []).map(p => ({
        name: p.name || "Nežinomas", score: p.score ?? 0, time: p.time ?? 0
      })),
      checkedAt: new Date().toISOString()
    });
  } catch (err) {
    res.json({ ok: false, error: err.message || "Serveris neatsako.", checkedAt: new Date().toISOString() });
  }
});

app.get("*", (_req, res) => res.sendFile(path.join(__dirname, "public", "index.html")));
app.listen(PORT, () => console.log(`CS16 monitor running on ${PORT}`));
