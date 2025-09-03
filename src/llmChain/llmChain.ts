import { PromptTemplate } from "@langchain/core/prompts"
import { StringOutputParser } from "@langchain/core/output_parsers"
import { ChatOllama } from "@langchain/ollama";
import { RunnableSequence } from "@langchain/core/runnables";

import { LLMChain } from "langchain/chains";
import { Console } from "console";

await personalisedPitch("Gen AI", "JavaScript developer", 50)

async function personalisedPitch(course: string, role: string, worldLimit: number) {

    const promptTemplate = new PromptTemplate({
        template: "Describe the importance of learning {course} for a {role}. Limit the output to {worldLimit} words.",
        inputVariables: ["course", "role", "worldLimit"],
    })

    const formattedPrompt = await promptTemplate.format({
        course,
        role,
        worldLimit,
    })

    console.log("temp test ", formattedPrompt)

    const llm = new ChatOllama({model: "llama3.2:latest", temperature: 0})
    const outputParser = new StringOutputParser();

    // 1. Legacy chain
    // const legacyLLMChain = new LLMChain({
    //     prompt: promptTemplate,
    //     llm,
    //     outputParser
    // })

    // const answer = await legacyLLMChain.invoke({course, role, worldLimit})
    // console.log("answer: ", answer)

    // 2 LCEL chain

    // const lcelChain = promptTemplate.pipe(llm).pipe(outputParser)
    // const lcelResp = await lcelChain.invoke({course,role,worldLimit})
    // console.log("lcelResp: ", lcelResp)

    // 3 RunnableSequence
    // A sequence of runnables, where the output of each is the input of the next.

     const lcelChain = RunnableSequence.from([promptTemplate, llm, outputParser])
     const lcelResp = await lcelChain.invoke({course,role,worldLimit})

    console.log("lcelResp: ", lcelResp)
}
