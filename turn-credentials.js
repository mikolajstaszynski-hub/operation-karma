exports.handler = async function () {
  const apiKey = process.env.METERED_CREDENTIAL_API_KEY;
  if (!apiKey) {
    return { statusCode: 500, headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ error: "Brak zmiennej METERED_CREDENTIAL_API_KEY w ustawieniach Netlify." }) };
  }
  const url = "https://jebacjanka.metered.live/api/v1/turn/credentials?apiKey=" + encodeURIComponent(apiKey) + "&region=europe";
  try {
    const response = await fetch(url);
    const body = await response.text();
    return {
      statusCode: response.status,
      headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
      body
    };
  } catch (e) {
    return { statusCode: 502, headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ error: "Nie udało się pobrać danych TURN." }) };
  }
};
