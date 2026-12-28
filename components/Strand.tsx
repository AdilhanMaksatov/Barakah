import React,{useRef,useEffect} from "react";
import { Animated,View } from "react-native";
import Svg,{Circle,Defs,RadialGradient,Stop,Path,G,Ellipse} from "react-native-svg";

export function tint(hex:string,amount:number){
  return "#"+[1,3,5].map(i=>{
    const n=parseInt(hex.slice(i,i+2),16);
    return Math.round(n+((amount>0?255:0)-n)*Math.abs(amount)).toString(16).padStart(2,"0");
  }).join("");
}
export default function Strand({color,pattern,count}:{color:string;pattern:number;count:number}){
  const motion=useRef(new Animated.Value(0)).current;
  const last=useRef(count);
  useEffect(()=>{
    const diff=count-last.current;
    last.current=count;
    if(!diff)return;
    motion.setValue(diff>0?-92:92);
    const animation=Animated.timing(motion,{toValue:0,duration:230,useNativeDriver:true});
    animation.start();
    return ()=>animation.stop();
  },[count]);
  return <View pointerEvents="none" style={{height:346,width:128,overflow:"hidden",alignItems:"center"}}>
    <View style={{width:5,height:"100%",backgroundColor:"#b38a4a",borderLeftWidth:2,borderColor:"#ffdf98"}}/>
    <Animated.View style={{position:"absolute",top:-149,transform:[{translateY:motion}]}}>
      <Svg width={128} height={644} viewBox="0 0 128 644">
        <Defs><RadialGradient id="stone" cx="32%" cy="24%" r="78%">
          <Stop offset="0" stopColor={tint(color,.74)}/><Stop offset=".42" stopColor={color}/>
          <Stop offset=".92" stopColor={tint(color,-.68)}/><Stop offset="1" stopColor={tint(color,-.36)}/>
        </RadialGradient></Defs>
        {Array.from({length:7},(_,i)=><G key={i} x={64} y={46+i*92}>
          <Ellipse cx={2} cy={6} rx={43} ry={41} fill="#000" opacity={.13}/>
          <Path d="M-8 -46H8L11 -40H-11Z M-11 40H11L8 46H-8Z" fill="#d9af63"/>
          <Circle r={42} fill="url(#stone)"/>
          {pattern!==2 && <G stroke="#ffdf97" fill="none" strokeWidth={1.4}>
            <Path d="M-39 -14Q0 -3 39 -14 M-39 14Q0 25 39 14" />
            {[-30,-15,0,15,30].map(x=><G key={x} x={x} y={5-x*x/260}>
              <Path d={pattern===0?"M0 -10L7 0L0 10L-7 0Z":"M0 0C-18 -13 4 -12 0 0C18 -13 -4 -12 0 0C18 13 -4 12 0 0C-18 13 4 12 0 0"}/>
              <Circle r={2} fill="#fff2c9"/>
            </G>)}
          </G>}
          <Ellipse cx={-14} cy={-24} rx={12} ry={5} fill="white" opacity={.48} transform="rotate(-26 -14 -24)"/>
        </G>)}
      </Svg>
    </Animated.View>
  </View>
}
