import { DataAPIClient } from "@datastax/astra-db-ts";
import { AstraDBVectorStore } from "@langchain/community/vectorstores/astradb";
import { OpenAIEmbeddings } from "@langchain/openai";

function getAstraConfig() {
  const endpoint = process.env.ASTRA_DB_API_ENDPOINT || "";
  const token = process.env.ASTRA_DB_APPLICATION_TOKEN || "";
  const collection = process.env.ASTRA_DB_COLLECTION || "";

  if (!endpoint || !token || !collection) {
    throw new Error("Please set environmental variables for Astra DB!");
  }

  return { endpoint, token, collection };
}

export async function getVectorStore() {
  const { endpoint, token, collection } = getAstraConfig();

  return AstraDBVectorStore.fromExistingIndex(
    new OpenAIEmbeddings({ model: "text-embedding-ada-002" }),
    {
      token,
      endpoint,
      collection,
      collectionOptions: {
        vector: { dimension: 1536, metric: "cosine" },
      },
    },
  );
}

export async function getEmbeddingsCollection() {
  const { endpoint, token, collection } = getAstraConfig();
  const client = new DataAPIClient(token);
  const db = client.db(endpoint);

  return db.collection(collection);
}
