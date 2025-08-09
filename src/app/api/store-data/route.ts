import { MongoClient } from 'mongodb';

export async function POST(request: Request) {
    const data = await request.json();
    const doc={
        _id:data._id,
        message_id:data.message_id,
        name:data.name,
        status:data.status,
        text:data.text,
        timestamp:Math.floor(Date.now()/1000).toString(),
        type:data.type,
        wa_id:data.whatsapp_id,
        status_timestamp:Math.floor(Date.now()/1000).toString(),
    }
    const client = await MongoClient.connect(
      process.env.MONGODB_CLIENT!
    );
    const coll = client.db('whatsapp').collection('processed_messages');
    const response=await coll.insertOne(doc);
    console.log(response.insertedId);
    return Response.json(response.insertedId);
}