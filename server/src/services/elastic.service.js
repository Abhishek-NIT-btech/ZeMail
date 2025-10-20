import { elasticClient } from '../config/elastic.js';

const INDEX_NAME = 'emails';

// --- Feature 2: Indexing ---
export async function indexEmail(email, userId) {
  try {
    await elasticClient.index({
      index: INDEX_NAME,
      id: email.messageId, // Use messageId to prevent duplicates
      document: {
        userId: userId,
        accountId: email.accountId, // The ID of the user's IMAP account
        folder: email.folder,
        from: email.from.text,
        to: email.to.text,
        subject: email.subject,
        body: email.text,
        receivedAt: email.date,
        category: email.category, // From AI service
      },
    });
  } catch (error) {
    console.error('Error indexing email in Elasticsearch:', error);
  }
}

// --- Feature 5: Search ---
export async function searchEmails(userId, query, filters = {}) {
  const mustClauses = [
    { term: { 'userId.keyword': userId } }, // Filter by user
  ];

  if (query) {
    mustClauses.push({
      simple_query_string: {
        query: `${query}*`, // Add wildcard for prefix matching
        fields: ['subject', 'body', 'from'],
      },
    });
  }

  // Add filters (e.g., filter by account, folder, or category)
  if (filters.accountId) {
    mustClauses.push({ term: { 'accountId.keyword': filters.accountId } });
  }
  if (filters.folder) {
    mustClauses.push({ term: { 'folder.keyword': filters.folder } });
  }

  try {
    const response = await elasticClient.search({
      index: INDEX_NAME,
      body: {
        query: {
          bool: {
            must: mustClauses,
          },
        },
        sort: [{ receivedAt: { order: 'desc' } }], // Newest first
        size: 50,
      },
    });
    return response.hits.hits.map((hit) => hit._source);
  } catch (error) {
    console.error('Error searching Elasticsearch:', error);
    return [];
  }
}

// --- Feature 6 (Helper) ---
export async function getEmailById(emailId) {
  try {
    const response = await elasticClient.get({
      index: INDEX_NAME,
      id: emailId,
    });
    return response._source;
  } catch (error) {
    console.error('Error getting email by ID:', error);
    return null;
  }
}