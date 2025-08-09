import fs from 'fs'
import path from 'path';
import { MongoClient } from 'mongodb';

const MONGO_URI = process.env.MONGODB_CLIENT;
const DATABASE = 'whatsapp';
const COLLECTION = 'processed_messages';

const PAYLOAD_DIR = './whatsappjson';

async function main() {
  const client = new MongoClient(MONGO_URI);
  await client.connect();
  const db = client.db(DATABASE);
  const collection = db.collection(COLLECTION);

  const files = fs.readdirSync(PAYLOAD_DIR);

  for (const file of files) {
    if (!file.endsWith('.json')) continue;

    const filePath = path.join(PAYLOAD_DIR, file);
    const raw = fs.readFileSync(filePath);
    const json = JSON.parse(raw);

    const entry = json.metaData?.entry?.[0];
    const value = entry?.changes?.[0]?.value;

    if (!value) continue;

    if (value.messages && !value.statuses) {
      for (const msg of value.messages) {
        const messageId = msg.id || msg.meta_msg_id;
        const insertDoc = {
          message_id: messageId,
          timestamp: msg.timestamp,
          type: msg.type,
          text: msg.text?.body,
          status: "received",
          _id:json._id,
          wa_id:value.contacts[0]?.wa_id,
          name:value.contacts[0]?.profile?.name,
        };

        await collection.updateOne(
          { message_id: messageId },
          { $setOnInsert: insertDoc },
          { upsert: true }
        );

        console.log(`Inserted or skipped existing message: ${messageId}`);
      }
    }

    if (value.statuses) {
      for (const status of value.statuses) {
        const messageId = status.id || status.meta_msg_id;
        await collection.updateOne(
          { message_id: messageId },
          {
            $set: {
              status: status.status,
              status_timestamp: status.timestamp
            }
          }
        );

        console.log(`Updated status for: ${messageId} → ${status.status}`);
      }
    }
  }

  console.log("Processing complete.");
  await client.close();
}

main().catch(console.error);
