import axios from "axios";

const MODEL = process.env.GROQ_MODEL || "llama-3.1-8b-instant";

const SYSTEM_PROMPT =
  'You are a movie recommender. Reply with JSON only, in exactly this shape: ' +
  '{"movies":[{"title":"Movie Title","year":2000}]}. ' +
  "Include exactly 8 real movies that match the request.";

// Returns an array like [{ title, year }, ...]. Tries twice if the reply is bad.
export async function suggestMovies(prompt) {
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const { data } = await axios.post(
        "https://api.groq.com/openai/v1/chat/completions",
        {
          model: MODEL,
          temperature: 0.7,
          response_format: { type: "json_object" },
          messages: [
            { role: "system", content: SYSTEM_PROMPT },
            { role: "user", content: prompt },
          ],
        },
        {
          headers: { Authorization: `Bearer ${process.env.GROQ_API_KEY}` },
          timeout: 20000,
        }
      );

      const parsed = JSON.parse(data.choices[0].message.content);
      if (Array.isArray(parsed.movies) && parsed.movies.length > 0) {
        return parsed.movies;
      }
    } catch (err) {
      if (attempt === 1) throw err; // second failure: give up
    }
  }
  return [];
}
// Writes a short, spoiler-free reason why this viewer may like a movie
export async function explainMovie({ likedTitles, title, overview }) {
  const taste = likedTitles.length
    ? `The viewer recently saved: ${likedTitles.join(", ")}.`
    : "The viewer has not saved any movies yet.";

  const { data } = await axios.post(
    "https://api.groq.com/openai/v1/chat/completions",
    {
      model: MODEL,
      temperature: 0.6,
      messages: [
        {
          role: "system",
          content:
            "You write short, spoiler-free movie pitches. Reply with exactly two sentences. " +
            "Never reveal plot twists or endings.",
        },
        {
          role: "user",
          content: `${taste}\nMovie: ${title}\nOverview: ${overview}\nExplain why this viewer may like this movie.`,
        },
      ],
    },
    {
      headers: { Authorization: `Bearer ${process.env.GROQ_API_KEY}` },
      timeout: 20000,
    }
  );

  return data.choices[0].message.content.trim();
}
// Turns taste stats into a short persona name and summary
export async function describeTaste(stats) {
  const { data } = await axios.post(
    "https://api.groq.com/openai/v1/chat/completions",
    {
      model: MODEL,
      temperature: 0.8,
      response_format: { type: "json_object" },
      messages: [
        {
          role: "system",
          content:
            'You describe a viewer\'s movie taste. Reply with JSON only, in exactly this shape: ' +
            '{"persona":"The Something Explorer","summary":"two or three friendly sentences"}. ' +
            "The persona is 2 to 4 words and starts with 'The'. Do not invent movies.",
        },
        { role: "user", content: `Viewer stats: ${JSON.stringify(stats)}` },
      ],
    },
    {
      headers: { Authorization: `Bearer ${process.env.GROQ_API_KEY}` },
      timeout: 20000,
    }
  );

  const parsed = JSON.parse(data.choices[0].message.content);
  return { persona: String(parsed.persona), summary: String(parsed.summary) };
}