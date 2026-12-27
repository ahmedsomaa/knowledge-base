import ollama from 'ollama';
import { z } from 'zod';

const JobPost = z.object({
  title: z.string().nullable(),
  // years: z
  //   .number()
  //   .nullable()
  //   .describe('Minimum years asked for. null if the post gives no number.'),
  yearsQuote: z.string().nullable().describe('The exact words from the post that state the years.'),
  skills: z.array(z.string()),
  minYears: z.number().nullable().describe('Lowest years asked for. "5+ years" means 5. null if the post gives no number.'),
  maxYears: z.number().nullable().describe('Highest years asked for. null if there is no upper limit.'),
  company: z.string().nullable().describe('The company name. null if the post gives no name.'),
});
const name = Bun.argv[2] ?? 'post.txt';
const post = await Bun.file(`${import.meta.dir}/samples/${name}`).text();

const schema = z.toJSONSchema(JobPost);
const content = `Read this job post. Use null for anything the post does not state. Never guess.
JSON schema:
${JSON.stringify(schema)}

Job post:
${post}`;

function problems(data: z.infer<typeof JobPost>, post: string): string[] {
  const found: string[] = [];
  if (data.minYears !== null && (data.minYears < 0 || data.minYears > 30)) found.push('minimum years out of range');
  if (data.maxYears !== null && (data.maxYears < 0 || data.maxYears > 30)) found.push('maximum years out of range');
  if (data.yearsQuote !== null && !post.includes(data.yearsQuote)) found.push('quote not in post');
  return found;
}

const response = await ollama.chat({
  model: 'qwen3.5:4b',
  // options: { num_predict: 5 },
  messages: [
    {
      role: 'user',
      content,
    },
  ],
  format: schema,
  think: false,
  options: { temperature: 0, num_predict: 500 },
});

const data = JobPost.parse(JSON.parse(response.message.content));
console.log(response.done_reason, data);
console.log(problems(data, post));
