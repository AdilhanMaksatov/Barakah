import Svg, { Path } from "react-native-svg";
const paths = [
  "M3 20h18M5 20v-7h14v7M7 13C2 8 10 7 12 3c2 4 10 5 5 10M10 20v-3a2 2 0 0 1 4 0v3",
  "M12 2a10 10 0 1 1-.01 0M16.5 6.5l-2.7 7.3-6.3 3.7 2.7-7.3Z",
  "M12 3a8 8 0 1 1-.01 0M12 7a4 4 0 1 1-.01 0M12 19v3M9 22l3-3 3 3",
  "M4 5h6v6H4zM14 5h6v6h-6zM4 15h6v6H4zM14 15h6v6h-6z",
  "M4 7h6m4 0h6M4 17h10m4 0h2M12 5a2 2 0 1 1-.01 0M16 15a2 2 0 1 1-.01 0",
  "M5 11a7 7 0 0 1 14 0v3l2 4H3l2-4ZM10 21h4M12 2v2",
  "M4 12l5 5L20 6",
  "M12 2a10 10 0 1 1-.01 0",
];
export default function Icon({
  i,
  color,
  size = 23,
  fill = false,
}: {
  i: number;
  color: string;
  size?: number;
  fill?: boolean;
}) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path
        d={paths[i]}
        stroke={color}
        fill={fill ? color : "none"}
        strokeWidth={1.7}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}
