import { isValidTime } from "./time";

describe("isValidTime", () => {
  it.each([
    ["00:00", true],
    ["23:59", true],
    ["08:30", true],
    ["24:00", false],
    ["12:60", false],
    ["8:30", false],
    ["12:5", false],
    ["", false],
    ["abc", false],
    ["08:00 ", false],
  ])("isValidTime(%s) => %s", (input, expected) => {
    expect(isValidTime(input)).toBe(expected);
  });
});
