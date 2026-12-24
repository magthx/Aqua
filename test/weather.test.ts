import { test } from "node:test";
import assert from "node:assert/strict";
import { compass, degrees, describe, nextHours, uvLevel, type Forecast } from "../src/lib/weather.ts";

test("weather codes map to a sky", () => {
  assert.equal(describe(0).sky, "clear");
  assert.equal(describe(63).sky, "rain");
  assert.equal(describe(75).sky, "snow");
  assert.equal(describe(95).sky, "storm");
});

test("formatting", () => {
  assert.equal(degrees(20, "F"), "68°");
  assert.equal(compass(350), "N");
  assert.equal(uvLevel(8), "Muy alto");
});

test("hourly forecast starts at the current hour", () => {
  const time = ["2026-01-01T09:00", "2026-01-01T10:00", "2026-01-01T11:00"];
  const zeros = [0, 0, 0];
  const forecast = {
    current: { time: "2026-01-01T10:45" },
    hourly: { time, temperature_2m: [1, 2, 3], weather_code: zeros, precipitation_probability: zeros, is_day: zeros },
  } as unknown as Forecast;
  assert.deepEqual(nextHours(forecast, 2).map((h) => h.temperature), [2, 3]);
});
