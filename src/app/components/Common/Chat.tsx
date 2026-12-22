"use client";

import { FormEvent, KeyboardEvent, useEffect, useRef, useState } from "react";
import { Bot, CalendarDays, Compass, MapPin, MessageCircle, Minus, Send, Sparkles, X } from "lucide-react";
import styles from "./Chat.module.css";

type Message = { role:"user"|"assistant"; text:string };
const suggestions = ["Help me find a trip", "Travel safety tips", "Plan a weekend getaway"];

export default function Chat() {
  const [message,setMessage]=useState("");
  const [messages,setMessages]=useState<Message[]>([]);
  const [open,setOpen]=useState(false);
  const [sending,setSending]=useState(false);
  const [error,setError]=useState("");
  const [backendReady,setBackendReady]=useState(false);
  const messagesEndRef=useRef<HTMLDivElement>(null);
  const inputRef=useRef<HTMLInputElement>(null);
  const threadIdRef=useRef("");

  useEffect(()=>{messagesEndRef.current?.scrollIntoView({behavior:"smooth",block:"end"});},[messages,sending]);
  useEffect(()=>{if(open){const timer=window.setTimeout(()=>inputRef.current?.focus(),120);return()=>window.clearTimeout(timer);}},[open]);
  useEffect(()=>{
    if(!open||backendReady)return;
    const controller=new AbortController();
    void fetch("/api/chat",{signal:controller.signal,cache:"no-store"})
      .then(response=>{if(response.ok)setBackendReady(true);})
      .catch(()=>{});
    return()=>controller.abort();
  },[open,backendReady]);
  useEffect(()=>{const closeOnEscape=(event:globalThis.KeyboardEvent)=>{if(event.key==="Escape")setOpen(false);};window.addEventListener("keydown",closeOnEscape);return()=>window.removeEventListener("keydown",closeOnEscape);},[]);

  const sendMessage=async(event?:FormEvent<HTMLFormElement>,suggested?:string,isRetry=false)=>{
    event?.preventDefault();
    const text=(suggested??message).trim();
    if(!text||sending)return;
    setError("");setMessage("");if(!isRetry)setMessages(current=>[...current,{role:"user",text}]);setSending(true);
    try{
      if(!threadIdRef.current){threadIdRef.current=sessionStorage.getItem("travio-chat-thread")||crypto.randomUUID();sessionStorage.setItem("travio-chat-thread",threadIdRef.current);}
      const response=await fetch("/api/chat",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({msg:text,thread_id:threadIdRef.current})});
      const data=await response.json();
      if(!response.ok)throw new Error(data.error||"Chat service is unavailable.");
      setMessages(current=>[...current,{role:"assistant",text:data.reply||"I can help with trip planning, destinations, and travel tips. What would you like to know?"}]);
    }catch(caught){
      setError(caught instanceof Error ? caught.message : "Could not reach the travel assistant. Please try again.");
    }finally{setSending(false);}
  };

  const onInputKeyDown=(event:KeyboardEvent<HTMLInputElement>)=>{if(event.key==="Enter"&&!event.shiftKey){event.preventDefault();void sendMessage();}};

  return <div className={styles.widget}>
    {open&&<section className={styles.panel} role="dialog" aria-modal="false" aria-labelledby="travio-chat-title">
      <header className={styles.header}>
        <div className={styles.brandIcon}><Bot size={20}/><i/></div>
        <div className={styles.headerCopy}><h2 id="travio-chat-title">Travio assistant</h2><span><i/> Here to help you plan</span></div>
        <button type="button" onClick={()=>setOpen(false)} aria-label="Minimize chat" className={styles.headerButton}><Minus size={17}/></button>
        <button type="button" onClick={()=>setOpen(false)} aria-label="Close chat" className={styles.headerButton}><X size={17}/></button>
      </header>

      <div className={styles.conversation} aria-live="polite">
        <div className={styles.dayLabel}>YOUR TRAVEL COMPANION</div>
        <div className={`${styles.messageRow} ${styles.botRow}`}><span className={styles.avatar}><Sparkles size={14}/></span><div className={styles.botMessage}>Hi there! I can help you discover destinations, plan a trip, or answer travel questions. Where would you like to start?<small>Travio assistant</small></div></div>
        {messages.map((item,index)=><div key={`${index}-${item.role}`} className={`${styles.messageRow} ${item.role==="user"?styles.userRow:styles.botRow}`}>{item.role==="assistant"&&<span className={styles.avatar}><Sparkles size={14}/></span>}<div className={item.role==="user"?styles.userMessage:styles.botMessage}>{item.text}{item.role==="assistant"&&<small>Travio assistant</small>}</div></div>)}
        {sending&&<div className={`${styles.messageRow} ${styles.botRow}`}><span className={styles.avatar}><Sparkles size={14}/></span><div className={styles.typing} aria-label="Assistant is typing"><i/><i/><i/></div></div>}
        {error&&<p className={styles.error} role="status">{error}<button type="button" onClick={()=>void sendMessage(undefined,messages[messages.length-1]?.text,true)}>Try again</button></p>}
        {messages.length===0&&!sending&&<div className={styles.suggestions}><span>QUICK START</span>{suggestions.map((item,index)=><button key={item} type="button" onClick={()=>void sendMessage(undefined,item)}>{index===0?<Compass size={14}/>:index===1?<MapPin size={14}/>:<CalendarDays size={14}/>} {item}</button>)}</div>}
        <div ref={messagesEndRef}/>
      </div>

      <form className={styles.composer} onSubmit={sendMessage}>
        <input ref={inputRef} value={message} onChange={event=>setMessage(event.target.value)} onKeyDown={onInputKeyDown} placeholder="Ask about your next trip…" aria-label="Message Travio assistant" disabled={sending}/>
        <button type="submit" aria-label="Send message" disabled={!message.trim()||sending}><Send size={16}/></button>
      </form>
      <p className={styles.disclaimer}>Travel ideas, made a little easier.</p>
    </section>}

    <button type="button" className={`${styles.launcher} ${open?styles.launcherOpen:""}`} onClick={()=>setOpen(value=>!value)} aria-expanded={open} aria-label={open?"Close chat":"Open chat with Travio assistant"}>
      {open?<X size={19}/>:<><MessageCircle size={18}/><span>Chat with us</span><i/></>}
    </button>
  </div>;
}
