import { Document } from "@langchain/core/documents";
import { RecursiveCharacterTextSplitter } from "langchain/text_splitter";

export async function splitDocs(rawDocs: Document[]): Promise<Document[]> {
    const splitter = RecursiveCharacterTextSplitter.fromLanguage("html", {
        chunkSize: 500,
        chunkOverlap: 100
    })

    const docChunks = await splitter.splitDocuments(rawDocs);
    console.log(`${rawDocs.length} documents split into ${docChunks.length} chunks`)
    return docChunks;
}