# Lessons

## Models

The owner has no paid API key. Lessons that call a model use free ones:

1. **Default: `qwen3.5:4b` through Ollama** (`ollama` library). Local, no key, about 4 GB of memory. All lesson code targets it. `qwen3.5:9b` is also installed, only to compare: with Docker running it slows the machine.
2. Free cloud, only to compare: Gemini API free tier, Groq free plan, OpenRouter models ending `:free`. Check the official page for current model names and limits before naming them.

Do not write lesson code that needs a paid key. Claude API credits come only with Max, Ultra or Team plans; ask before assuming them.

## Writing

- Each topic has a project folder, `projects/<topic>/`, with a `README.md` checklist that the topic page shows. Lesson code is written there. Setup shared by a path goes in its "Before you start" section.

- Run every behavior a lesson describes on the local model first, and write what happened, with the date and versions. Do not copy another provider's documented behavior.
- Follow the template fully: each Try has a closed hint and a closed answer; each Predict and Debug names the likely wrong answer; figures are SVG (`src/components/Flow.astro`); the wrap-up revisits old mistakes.
