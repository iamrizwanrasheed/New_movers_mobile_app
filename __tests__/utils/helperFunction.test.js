/**
 * This config is needed, otherwise throws error
 * @jest-environment jsdom
 */
import { getSymbol } from "../../src/utils/helperFunction";

describe("helper function", () => {
  test("getSymbol", () => {
    expect(getSymbol("hourly")).toBe("h");
    expect(getSymbol("percent")).toBe("%");
    expect(getSymbol("fdjskal;fjdsa")).toBe(" fdjskal;fjdsa");
    expect(getSymbol("")).toBe("");
    expect(getSymbol(1)).toBe(" 1");
  });
});
