// (Keep all imports and most of the file the same)
// ...
import { getAllUserAccounts } from './db.service.js';
// ... (all other imports)

// --- Feature 1: Real-Time Sync ---

export async function initImapSync() {
  console.log('Starting IMAP sync service...');
  const accounts = await getAllUserAccounts(); // This now returns the decrypted object
  console.log(`Found ${accounts.length} accounts to sync.`);

  for (const account of accounts) {
    // 'account' is now { userId, imapConfig }
    connectToAccount(account.imapConfig, account.userId); // <-- Pass them separately
  }
}

// Handles connection for a SINGLE user account
function connectToAccount(imapConfig, userId) { // <-- Updated signature
  const imap = new Imap(imapConfig); // imapConfig is already decrypted

  imap.once('ready', () => {
    console.log(`IMAP connection ready for: ${imapConfig.user}`);
    openInbox(imap, userId, imapConfig.user); // <-- Pass userId and imapUser email
  });

  imap.once('error', (err) => {
    console.error(`IMAP error for ${imapConfig.user}:`, err.message);
  });

  imap.once('end', () => {
    console.log(`IMAP connection ended for: ${imapConfig.user}`);
  });

  imap.connect();
}

// We add 'imapUser' to tag the email with its account
function openInbox(imap, userId, imapUser) { // <-- Updated signature
  imap.openBox('INBOX', false, (err, box) => {
    // ... (rest of the function is same) ...
    // Inside imap.search callback:
    const f = imap.fetch(results, { bodies: '' });
    f.on('message', (msg) => {
      processMessage(msg, userId, 'INBOX', imapUser); // <-- Pass imapUser
    });
    // ...
    // Inside f.once('end')
    startIdleListener(imap, userId, imapUser); // <-- Pass imapUser
    // ...
  });
}

function startIdleListener(imap, userId, imapUser) { // <-- Updated signature
  console.log(`Starting IDLE listener for ${userId} (${imapUser})...`);
  imap.on('mail', (numNewMsgs) => {
    // ...
    // Inside imap.openBox callback:
    const f = imap.fetch(fetchRange, { bodies: '' });
    f.on('message', (msg) => {
      processMessage(msg, userId, 'INBOX', imapUser); // <-- Pass imapUser
    });
    // ...
  });
}

// This function processes a single email message
async function processMessage(msg, userId, folder, imapUser) { // <-- Updated signature
  // ... (parsing logic is the same) ...
  // ...
  // Inside the async IIFE:
  (async () => {
    try {
      // 3. AI Categorization
      const category = await categorizeEmail(parsedEmail.text);
      // ...

      const emailData = {
        ...parsedEmail,
        id: parsedEmail.messageId, // Add ID for React key
        category: category,
        accountId: imapUser, // <-- Use the passed imapUser
        folder: folder,
      };

      // 2. Store in Elasticsearch
      await indexEmail(emailData, userId);

      // 4. Send Webhooks if "Interested"
      if (category === 'Interested') {
        await sendAlerts(emailData);
      }
    } catch (pipelineError) {
      // ...
    }
  })();
  // ... (rest of function is same)
}