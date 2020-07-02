/**
 * This config is needed, otherwise throws error
 * @jest-environment jsdom
 */
import {
  getSymbol,
  getFormattedDate,
  zeroPad,
  getTimeDiff,
  addTimes,
  tConv24,
  getFirstTodayIndex,
  getCommaSeparatedValues,
  formatAMPM,
  convertHourAndDateForEvents
} from "../../src/utils/helperFunction";

describe("helper functions", () => {
  test("formatAMPM", () => {
    const date = new Date("2020-04-11T20:00:45.680Z");
    const dateTwoDate = new Date("2020-04-11T16:00:45.680Z");

    const dateFormat = formatAMPM(date);
    const dateTwoFormat = formatAMPM(dateTwoDate);

    expect("04:00 PM").toStrictEqual(dateFormat);
    expect("12:00 PM").toStrictEqual(dateTwoFormat);
  });

  // new Date(start_time).toLocaleString("en-US", {
  //   timeZone: "America/Vancouver"
  // });

  test("convertHourAndDateForEvents", () => {
    const expected = [new Date("2020-04-09T11:00:00.000Z"), 7, 16];

    const data = {
      start_time: "2020-04-09T11:00:00.000Z",
      end_time: "2020-04-11T20:00:45.680Z"
    };

    const dataReturn = convertHourAndDateForEvents(data);

    expect(expected.sort()).toEqual(dataReturn.sort());
  });

  test("getSymbol", () => {
    expect(getSymbol("hourly")).toBe("h");
    expect(getSymbol("percent")).toBe("%");
    expect(getSymbol("fdjskal;fjdsa")).toBe(" fdjskal;fjdsa");
    expect(getSymbol("")).toBe("");
    expect(getSymbol(undefined)).toBe("");
  });

  test("zeroPad", () => {
    let maxDigits;
    maxDigits = 5;
    expect(zeroPad(10, maxDigits)).toBe("00010");
    maxDigits = 10;
    expect(zeroPad(10, maxDigits)).toBe("0000000010");
    maxDigits = 3;
    expect(zeroPad(10, maxDigits)).toBe("010");
    maxDigits = -1;
    expect(zeroPad(10, maxDigits)).toBe("10");
    maxDigits = 0;
    expect(zeroPad(10, maxDigits)).toBe("10");
    maxDigits = -5000;
    expect(zeroPad(10, maxDigits)).toBe("10");
  });

  test("getTimeDiff", () => {
    let timeStart;
    let timeEnd;

    timeStart = "10:00";
    timeEnd = "20:30";
    expect(getTimeDiff(timeStart, timeEnd)).toStrictEqual({
      diffInDecimal: 10.5,
      diffFormatted: "10:30"
    });

    timeStart = "10:00";
    timeEnd = "11:30";
    expect(getTimeDiff(timeStart, timeEnd)).toStrictEqual({
      diffInDecimal: 1.5,
      diffFormatted: "01:30"
    });

    timeStart = "14:00";
    timeEnd = "08:00";
    expect(getTimeDiff(timeStart, timeEnd)).toStrictEqual({
      diffInDecimal: -6,
      diffFormatted: "-6:00"
    });

    timeStart = undefined;
    timeEnd = undefined;
    expect(getTimeDiff(timeStart, timeEnd)).toStrictEqual({
      diffInDecimal: 0,
      diffFormatted: "00:00"
    });

    timeStart = "14:00";
    timeEnd = undefined;
    expect(getTimeDiff(timeStart, timeEnd)).toStrictEqual({
      diffInDecimal: 0,
      diffFormatted: "00:00"
    });

    timeStart = undefined;
    timeEnd = "14:00";
    expect(getTimeDiff(timeStart, timeEnd)).toStrictEqual({
      diffInDecimal: 0,
      diffFormatted: "00:00"
    });

    timeStart = "13:00";
    timeEnd = "19:35";
    expect(getTimeDiff(timeStart, timeEnd)).toStrictEqual({
      diffInDecimal: 6.583333333333333,
      diffFormatted: "06:35"
    });
  });

  test("addTimes", () => {
    expect(addTimes("10:00", "01:30")).toBe("11:30");
    expect(addTimes("10:00", undefined)).toBe("10:00");
    expect(addTimes(undefined, "01:30")).toBe("01:30");
    expect(addTimes("10:00", "10:30")).toBe("20:30");
    expect(addTimes("02:30", "01:14")).toBe("03:44");
  });

  test("tConv24", () => {
    expect(tConv24("23:59")).toBe("11:59 PM");
    expect(tConv24("10:30")).toBe("10:30 AM");
    expect(tConv24("00:00")).toBe("12:00 AM");
    expect(tConv24("20:35")).toBe("08:35 PM");
  });

  test("getFirstTodayIndex", () => {
    expect(getFirstTodayIndex({ move_time: "2019-11-05T00:00:00.000Z" })).toBe(
      false
    );
    expect(getFirstTodayIndex({ move_time: "2019-10-23T00:00:00.000Z" })).toBe(
      false
    );
    expect(getFirstTodayIndex({ move_time: new Date().toISOString() })).toBe(
      true
    );
  });

  test("getCommaSeparatedValues", () => {
    expect(getCommaSeparatedValues("Ivan", "Caceres", "123")).toBe(
      "Ivan, Caceres, 123"
    );
    expect(getCommaSeparatedValues("Ivan", "Caceres")).toBe("Ivan, Caceres");
    expect(getCommaSeparatedValues("Ivan")).toBe("Ivan");
  });

  test("getFormmatedDate", () => {
    expect(getFormattedDate("2019-06-24T14:30:00.000Z")).toBe("24 Jun 14:30");
    expect(getFormattedDate("2019-06-30T16:30:00.000Z")).toBe("30 Jun 16:30");
    expect(getFormattedDate("2018-10-12T14:30:00.000Z")).toBe("12 Oct 14:30");
    expect(getFormattedDate("2018-10-12T14:30:00")).toBe("12 Oct 14:30");
    expect(getFormattedDate("2019-11-13T14:30")).toBe("13 Nov 14:30");
  });
});
