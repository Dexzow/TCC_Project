// Teste direto da chave do Gemini, sem o SDK.
// Coloque este arquivo na pasta do projeto (ao lado do server.js) e rode:
//   node test-gemini.js

require("dotenv").config({ override: true });

(async () => {
  const model = process.env.GEMINI_MODEL;
  const key = process.env.GEMINI_API_KEY || "";

  console.log("Modelo:", model);
  console.log("Chave começa com:", key.slice(0, 3), "| tamanho:", key.length);

  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`;

  try {
    const r = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": key
      },
      body: JSON.stringify({
        contents: [{ role: "user", parts: [{ text: "Diga oi em uma frase." }] }]
      })
    });

    const data = await r.json();
    console.log("Status HTTP:", r.status);

    if (r.ok) {
      const texto = data.candidates?.[0]?.content?.parts?.[0]?.text;
      console.log("Resposta:", texto);
    } else {
      console.log("Erro:", JSON.stringify(data.error || data).slice(0, 500));
    }
  } catch (err) {
    console.log("Falha de rede:", err.message);
  }
})();
