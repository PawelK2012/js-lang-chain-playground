import { OpenAIEmbeddings } from "@langchain/openai";

const embeddingsLLM = new OpenAIEmbeddings();

const embeddings = await embeddingsLLM.embedQuery("What is vector embedding?");

console.log(embeddings);

console.log("Array Length: ", embeddings.length);