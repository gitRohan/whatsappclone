import { NextResponse } from "next/server";
 import { MongoClient } from 'mongodb';

export async function GET(){
   
const agg = [
  {
    '$sort': {
      'timestamp': -1
    }
  }, {
    '$group': {
      '_id': '$wa_id', 
      'latest': {
        '$first': '$$ROOT'
      }
    }
  }, {
    '$replaceRoot': {
      'newRoot': '$latest'
    }
  }
];

const client = await MongoClient.connect(
  process.env.MONGODB_CLIENT!
);
const coll = client.db('whatsapp').collection('processed_messages');
const cursor = coll.aggregate(agg);
const result = await cursor.toArray();
await client.close();
    return NextResponse.json(result);
}