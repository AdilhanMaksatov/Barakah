import React,{useRef,useEffect,useMemo} from "react";
import {WebView} from "react-native-webview";
import type {FrameProps} from "./OrbitFrame";
export default function OrbitFrame({html,receive,times}:FrameProps){
  const ref=useRef<WebView<unknown>>(null);
  const source=useMemo(()=>({html}),[html]);
  const sync=()=>{if(times)ref.current?.injectJavaScript("window.updateSchedule?.("+JSON.stringify(times)+");true;")};
  useEffect(sync,[times]);
  return <WebView<unknown> ref={ref} source={source} originWhitelist={["*"]}
    onShouldStartLoadWithRequest={request=>request.url==="about:blank"||request.url.startsWith("data:text/html")}
    onLoadEnd={sync} onMessage={event=>receive(event.nativeEvent.data)} />;
}
