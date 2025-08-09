 import { MongoClient } from 'mongodb';

export async function POST(request: Request) {
    const data = await request.json();
    const whatsapp_id=data.whatsapp_id;
    const client = await MongoClient.connect(
      process.env.MONGODB_CLIENT!
    );
    const coll = client.db('whatsapp').collection('processed_messages');
    const response=coll.find({wa_id: whatsapp_id}).sort({ timestamp: 1 });
    const responsedata=await response.toArray()
    console.log(responsedata);
    return Response.json(responsedata);
}