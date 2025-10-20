import { chromaClient } from '../config/chroma.js';
import { embedText } from './ai.service.js';

const COLLECTION_NAME = 'agenda_context';

// Helper to get or create the collection
async function getAgendaCollection() {
  try {
    return await chromaClient.getOrCreateCollection({
      name: COLLECTION_NAME,
    });
  } catch (error) {
    console.error('Error getting Chroma collection:', error);
  }
}

// Stores agenda text in ChromaDB
export async function storeAgendaVector(agendaDoc) {
  const collection = await getAgendaCollection();
  const embedding = await embedText(agendaDoc.text);

  if (!embedding) return;

  try {
    await collection.add({
      ids: [agendaDoc._id.toString()],
      embeddings: [embedding],
      metadatas: [{ userId: agendaDoc.user.toString() }],
      documents: [agendaDoc.text],
    });
    console.log(`Vector stored for agenda: ${agendaDoc._id}`);
  } catch (error) {
    console.error('Error storing vector:', error);
  }
}

// --- Feature 6: RAG Retrieval ---
// Queries ChromaDB to find relevant context
export async function queryAgenda(userId, queryText) {
  const collection = await getAgendaCollection();
  const queryEmbedding = await embedText(queryText);

  if (!queryEmbedding) return '';

  try {
    const results = await collection.query({
      queryEmbeddings: [queryEmbedding],
      nResults: 2, // Get top 2 relevant chunks
      where: { userId: userId }, // Multi-tenant filtering
    });
    return results.documents[0].join('\n\n'); // Return joined context
  } catch (error) {
    console.error('Error querying vector store:', error);
    return ''; // Return empty context on error
  }
}