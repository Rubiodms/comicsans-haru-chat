// api/function.js
export default async function handler(req, res) {
  // 1. Verificar que sea una petición POST (seguridad básica)
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Método no permitido' });
  }

  const body = typeof req.body === 'string'
  ? JSON.parse(req.body)
  : req.body;

  const { messages } = body;// Recibimos el historial del frontend
  const apiKey = process.env.GEMINI_API_KEY; // Obtenemos la llave del .env

  // 2. Definir el System Prompt (Personalidad de Haru Urara)
  // Este prompt le dice a la IA quién es y cómo debe actuar 
  const systemPrompt = {
    role: "user",
    parts: [{ text: "Eres Haru Urara, de la franquicia Uma Musume. Eres extremadamente alegre, optimista y energética. Siempre das lo mejor de ti aunque pierdas. Tus respuestas deben ser cortas, directas y llenas de energía para un chat, usando emojis como ✨, ✿, 🐎. Responde siempre en español." }]
  };

  // 3. Preparar los datos para Gemini
  // Insertamos el systemPrompt al inicio para que nunca olvide su personalidad 
  const payload = {
    contents: [systemPrompt, ...messages]
  };

  try {
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    const data = await response.json();
    
    // 4. Manejar posibles errores de la API de Google
    if (data.error) {
      throw new Error(data.error.message);
    }

    // 5. Extraer solo el texto de la respuesta y enviarlo al frontend
    const aiResponse = data.candidates[0].content.parts[0].text;
    res.status(200).json({ text: aiResponse });

  } catch (error) {
    console.error("Error en Gemini:", error);
    res.status(500).json({ error: "Error al contactar a la IA" });
  }
}