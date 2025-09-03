import { Document } from "@langchain/core/documents";
import { crawlLangchainDocsUrls } from "./crawlDocuments";
import { CheerioWebBaseLoader } from "@langchain/community/document_loaders/web/cheerio";

export async function loadDocuments(): Promise<Document[]> {
    const langchainDocsUlr = await crawlLangchainDocsUrls();


    const rawDocs: Document[] = [];

    for (const url of langchainDocsUlr){

    }

    return rawDocs;
}