'use client'
import { Input } from '@/components/ui/input';
import { cn, convertTimestamptoTime } from '@/lib/utils';
import { CircleFadingPlus, EllipsisVertical, MessageCircleMore, MessageSquarePlus, MessageSquareText, Search, Settings, User, UserRound, UsersRound } from 'lucide-react';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { buttonVariants } from './components/ui/button';
import Link from 'next/link';
import ChatInterface from './components/ChatInterface';
import { useOnClickOutside } from '@/hooks/use-onclick-outside';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';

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

export default function Home() {
  const [message, setMessage] = useState<Message[]>([]);
  const [whatsapp_id,setWhatsapp_id]=useState<number|null>(null);
  const [search,setSearch]=useState<string>("");
  const chatRef=useRef<HTMLDivElement|null>(null);
  useOnClickOutside(chatRef,()=>{setWhatsapp_id(null)})
  useEffect(()=>{
    async function fetchData(){
      const res= await fetch('/api/messager-list');
      const data = await res.json();
      setMessage(data);
      console.log(data);
    }
    fetchData();
  },[whatsapp_id])
  async function fetchData(){
      const res= await fetch('/api/messager-list');
      const data = await res.json();
      setMessage(data);
      console.log(data);
    }
  return (
    <div className="relative flex min-h-screen min-w-screen ">
      
      <div className="relative flex flex-col w-16 items-center justify-between bg-whatsapp-light inset-x-0 border-r-2 border-gray-600">
        <div className="flex items-center justify-center flex-col gap-3 mt-2.5">
          <div className="flex items-center justify-center rounded-full bg-gray-600 h-11 w-11">
            <Tooltip><TooltipTrigger><MessageSquareText className='text-white'/></TooltipTrigger>
            <TooltipContent>Chats</TooltipContent>
            </Tooltip>
          </div>
          <div className='flex items-center justify-center flex-col gap-5 '>
          <Tooltip>
          <TooltipTrigger><CircleFadingPlus className='text-white'/></TooltipTrigger><TooltipContent>Status</TooltipContent></Tooltip>
          <Tooltip><TooltipTrigger><MessageCircleMore className='text-white'/></TooltipTrigger><TooltipContent>Channels</TooltipContent></Tooltip>
          <Tooltip>
            <TooltipTrigger>
          <UsersRound className='text-white'/></TooltipTrigger><TooltipContent>Communities</TooltipContent>
          </Tooltip>
          </div>
        </div>
        <div className="flex items-center justify-center flex-col gap-3 mb-3">
          <Settings className='text-white'/>
          <UserRound className='text-white'/>
        </div>
      </div>
      <div className="relative flex flex-col items-center justify-between bg-whatsapp-dark w-2/5 max-w-95 border-r-2 border-gray-600">
      <div className='relative flex flex-col w-full min-h-2/12'>
        <div className='relative flex items-center justify-between pt-2.5 w-full h-10 '>
          <h1 className='text-white font-bold text-2xl px-2.5'>Whatsapp</h1>
          <div className='flex items-center justify-end gap-4 px-2.5'>
            <MessageSquarePlus className='text-white'/>
            <EllipsisVertical className='text-white'/>
          </div>
        </div>
        <div className='mt-6 flex items-center justify-center'>
          <div className='relative w-full justify-center items-center flex bg-whatsapp-dark'>
            <div className='flex items-center justify-center w-[80%] bg-whatsapp-light gap-2.5 rounded-3xl'>
              <Search className='left-6 text-gray-400 h-5 w-5' />
              <Input className='w-[80%] py-2 rounded-xl bg-whatsapp-light border-0 text-white' placeholder='Search or start new chat' onChange={(e)=>{setSearch(e.target.value)}}/>
            </div>
          </div>
        </div>
        </div>
        
        <div className='flex flex-col items-start justify-start w-full h-full overflow-y-auto gap-4' >
          {message?.filter((msg)=>{return search===""?msg:msg.name.toLowerCase().includes(search.toLowerCase())}).sort((a,b)=>b.timestamp-a.timestamp).map((msg,i)=>(
            <div key={i} className={cn('flex items-center justify-between px-2.5 py-2 hover:bg-gray-700 rounded-lg cursor-pointer w-full',whatsapp_id==msg.wa_id&&'bg-gray-700')} onClick={()=>{setWhatsapp_id(msg.wa_id)}} >
              <div className='h-14 w-14 rounded-full bg-gray-500 flex items-center justify-center'>
                <User className='text-white h-8 w-8'/>
              </div>
              <div className='flex flex-col items-start justify-start h-full px-2.5 ml-2.5 text-white mt-1'>
                <h1>{msg.name}</h1>
                <p className='text-muted-foreground'>{msg.text.substring(0,30)}...</p>
              </div>
              <div className='ml-auto flex items-start justify-start text-xs h-full mt-5 text-muted-foreground'>
                {convertTimestamptoTime(msg.timestamp)}
              </div>
            </div>
          ))}
        </div>
      </div>
      {whatsapp_id==null?(
      <div className="flex-1 flex items-center justify-center bg-whatsapp-dark flex-col gap-y-3">
          <Image src="/desktop-hero.png" alt="desktop" width={500} height={500}/>
          <h1 className='text-white text-3xl'>Download WhatsApp for Windows</h1>
          <p className='text-center text-muted-foreground'>Make calls, share your screen and get a faster experience when you download the Windows app.</p>
          <Link href="https://www.whatsapp.com/download" className={buttonVariants({variant:'secondary', className:"w-50 rounded-xl bg-whatsapp-notification"})}>Download</Link>
      </div>):(
        <ChatInterface wa_id={whatsapp_id} onMessageSent={fetchData} />
      )
}
 
    </div>
  );
}
