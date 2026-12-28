import Svg, { Circle, Path, Text as Label } from "react-native-svg";
import { View, Text } from "react-native";
import { events as template, phase, hm, Theme } from "../model";

function point(t: number, r = 105) {
  const a = (Math.PI * t) / 720;
  return { x: 180 - r * Math.sin(a), y: 135 + r * Math.cos(a) };
}
export default function Clock({
  events, m,
  c,
  width,
}: {
  events:typeof template; m: number;
  c: Theme;
  width: number;
}) {
  const { next, left } = phase(m,events);
  const side = Math.min(400, width);
  const now = point(m);
  const labels = [
    [60, 111],
    [82, 45],
    [216, 18],
    [272, 45],
    [301, 112],
    [304, 168],
  ];
  return (
    <View
      style={{
        alignSelf: "center",
        width: side,
        height: side * 0.75,
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Svg
        viewBox="0 0 360 270"
        width={side}
        height={side * 0.75}
        style={{ position: "absolute" }}
      >
        {events.map((e, i) => {
          const end = events[i + 1]?.time ?? (1440+events[0].time),
            a = point(e.time),
            b = point(end);
          return (
            <Path
              key={e.name}
              d={`M${a.x} ${a.y} A105 105 0 ${end - e.time > 720 ? 1 : 0} 1 ${b.x} ${b.y}`}
              stroke={e.color}
              strokeWidth={12}
              fill="none"
            />
          );
        })}
        {events.map((e, i) => {
          const p = point(e.time);
          return (
            <Circle
              key={i}
              cx={p.x}
              cy={p.y}
              r={5}
              fill="#fff"
              stroke={e.color}
              strokeWidth={3}
            />
          );
        })}
        {events.map((e, i) => (
          <Label
            key={i}
            x={labels[i][0]}
            y={labels[i][1]}
            fill={c.ink}
            fontFamily="Arial"
            fontSize={14}
            fontWeight="500"
            textAnchor={i < 2 ? "end" : i > 3 ? "start" : "middle"}
          >
            {e.name}
          </Label>
        ))}
        <Circle
          cx={now.x}
          cy={now.y}
          r={11}
          fill="#fff"
          stroke="#FF5638"
          strokeWidth={4}
        />
      </Svg>
      <Text
        maxFontSizeMultiplier={1.1}
        style={{
          color: c.ink,
          fontSize: Math.min(52, side * 0.14),
          fontWeight: "600",
          letterSpacing: -1.5,
          fontVariant: ["tabular-nums"],
        }}
      >
        {hm(left, false)}
      </Text>
      <Text
        maxFontSizeMultiplier={1.15}
        style={{ fontSize: 17, color: c.soft }}
      >
        до {next.until}
      </Text>
    </View>
  );
}
