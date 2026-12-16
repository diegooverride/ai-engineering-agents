export default () => ({
  nodeEnv: process.env.NODE_ENV ?? 'development',
  port: parseInt(process.env.PORT ?? '3000', 10),
  logLevel: process.env.LOG_LEVEL ?? 'info',
  llm: {
    provider: process.env.LLM_PROVIDER ?? 'stub',
    model: process.env.LLM_MODEL ?? 'stub-deterministic-v1',
  },
  cost: {
    per1kInputTokens: parseFloat(
      process.env.COST_PER_1K_INPUT_TOKENS ?? '0.001',
    ),
    per1kOutputTokens: parseFloat(
      process.env.COST_PER_1K_OUTPUT_TOKENS ?? '0.002',
    ),
  },
});
