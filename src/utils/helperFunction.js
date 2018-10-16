import { Alert } from "react-native";

let result;

/**
 * Helper funtion to get symbol by "hourly" and "percent", the remaining type return itself
 * @param {string} type
 */
export const getSymbol = type => {
  if (type) {
    switch (type.toLowerCase()) {
      case "hourly":
        return "h";
      case "percent":
        return "%";
      default:
        return " " + type;
    }
  }
  return type;
};

/**
 * Get diff in hours by timeEnd and timeStart
 * @param {*} timeStart
 * @param {*} timeEnd
 */
export const getTimeDiff = (timeStart, timeEnd) => {
  let currentDate =
    new Date().getMonth() +
    "/" +
    new Date().getDate() +
    "/" +
    new Date().getYear();
  timeStart = new Date(currentDate + " " + timeStart);
  timeEnd = new Date(currentDate + " " + timeEnd);
  let diff = (timeEnd - timeStart) / 60000;

  let minutes = diff % 60;
  let diffMinutes = (Math.round((minutes * 100) / 60) / 10).toString();
  diffMinutes = diffMinutes.replace(/[.]/g, "");
  let hours = (diff - minutes) / 60;
  return parseFloat(hours + "." + diffMinutes);
};

/**
 * Convert time to AM, PM
 * @param {*} time24
 */
export const tConv24 = time24 => {
  let ts = time24;
  let H = +ts.substr(0, 2);
  let h = H % 12 || 12;
  h = h < 10 ? "0" + h : h; // leading 0 at the left for 1 digit hours
  let ampm = H < 12 ? " AM" : " PM";
  ts = h + ts.substr(2, 3) + ampm;
  return ts;
};

/**
 * Get current time in hh:mm format
 */
export const getCurrentTime = () => {
  var date = new Date();
  var hh = date.getHours();
  var mm = date.getMinutes();

  hh = hh < 10 ? "0" + hh : hh;
  mm = mm < 10 ? "0" + mm : mm;

  curr_time = hh + ":" + mm;
  return curr_time;
};

/**
 * Helper function returns true if move_date received is equal to TODAY date.
 * @param {string} move_date
 */
export const getFirstTodayIndex = ({ move_date }) => {
  let today = `${new Date().getDate()}/${new Date().getMonth()}/${new Date().getYear()} `;
  let moveDate = `${new Date(move_date).getDate()}/${new Date(
    move_date
  ).getMonth()}/${new Date(move_date).getYear()}`;
  return today == moveDate;
};

/**
 * Helper function to formatt comma separated value based on three parameters
 * If the first one is null, then the result should be "str2, str3" and not ", str2, str3"
 * @param {string} str1
 * @param {string} str2
 * @param {string} str3
 */
export const getCommaSeparatedValues = (str1, str2, str3) => {
  results = [];
  str1 ? results.push(str1) : null;
  str2 ? results.push(str2) : null;
  str3 ? results.push(str3) : null;
  return results.join(", ");
};

/**
 * Helper function return formatted date 30 JUN 10:13
 * @param {date} date
 */
export const getFormattedDate = date => {
  return `${getDay(date)} ${getMonth(date)} ${getHour(date)}:${getMinute(
    date
  )}`;
};

/**
 * Helper function to convert number of month to string
 * @param {number} monthNumber
 */
const getTextMonth = monthNumber => {
  switch (monthNumber) {
    case "01":
      return "Jan";
    case "02":
      return "Feb";
    case "03":
      return "Mar";
    case "04":
      return "Apr";
    case "05":
      return "May";
    case "06":
      return "Jun";
    case "07":
      return "Jul";
    case "08":
      return "Aug";
    case "09":
      return "Sep";
    case "10":
      return "Oct";
    case "11":
      return "Nov";
    case "12":
      return "Dec";
    default:
      return;
  }
};

/**
 * Show alert with custom title, content and confirmation
 * //TODO describe funtion
 * @param {*} onPressOk
 * @param {*} onPressCancel
 * @param {*} alertTitle
 * @param {*} alertContent
 */
export const showAlert = (
  onPressOk,
  onPressCancel,
  alertTitle,
  alertContent
) => {
  Alert.alert(
    alertTitle,
    alertContent,
    [
      { text: "Cancel", onPress: onPressCancel, style: "destructive" },
      { text: "Accept", onPress: onPressOk }
    ],
    { cancelable: true }
  );
  return result;
};

/**
 * Show single alert
 * //TODO describe funtion
 * @param {*} onPress
 * @param {*} alertTitle
 * @param {*} alertContent
 */
export const singleAlert = (onPress, alertTitle, alertContent) => {
  Alert.alert(
    alertTitle,
    alertContent,
    [{ text: "ENTER PAYMENT", onPress: onPress }],
    { cancelable: false }
  );
  return result;
};

/**
 * Helper function to get Day from ISOString date format
 * @param {date} date
 */
const getDay = date => {
  return date.split("T")[0].split("-")[2];
};

/**
 * Helper function to get Month number from ISOString date format
 * @param {date} date
 */
const getMonth = date => {
  return getTextMonth(date.split("T")[0].split("-")[1]);
};

/**
 * Helper function to get Hour from ISOString date format
 * @param {date} date
 */
const getHour = date => {
  return date.split("T")[1].split(":")[0];
};

/**
 * Helper function to get minute from ISOString date format
 * @param {date} date
 */
const getMinute = date => {
  return date.split("T")[1].split(":")[1];
};
