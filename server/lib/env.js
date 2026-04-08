import dotenv from "dotenv";

dotenv.config();

export const env = {
  port: Number(process.env.PORT || 3001),
  lmStudioBaseUrl: process.env.LM_STUDIO_BASE_URL || "http://26.5.249.89:1234",
  lmStudioModel: process.env.LM_STUDIO_MODEL || "qwen/qwen3.5-9b",
};
