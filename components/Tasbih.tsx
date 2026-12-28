import React,{useState} from "react";
import { View, Text, Pressable, TextInput, StyleSheet } from "react-native";
import type {Theme} from "../model";
import Strand from "./Strand";
import {Entry,entry,groups,singles,icons,names} from "./phrases";

const colors=["#107565","#315dae","#994919","#7246a1","#b63957","#283344","#2ba7bc","#b58c37"];
type Config={records:Record<string,Entry>;selected:string;shade:string;pattern:number};
type Props=Config & Entry & {stone:number;theme:Theme;change:(patch:Partial<Config>)=>void;step:(id:string,item:Entry,delta:number)=>void};
export default function Tasbih(props:Props){
  const {theme:c,records,selected,change,step}=props;
  const [screen,show]=useState<"list"|"edit"|"count">("count");
  const [group,open]=useState(-1);
  const [confirm,ask]=useState(false);
  const [creating,create]=useState(false);
  const current=records[selected]??{phrase:props.phrase,count:props.count,goal:props.goal};
  const {phrase,goal,count}=current;
  const [name,rename]=useState("");
  const [target,setGoal]=useState("");
  const shade=props.shade||colors[props.stone];
  const [hex,paint]=useState(shade);
  const [pattern,decorate]=useState(props.pattern);
  const valid=/^#[a-f0-9]{6}$/i.test(hex);
  const ink={color:c.ink,fontSize:16};
  const soft={color:c.soft,fontSize:14};
  const green="#126954";
  const go=(next:typeof screen)=>{ask(false);show(next)};
  const edit=(fresh:boolean)=>{
    create(fresh);rename(fresh?"":phrase);setGoal(String(fresh?33:goal));
    paint(shade);decorate(props.pattern);go("edit");
  };
  const button=(label:string,action:()=>void,active=false)=>(
    <Pressable key={label} accessibilityRole="button" onPress={action} style={[s.button,{backgroundColor:active?green:c.card}]}>
      <Text style={{fontWeight:"600",color:active?"white":c.accent}}>{label}</Text>
    </Pressable>
  );
  function item(id:string,data:Entry,index=-1){
    const value=records[id]??data;
    return <Pressable key={id} accessibilityRole="button" style={[s.tile,{backgroundColor:c.card}]}
      onPress={()=>{change({selected:id,records:{...records,[id]:value}});go("count")}}>
      <View style={{flex:1,gap:5}}>
        <Text style={[ink,{fontWeight:"700"}]} numberOfLines={2}>{names[index]??value.phrase}</Text>
        {index>=0 && <Text style={soft} numberOfLines={1}>{value.phrase}</Text>}
        {value.count>0 && <Text style={soft}>Всего: {value.count}</Text>}
      </View>
      {index>=0?<Text style={{fontSize:42}}>{icons[index]}</Text>:<Text style={s.badge}>{value.goal}</Text>}
    </Pressable>
  }
  if(screen==="list")return <>
    <View style={s.row}>
      {button("‹ Назад",()=>group>=0?open(-1):go("count"))}
      <Text style={[ink,{fontWeight:"700"}]}>Зикры</Text>
      {button("＋",()=>edit(true),true)}
    </View>
    {group>=0 ? <>
      <Text style={[ink,s.title]}>{names[group]}</Text>
      <Text style={soft}>Личная подборка · число повторений можно менять</Text>
      {groups[group].map((data,i)=>item(group+":"+i,data))}
    </>:<>
      {groups.map((list,i)=><Pressable accessibilityRole="button" key={i} onPress={()=>open(i)} style={[s.tile,{backgroundColor:c.card}]}>
        <View style={{flex:1,gap:5}}>
          <Text style={[ink,{fontWeight:"700",fontSize:18}]}>{names[i]}</Text>
          <Text style={soft}>{list.length} зикров</Text>
        </View>
        <Text style={{fontSize:54}}>{icons[i]}</Text>
      </Pressable>)}
      <Text style={soft}>Мои зикры</Text>
      {Object.keys(records).filter(k=>k.startsWith("my")).reverse().map(k=>item(k,records[k]))}
      {item("legacy",{...entry(props.phrase,props.goal),count:props.count})}
      <Text style={soft}>Другие зикры</Text>
      {singles.map((data,i)=>item("s"+i,data,i<4?i+3:-1))}
    </>}
  </>;
  if(screen==="edit")return <>
    <View style={s.row}>
      <Text style={[ink,s.title]}>{creating?"Новый зикр":"Настройки"}</Text>
      {button("Отмена",()=>go(creating?"list":"count"))}
    </View>
    <Text style={soft}>Слова зикра</Text>
    <TextInput accessibilityLabel="Слова зикра" multiline placeholder="Введи текст" placeholderTextColor={c.soft}
      value={name} onChangeText={rename} style={[ink,s.input,{backgroundColor:c.card}]}/>
    <Text style={soft}>Цель · от 1 до 9999</Text>
    <View style={s.row}>
      {[33,99,100].map(n=>button(String(n),()=>setGoal(String(n)),target===String(n)))}
      <TextInput accessibilityLabel="Своя цель" keyboardType="number-pad" maxLength={4} selectTextOnFocus
        value={target} onChangeText={setGoal} style={[ink,s.input,{backgroundColor:c.card,flex:1,minWidth:76}]}/>
    </View>
    <View style={[s.tile,{backgroundColor:c.card,padding:8}]}>
      <View style={{height:108,flexShrink:1,overflow:"hidden",justifyContent:"center"}}>
        <Strand color={valid?hex:shade} pattern={pattern} count={0}/>
      </View>
      <View style={{flex:1,gap:6}}>
        <Text style={soft}>Свой цвет</Text>
        <TextInput accessibilityLabel="Свой цвет" value={hex} autoCapitalize="none" autoCorrect={false}
          onChangeText={paint} maxLength={7} style={[ink,s.input,{backgroundColor:c.bg}]}/>
      </View>
    </View>
    <View style={[s.row,{flexWrap:"wrap",justifyContent:"center"}]}>
      {colors.map(color=><Pressable key={color} accessibilityRole="button" accessibilityLabel={color}
        onPress={()=>paint(color)} style={[s.button,{backgroundColor:color,borderRadius:24}]}>
        <Text style={{color:"white",fontSize:20}}>{hex===color?"✓":""}</Text>
      </Pressable>)}
    </View>
    <Text style={soft}>Узор для всех чёток</Text>
    <View style={[s.row,{flexWrap:"wrap"}]}>
      {["Ромбы","Цветы","Без узора"].map((p,i)=>button(p,()=>decorate(i),pattern===i))}
    </View>
    {valid && name.trim() && /^[1-9]\d{0,3}$/.test(target)?button("Сохранить",()=>{
      const id=creating?"my"+Date.now():selected;
      change({selected:id,shade:hex,pattern,records:{...records,[id]:{phrase:name.trim(),count:creating?0:count,goal:Number(target)}}});
      go("count");
    },true):<Text style={ink}>Укажи текст, цель и цвет в формате #107565</Text>}
  </>;
  const progress=count?(count-1)%goal+1:0;
  return <>
    <View style={s.row}>
      {button("Зикры",()=>{open(-1);go("list")})}
      {button("Настроить",()=>edit(false))}
    </View>
    <Text style={[ink,s.title,{textAlign:"center"}]}>{phrase}</Text>
    <Pressable accessibilityRole="button" accessibilityLabel="Добавить повторение"
      onPress={()=>{ask(false);step(selected,current,1)}} style={[s.tile,{backgroundColor:c.card,paddingVertical:0}]}>
      <View pointerEvents="none" style={{flex:1,gap:10,alignItems:"center"}}>
        <Text style={soft}>{progress===goal?"Круг завершён":"Круг "+(Math.floor(count/goal)+1)}</Text>
        <Text adjustsFontSizeToFit numberOfLines={1} style={[ink,{fontWeight:"700",fontSize:goal>999?38:55}]}>{progress}</Text>
        <Text style={ink}>из {goal}</Text>
        <View style={{width:"85%",height:5,borderRadius:6,backgroundColor:c.muted}}>
          <View style={{width:`${100*progress/goal}%`,height:5,borderRadius:6,backgroundColor:shade}}/>
        </View>
        <Text style={soft}>Всего: {count}</Text>
      </View>
      <Strand color={shade} pattern={props.pattern} count={count}/>
    </Pressable>
    <Text style={[soft,{textAlign:"center"}]}>Нажми на бусину или число</Text>
    {confirm && <Text style={ink}>Обнулить этот зикр?</Text>}
    {count>0 && <View style={s.row}>
      {confirm?button("Отмена",()=>ask(false)):button("−1",()=>step(selected,current,-1))}
      {confirm?button("Да, обнулить",()=>{step(selected,current,-count);ask(false)}):button("Сбросить",()=>ask(true))}
    </View>}
  </>;
}
const s=StyleSheet.create({
  row:{flexDirection:"row",flexWrap:"wrap",alignItems:"center",justifyContent:"space-between",gap:8},
  tile:{flexDirection:"row",alignItems:"center",gap:10,borderRadius:22,padding:16,overflow:"hidden"},
  button:{minHeight:46,minWidth:46,paddingHorizontal:11,borderRadius:15,alignItems:"center",justifyContent:"center"},
  badge:{padding:12,minWidth:46,textAlign:"center",backgroundColor:"#22685e",color:"white",borderRadius:14,overflow:"hidden"},
  title:{fontWeight:"700",fontSize:22},
  input:{padding:12,minWidth:0,borderRadius:14}
});
