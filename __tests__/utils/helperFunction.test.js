/**
 * This config is needed, otherwise throws error
 * @jest-environment jsdom
 */
import { getSymbol, getFormattedDate } from "../../src/utils/helperFunction";

describe("helper function", () => {
  test("getSymbol", () => {
    expect(getSymbol("hourly")).toBe("h");
    expect(getSymbol("percent")).toBe("%");
    expect(getSymbol("fdjskal;fjdsa")).toBe(" fdjskal;fjdsa");
    expect(getSymbol("")).toBe("");
  });
  test("getFormmatedDate", () => {
    expect(getFormattedDate("2019-06-24T14:30:00.000Z")).toBe("24 Jun 14:30");
    expect(getFormattedDate("2019-06-30T16:30:00.000Z")).toBe("30 Jun 16:30");
    expect(getFormattedDate("2018-10-12T14:30:00.000Z")).toBe("12 Oct 14:30");
    expect(getFormattedDate("2018-10-12T14:30:00")).toBe("12 Oct 14:30");
    expect(getFormattedDate("2019-11-13T14:30")).toBe("13 Nov 14:30");
  });

});
