export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");

  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ error: "Dozwolona jest tylko metoda GET." });
  }

  const apiKey = process.env.METERED_CREDENTIAL_API_KEY;
  if (!apiKey) {
    return res.status(500).json({
      error: "Brak zmiennej METERED_CREDENTIAL_API_KEY w ustawieniach Vercel."
    });
  }

  const url =
    "https://jebacjanka.metered.live/api/v1/turn/credentials?apiKey=" +
    encodeURIComponent(apiKey) +
    "&region=europe";

  try {
    const response = await fetch(url);
    const body = await response.text();

    let data;
    try {
      data = JSON.parse(body);
    } catch {
      return res.status(502).json({
        error: "Metered zwrócił odpowiedź, której nie udało się odczytać.",
        upstreamStatus: response.status
      });
    }

    return res.status(response.status).json(data);
  } catch {
    return res.status(502).json({
      error: "Nie udało się połączyć z usługą Metered."
    });
  }
}
