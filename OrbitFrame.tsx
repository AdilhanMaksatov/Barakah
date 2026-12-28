import type {Schedule} from "./schedule";
import React,{useRef,useEffect} from "react";
export type FrameProps={html:string;receive:(value:string)=>void;times?:Schedule};
export default function OrbitFrame({html,receive,times}:FrameProps){
  const frame=useRef<HTMLIFrameElement>(null);
  useEffect(()=>{
    const handle=(e:MessageEvent)=>{
      if(e.source===frame.current?.contentWindow && typeof e.data==="string") receive(e.data);
    };
    window.addEventListener("message",handle);
    return ()=>window.removeEventListener("message",handle);
  },[receive]);
  const sync=()=>{if(times) frame.current?.contentWindow?.postMessage({type:"schedule",values:times},location.origin)};
  useEffect(sync,[times]);
  return <iframe ref={frame} title="Barakah Day" srcDoc={html} onLoad={sync}
    style={{border:0,width:"100%",height:"100%",flex:1}}/>;
}
