import {
  WiCloudy, WiDayCloudy, WiDaySunny, WiFog, WiNightAltCloudy, WiNightClear,
  WiRain, WiSnow, WiSprinkle, WiThunderstorm,
} from "react-icons/wi";
import { describe } from "@/lib/weather";

export default function SkyIcon({ code, isDay = true, className }: { code: number; isDay?: boolean; className?: string }) {
  const { sky, label } = describe(code);
  const Icon = {
    clear: isDay ? WiDaySunny : WiNightClear,
    partly: isDay ? WiDayCloudy : WiNightAltCloudy,
    cloudy: WiCloudy,
    fog: WiFog,
    drizzle: WiSprinkle,
    rain: WiRain,
    snow: WiSnow,
    storm: WiThunderstorm,
  }[sky];
  return <Icon className={className} role="img" aria-label={label} />;
}
