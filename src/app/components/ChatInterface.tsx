'use client'
import { Input } from "@/components/ui/input";
import { convertTimestamptoTime } from "@/lib/utils";
import { Check, CheckCheck, EllipsisVertical, Forward, Mic, Plus, Search, Sticker, User, Video } from "lucide-react";
import { useEffect, useState } from "react";

const MessageTile = ({ text, time, isSender,status }: { text: string; time: number; isSender: boolean; status:string }) => (
  <div className={`flex ${isSender ? 'justify-end' : 'justify-start'} mb-2`}>
    <div className={`relative mr-5 max-w-xs lg:max-w-lg px-4 py-2 rounded-b-md shadow 
      ${isSender ? 'bg-whatsapp-message text-white' : 'bg-whatsapp-light text-white'}`}>
        {isSender?(<div className="absolute w-0 h-0 top-0 -right-3
        border-t-[20] border-whatsapp-message
        border-r-[20] border-r-transparent">
    </div>):<div className="absolute w-0 h-0 top-0 -left-3
        border-t-[20] border-whatsapp-light
        border-l-[20] border-l-transparent">
    </div>}
      <span>{text}</span>
      <div className="flex text-xs text-gray-400 text-right items-center justify-end gap-2">
        <span>{convertTimestamptoTime(time)}</span>
        {status=='sent'&&isSender?(<Check className="text-muted-foreground size-5"/>):status=='delivered'&&isSender?(<CheckCheck className="text-muted-foreground size-5"/>):isSender&&(<CheckCheck className="text-blue-600 size-5"/>)}
      </div>
    </div>
    
  </div>
);
const ChatInterface=({wa_id,onMessageSent}:{wa_id:number,onMessageSent:()=>void})=>{
    interface Message {
        _id: string,
        message_id: string,
        name: string,
        status: string,
        text: string,
        timestamp: number,
        type: string,
        wa_id: number,
        status_timestamp: number
    }
    const [message, setMessage] = useState<Message[]>([]);
     const [insertRes,setInsertRes]=useState<string|null>(null);
    
    useEffect(()=>{
        async function getMessage(){
             const res=await fetch('/api/wa_id'
        ,{method:"POST",body:JSON.stringify({whatsapp_id:wa_id})});
        const data=await res.json();
        setMessage(data);
        }
        getMessage();
        
    },[wa_id,insertRes])
    const [inputmessage,setInputMessage]=useState<string>("");
   
    async function handlesubmit(){
      if (!inputmessage.trim()) return;
        const messlen=message.length+1;
        const idString=message[0].name+"conv-msg"+messlen+"-api"
        const res=await fetch('/api/store-data'
        ,{method:"POST",body:JSON.stringify({whatsapp_id:wa_id,_id:idString,message_id:'',name:message[0].name,status:'sent',text:inputmessage,type:'text'})});
        const data=await res.json();
        setInsertRes(data);
        console.log(data);
        setInputMessage("");
        onMessageSent();
    }
    return (
    <div className="relative flex-1 flex flex-col w-full h-full min-h-screen bg-[url(/bg-dark.png)] pb-4 pt-0 justify-between">
      <div className="relative flex items-center justify-between mb-5 bg-whatsapp-dark top-0 h-16">
        <div className="flex items-center justify-center pl-3 space-x-3">
            <div className='h-10 w-10 rounded-full bg-gray-500 flex items-center justify-center'>
                <User className='text-white h-8 w-8'/>
            </div>
            <div className="flex flex-col items-center">
            <h1 className="scroll-m-20 text-xl font-semibold tracking-tight text-white">{message[0]?.name}</h1>
            <span className="text-muted-foreground">{message[0]?.wa_id.toString().slice(2)}</span>
            </div>
        </div>
        <div className="flex items-center justify-center space-x-3.5 mr-4 gap-x-3.5">
            <Video className="text-white h-8 w-8"/>
            <Search className="text-white h-6 w-6"/>
            <EllipsisVertical className="text-white h-6 w-6"/>
        </div>
      </div>
      <div className="flex flex-col gap-2 mt-5 pl-5 flex-1">
        {message.map((msg, idx) => {
            const isSender=msg._id.endsWith("api");
            return <MessageTile key={idx} isSender={isSender} text={msg.text} time={msg.timestamp} status={msg.status}/>
        })}
      </div>
      <div className="sticky bottom-3 flex items-center justify-center">
        <div className="flex items-center justify-center w-11/12 max-w-2xl h-14 bg-whatsapp-dark rounded-3xl gap-2">
            <Plus className="text-white"/>
            <Sticker className="text-white"/>
            <Input className="w-3/4 h-full border-0 text-white" placeholder="Type a message" onChange={(e)=>{setInputMessage(e.target.value)}}/>{
                inputmessage==""?(
            <Mic className="text-white"/>):
            (
            <Forward  className="text-white cursor-pointer" onClick={handlesubmit} />)}
        </div>
      </div>
    </div>
  );
}
export default ChatInterface;