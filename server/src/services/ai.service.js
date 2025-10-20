import { GoogleGenerativeAI } from '@google/genai';

// --- Initialization ---
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const categorizationModel = genAI.getGenerativeModel({
  model: 'gemini-1.5-flash',
});
const generationModel = genAI.getGenerativeModel({
  model: 'gemini-1.5-pro',
});
const embeddingModel = genAI.getGenerativeModel({
  model: 'models/embedding-001',
});

const CATEGORIES = [
  'Interested',
  'Meeting Booked',
  'Not Interested',
  'Spam',
  'Out of Office',
];

// --- Feature 3: Email Categorization ---
export async function categorizeEmail(emailBody) {
  const prompt = `
    Analyze the following email and classify it into one of these exact categories:
    ${CATEGORIES.join(', ')}

    Respond with ONLY the category name and nothing else.

    Email:
    """
    ${emailBody.substring(0, 4000)}
    """
  `;

  try {
    const result = await categorizationModel.generateContent(prompt);
    const category = (await result.response.text()).trim();

    if (CATEGORIES.includes(category)) {
      return category;
    }
    console.warn(`AI gave invalid category: ${category}`);
    return 'Spam'; // Default
  } catch (error) {
    console.error('Error in AI categorization:', error);
    return 'Spam'; // Default on error
  }
}

// --- Feature 6 (Helper): Text Embedding ---
export async function embedText(text) {
  try {
    const result = await embeddingModel.embedContent(text);
    return result.embedding.values;
  } catch (error) {
    console.error('Error embedding text:', error);
    return null;
  }
}

// --- Feature 6: RAG Reply Generation ---
export async function suggestReply(incomingEmail, retrievedContext) {
  const prompt = `
    You are a professional assistant. Draft a reply to the "INCOMING EMAIL"
    using the "INTERNAL CONTEXT" as your only source of information for links or scheduling.

    INTERNAL CONTEXT:
    """
    ${retrievedContext}
    """

    INCOMING EMAIL:
    """
    ${incomingEmail}
    """

    Draft the reply here:
  `;

  try {
    const result = await generationModel.generateContent(prompt);
    return (await result.response.text()).trim();
  } catch (error) {
    console.error('Error in AI reply generation:', error);
    return 'Error: Could not generate reply.';
  }
}