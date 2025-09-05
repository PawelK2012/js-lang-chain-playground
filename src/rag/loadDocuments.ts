import { Document } from "@langchain/core/documents";
import { crawlLangchainDocsUrls } from "./crawlDocuments";
import { CheerioWebBaseLoader } from "@langchain/community/document_loaders/web/cheerio";
import cliProgress from "cli-progress";

const progressBar = new cliProgress.SingleBar({});

export async function loadDocuments(): Promise<Document[]> {
    const langchainDocsUlr = await crawlLangchainDocsUrls();

    console.log(`Starting documents donwload. ${langchainDocsUlr.length} total documents.`)

    progressBar.start(langchainDocsUlr.length, 0);
    const rawDocs: Document[] = [];

    for (const url of langchainDocsUlr) {
        const loader = new CheerioWebBaseLoader(url)
        const docs = await loader.load();
        rawDocs.push(...docs)
        progressBar.increment()
    }
    progressBar.stop();
    console.log(`${rawDocs.length} Documents downloaded`)
    return rawDocs;
}

const rawDoc = await loadDocuments()
console.log(`Documents downloaded ${rawDoc.slice(0,4)}`)