import React, { useState } from "react";
import { View, Text, Pressable, TextInput, StyleSheet } from "react-native";
import { Theme, hm, events } from "../model";

export type Task = { id: string; date: string; slot: number; name: string; done: boolean };
export const dateKey = (d: Date) => [d.getFullYear(), d.getMonth()+1, d.getDate()].join("-");
export const dateLabel = (d: Date) => d.toLocaleDateString("ru-RU", { weekday:"long", day:"numeric", month:"long" });
const slots = ["До Фаджра", "Фаджр → Зухр", "Зухр → Аср", "Аср → Магриб", "Магриб → Иша", "После Иша"];
export default function Day({c, today, tasks, save, schedule, locate, status}:{
  c: Theme; today: Date; tasks: Task[]; save:(tasks:Task[])=>void;
  schedule?: typeof events; locate:()=>void; status:string;
}) {
  const [offset, move] = useState(0);
  const [draft, edit] = useState<Task>();
  const [confirm, ask] = useState(false);
  const day = new Date(today);
  day.setDate(day.getDate()+offset);
  const date = dateKey(day);
  const list = tasks.filter(t=>t.date===date);
  const finished = list.filter(t=>t.done).length;
  const card = { backgroundColor:c.card, padding:16, borderRadius:20, gap:10 };
  const ink = { color:c.ink, fontSize:16 };
  const button = (label:string, action:()=>void, active=false) => (
    <Pressable key={label} accessibilityRole="button" onPress={action}
      style={[s.btn,{backgroundColor:active?"#106957":c.muted}]}>
      <Text style={{color:active?"white":c.ink,fontWeight:"600"}}>{label}</Text>
    </Pressable>
  );
  const close = () => {edit(undefined); ask(false)};
  if(draft) return <View style={card}>
    <Text style={[ink,s.title]}>{draft.id?"Изменить дело":"Новое дело"}</Text>
    <Text style={{color:c.soft}}>{dateLabel(day)}</Text>
    <TextInput autoFocus accessibilityLabel="Дело" placeholder="Что нужно сделать?" placeholderTextColor={c.soft}
      multiline maxLength={240} value={draft.name} onChangeText={name=>edit({...draft,name})}
      style={[ink,{backgroundColor:c.bg,padding:16,borderRadius:14,minHeight:80}]}/>
    <Text style={ink}>Когда?</Text>
    <View style={[s.row,{flexWrap:"wrap",justifyContent:"flex-start"}]}>
      {slots.map((name,slot)=>button(name,()=>edit({...draft,slot}),slot===draft.slot))}
    </View>
    {draft.name.trim() && !confirm ? button("Сохранить",()=>{
      const task = {...draft,name:draft.name.trim(),id:draft.id||String(Date.now())};
      save(draft.id?tasks.map(t=>t.id===draft.id?task:t):[...tasks,task]); close();
    },true):null}
    {draft.id ? button(confirm?"Удалить окончательно":"Удалить",()=>{
      if(!confirm) return ask(true);
      save(tasks.filter(t=>t.id!==draft.id));close();
    }):null}
    {button("Отмена",close)}
  </View>;
  const bounds = schedule ? ["00:00", ...schedule.filter((_,i)=>i!==1).map(e=>hm(e.time)), "24:00"] : null;
  return <>
    <View style={s.row}>
      <Text style={[ink,s.title]}>Мой день</Text>
      {button("＋ Дело",()=>edit({id:"",name:"",date,slot:1,done:false}),true)}
    </View>
    <View style={{backgroundColor:"#105749",borderRadius:24,padding:18,gap:15}}>
      <View style={s.row}>
        {button("‹",()=>move(offset-1))}
        <Pressable onPress={()=>move(0)} style={{flex:1}}>
          <Text style={{color:"white",textAlign:"center",fontWeight:"700",fontSize:17}}>{offset===0?"Сегодня":offset===1?"Завтра":offset===-1?"Вчера":"К сегодня"}</Text>
          <Text style={{textAlign:"center",color:"#cef1e4"}}>{dateLabel(day)}</Text>
        </Pressable>
        {button("›",()=>move(offset+1))}
      </View>
      <View style={{backgroundColor:"#ffffff32",borderRadius:4,height:6}}>
        <View style={{backgroundColor:"#b9ebbd",borderRadius:4,height:6,width:list.length?`${100*finished/list.length}%`:"0%"}}/>
      </View>
      <Text style={{color:"white"}}>Выполнено: {finished} из {list.length}</Text>
    </View>
    {!schedule && !offset ? button(status,locate):null}
    {slots.map((label,slot)=><View key={label} style={card}>
      <View style={s.row}>
        <View style={{flex:1}}>
          <Text style={[ink,{fontWeight:"700"}]}>{label}</Text>
          {bounds && !offset ? <Text style={{color:c.soft}}>{bounds[slot]} – {bounds[slot+1]}</Text>:null}
        </View>
        <Pressable accessibilityRole="button" accessibilityLabel={"Добавить: "+label} style={[s.btn,{backgroundColor:c.muted}]}
          onPress={()=>edit({id:"",date,slot,name:"",done:false})}>
          <Text style={{color:c.accent,fontSize:22}}>＋</Text>
        </Pressable>
      </View>
      {list.filter(t=>t.slot===slot).map(task=><View style={s.row} key={task.id}>
        <Pressable accessibilityRole="checkbox" accessibilityLabel={task.name} accessibilityState={{checked:task.done}}
          onPress={()=>save(tasks.map(t=>t.id===task.id?{...t,done:!t.done}:t))}
          style={[s.row,{flex:1,justifyContent:"flex-start",minHeight:44}]}>
          <Text style={{color:c.accent,fontSize:24}}>{task.done?"☑":"○"}</Text>
          <Text style={[ink,{flex:1,textDecorationLine:task.done?"line-through":"none"}]}>{task.name}</Text>
        </Pressable>
        {button("•••",()=>edit(task))}
      </View>)}
    </View>)}
  </>;
}
const s=StyleSheet.create({
  title:{fontWeight:"700",fontSize:26},
  row:{flexDirection:"row",alignItems:"center",justifyContent:"space-between",gap:8},
  btn:{paddingHorizontal:12,minWidth:44,minHeight:44,borderRadius:14,alignItems:"center",justifyContent:"center"}
});
