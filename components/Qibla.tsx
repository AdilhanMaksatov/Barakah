import React,{useState,useEffect} from "react";
import { View,Text,Pressable,Platform } from "react-native";
import * as Location from "expo-location";
import { Coordinates, Qibla } from "adhan";
import { Theme } from "../model";

export function usePosition(){
  const [pos,set]=useState<Coordinates>();
  const [status,label]=useState("Определить по GPS");
  async function locate(){
    label("Определяем положение…");
    try {
      const permission=await Location.requestForegroundPermissionsAsync();
      if(!permission.granted){label("Разреши геопозицию · Повторить");return}
      const {coords}=await Location.getCurrentPositionAsync({accuracy:Location.Accuracy.Balanced});
      set(new Coordinates(coords.latitude,coords.longitude));
      label("Обновить GPS");
    } catch {label("GPS недоступен · Повторить")}
  }
  return {pos,locate,status};
}
export default function Direction({pos,locate,status,c}:{c:Theme}&ReturnType<typeof usePosition>){
  const [heading,turn]=useState<number>();
  const [hint,note]=useState("");
  useEffect(()=>{
    if(!pos)return;
    let live=true, sub:Location.LocationSubscription|undefined;
    const fallback="Нет точных показаний. Используй угол от истинного севера.";
    note(Platform.OS==="web"?fallback:"Держи телефон горизонтально и опиши им восьмёрку.");
    turn(undefined);
    if(Platform.OS==="web")return;
    Location.watchHeadingAsync(h=>{
      if(!live)return;
      const ok=h.trueHeading>=0 && h.accuracy>=1;
      turn(ok?h.trueHeading:undefined);
      note(ok?"Поверни телефон стрелкой вперёд":"Для калибровки опиши телефоном восьмёрку");
    }).then(s=>{if(live)sub=s;else s.remove()}).catch(()=>{if(live)note(fallback)});
    return ()=>{live=false;sub?.remove()};
  },[pos]);
  const bearing=pos?Qibla(pos):0;
  const delta=(bearing-(heading??0)+540)%360-180;
  return <>
    <Text style={{color:c.ink,fontSize:27,fontWeight:"700"}}>Компас Киблы</Text>
    {pos && <>
      <Text style={{color:c.ink,textAlign:"center",fontSize:19}}>{Math.round(bearing)%360}° от истинного севера</Text>
      <View style={{width:"95%",maxWidth:340,alignSelf:"center",aspectRatio:1,borderRadius:200,backgroundColor:"#104b42",alignItems:"center",justifyContent:"center"}}>
        {Array.from({length:36},(_,i)=><View key={i} style={{position:"absolute",height:"94%",transform:[{rotate:(10*i-(heading??0))+"deg"}]}}>
          <Text style={{color:"#eddaaa",fontSize:16}}>{["С","В","Ю","З"][i/9]??"·"}</Text>
        </View>)}
        <View style={{height:"72%",alignItems:"center",justifyContent:"space-between",transform:[{rotate:delta+"deg"}]}}>
          <Text style={{fontSize:36}}>🕋</Text>
          <View style={{width:5,flex:1,backgroundColor:"#ffe2a2"}}/>
          <View style={{width:16,height:16,borderRadius:9,backgroundColor:"white"}}/>
          <View style={{width:4,flex:1,backgroundColor:"#ffffff55"}}/>
          <View style={{height:44}}/>
        </View>
      </View>
      <Text style={{color:c.ink,textAlign:"center",fontSize:18}}>{heading===undefined?"Север сверху · статичная схема":Math.abs(delta)<5?"В направлении Киблы":(delta>0?"Вправо ":"Влево ")+Math.round(Math.abs(delta))+"°"}</Text>
      <Text style={{color:c.soft,textAlign:"center"}}>{hint}</Text>
    </>}
    <Pressable onPress={locate} style={{backgroundColor:c.card,padding:18,borderRadius:18}}>
      <Text style={{color:c.accent,textAlign:"center"}}>{status}</Text>
    </Pressable>
  </>;
}
