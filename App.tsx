import React,{useState,useEffect,useMemo} from "react";
import {Modal,View,StyleSheet,useWindowDimensions,Text,ScrollView,Pressable,Linking,Alert} from "react-native";
import {SafeAreaProvider,SafeAreaView} from "react-native-safe-area-context";
import {StatusBar} from "expo-status-bar";
import Storage from "@react-native-async-storage/async-storage";
import {palette} from "./model";
import {Entry} from "./components/phrases";
import type {Task} from "./components/Day";
import Tasbih from "./components/Tasbih";
import Direction,{usePosition} from "./components/Qibla";
import OrbitFrame from "./OrbitFrame";
import {scheduleFor} from "./schedule";
import {orbit} from "./orbit";

const initial = {
  night: false,
  fast: false,
  done: [] as number[], checkedDate:"", hanafi:true, tasks: [] as Task[],
  bells: [] as number[],
  count: 0,
  phrase: "Субханаллах",
  goal: 33,
  stone: 0, shade:"", pattern:0, selected:"legacy", records:{} as Record<string,Entry>,
};
const key = "barakah-demo-1";

const orbitKey="barakah-orbit-v1";
function migrate(old:typeof initial){
  type Day={t:{n:string;s:number;c:boolean}[];p:boolean[];a:number[]};
  const days:Record<string,Day>={};
  const get=(date:string)=>days[date]??={t:[],p:[],a:[]};
  old.tasks.forEach(t=>get(t.date).t.push({n:t.name,s:t.slot,c:t.done}));
  if(old.checkedDate)get(old.checkedDate).p=[0,2,3,4,5].map(i=>old.done.includes(i));
  return {days,city:"Бишкек",offset:0,min:25,dark:old.night,tone:"blue",hanafi:old.hanafi};
}
export default function App(){
  const [html,load]=useState("");
  const [prefs,set]=useState(initial);
  const [dark,theme]=useState(false);
  const [hanafi,method]=useState(true);
  const [panel,show]=useState("");
  const [error,warn]=useState("");
  const [city,choose]=useState("Бишкек");
  const [useGPS,enableGPS]=useState(false);
  const [minute,tick]=useState(()=>Math.floor(Date.now()/60000));
  const gps=usePosition();
  const c=palette(dark);
  const {width,height}=useWindowDimensions();
  const wide=width>=640;
  const dismiss=()=>show("");
  const fail=()=>warn("Не удалось сохранить изменения");
  useEffect(()=>{
    Promise.all([Storage.getItem(key),Storage.getItem(orbitKey)]).then(([old,stored])=>{
      const previous={...initial,...JSON.parse(old||"{}")};
      const state=stored?JSON.parse(stored):migrate(previous);
      theme(state.dark);method(state.hanafi);choose(state.city);set(previous);load(orbit(state,scheduleFor(state.city,undefined,new Date(),state.hanafi)));
    }).catch(()=>warn("Не удалось загрузить данные"));
    const timer=setInterval(()=>tick(Math.floor(Date.now()/60000)),1000);
    return ()=>clearInterval(timer);
  },[]);
  useEffect(()=>{if(html)Storage.setItem(key,JSON.stringify(prefs)).catch(fail)},[prefs,html]);
  const times=useMemo(()=>scheduleFor(city,useGPS?gps.pos:undefined,new Date(minute*60000),hanafi),[city,useGPS,gps.pos,minute,hanafi]);
  useEffect(()=>{
    if(gps.status.includes("Повторить"))Alert.alert("Геопозиция",gps.status);

  },[gps.status]);
  function receive(raw:string){
    const {type,value}=JSON.parse(raw);
    if(type==="save"){
      const state=JSON.parse(value);
      theme(state.dark);method(state.hanafi);choose(state.city);
      Storage.setItem(orbitKey,value).catch(fail);
    }
    if(type==="link" && /^https:\/\/(sunnah\.com|quran\.com|www\.islamic-relief\.org\.uk)\//.test(value))Linking.openURL(value);
    if(type==="gps"){enableGPS(true);gps.locate()}
    if(type==="city")enableGPS(false);
    if(type==="compass"||type==="tasbih")show(type);
  }
  return <SafeAreaProvider>
    <StatusBar style={dark?"light":"dark"}/>
    <SafeAreaView style={{flex:1,backgroundColor:c.bg}}>
      {!!error&&<Text style={{color:c.ink}}>{error}</Text>}
      {!!html&&<OrbitFrame html={html} receive={receive} times={times}/>}
      <Modal visible={!!panel} transparent animationType="fade" onRequestClose={dismiss}
        supportedOrientations={["portrait","landscape","landscape-left","landscape-right"]}>
        <View style={{flex:1,backgroundColor:"#102e2873",justifyContent:wide?"center":"flex-end",alignItems:"center"}}>
          <Pressable accessibilityRole="button" accessibilityLabel="Закрыть окно"
            style={StyleSheet.absoluteFill} onPress={dismiss}/>
          <SafeAreaView edges={wide?["left","right"]:["left","right","bottom"]}
            style={{backgroundColor:c.bg,width:"100%",maxWidth:540,height:Math.min(820,height-Math.max(58,height*.1)),
              borderTopLeftRadius:24,borderTopRightRadius:24,borderBottomLeftRadius:wide?24:0,borderBottomRightRadius:wide?24:0,
              overflow:"hidden"}}>
          <Pressable onPress={dismiss} accessibilityRole="button" style={{padding:16}}>
            <Text style={{color:c.accent,fontSize:18}}>‹ Назад</Text>
          </Pressable>
          <ScrollView automaticallyAdjustKeyboardInsets keyboardShouldPersistTaps="handled"
            contentContainerStyle={{gap:14,padding:16,width:"100%",maxWidth:480,alignSelf:"center"}}>
            {panel==="compass"&&<Direction {...gps} c={c}/>}
            {panel==="tasbih"&&<Tasbih {...prefs} theme={c}
              change={patch=>set(previous=>({...previous,...patch}))}
              step={(id,item,delta)=>set(previous=>{
                const current=previous.records[id]??item;
                return {...previous,records:{...previous.records,[id]:{...current,count:Math.max(0,current.count+delta)}}};
              })}/>}
          </ScrollView>
          </SafeAreaView>
        </View>
      </Modal>
    </SafeAreaView>
  </SafeAreaProvider>;
}
