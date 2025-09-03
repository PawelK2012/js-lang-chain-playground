import dotenv from "dotenv"
import { ChatOpenAI, OpenAI } from "@langchain/openai";
import { ChatOllama } from "@langchain/ollama";
import { HumanMessage, SystemMessage } from "@langchain/core/messages";
import { ChatPromptTemplate } from "@langchain/core/prompts";

// const model = new ChatOpenAI({ model: "llama3.2:latest",  baseUrl: "http://localhost:11434/v1" });

const model = new ChatOllama({model: "llama3.2:latest"})

// const messages = [
//   new SystemMessage("Translate the following from English into Italian"),
//   new HumanMessage("hi!"),
// ];

// const systemTemplate = "Translate the following from English into {language}";

// const promptTemplate = ChatPromptTemplate.fromMessages([
//   ["system", systemTemplate],
//   ["user", "{text}"],
// ]);

// const promptValue = await promptTemplate.invoke({
//   language: "italian",
//   text: "hi!",
// });


const resp = await model.invoke(promptValue.toChatMessages())

// const resp = await llm.invoke("Describe importance of learning generative AI for Javascript developers in 50 words.");
console.log(`Response ${resp.content}`)

