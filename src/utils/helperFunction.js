/* eslint-disable operator-assignment */
/* eslint-disable camelcase */
/* eslint-disable one-var */
import { Alert, Linking } from "react-native";
import addHours from "date-fns/addHours";
import addMinutes from "date-fns/addMinutes";
// import getMinutes from "date-fns/getMinutes";

let result;

/**
 * This function receives a date and returns an hour, in 00:00 AM format.
 * @param {date} date
 */
export function formatAMPM(date) {
  let hours = date.getHours();
  let minutes = date.getMinutes();
  const ampm = hours >= 12 ? "PM" : "AM";
  hours = hours % 12;
  hours = hours || 12; // the hour '0' should be '12'
  hours = hours <= 9 ? `0${hours}` : hours;
  minutes = minutes <= 9 ? `0${minutes}` : minutes;
  const strTime = `${hours}:${minutes}${ampm}`;
  return strTime;
}
export function getHourAMPM(hours) {
  let PM = hours[5] + hours[6];
  hours = hours[0] + hours[1];
  if (PM == "PM" && hours == "12") return hours;
  hours = hours % 12;
  hours = hours.toString().length == 1 ? "0" + hours : hours;
  return hours;
}
export function getDateTimeAMPM(date) {
  var newDate = new Date(date);
  var time = formatAMPM(newDate);
  var dateAndYear = newDate
    .toDateString()
    .split(" ")
    .slice(1)
    .join(" ");
  const strDate = `${time} ${dateAndYear}`;
  return strDate;
}

/**
 * receives a date and passes the start and stop time, and the occupation date
 * @param {date} data
 */
export const convertHourAndDateForEvents = data => {
  const { start_time, end_time } = data;
  const startTimeLocal = new Date(start_time);
  const endTimeLocal = new Date(end_time);

  const d = new Date();
  const gmtHours = d.getTimezoneOffset() / 60;

  // const hourStartTime = startTimeLocal.getUTCHours();
  // const hourEndTime = endTimeLocal.getUTCHours();

  const hourStartTime = startTimeLocal.getHours() + gmtHours;
  const hourEndTime = endTimeLocal.getHours() + gmtHours;

  const occupation_date = startTimeLocal;

  return [occupation_date, hourStartTime, hourEndTime];
};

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
        return ` ${type}`;
    }
  }
  return "";
};

export const zeroPad = (num, places) => {
  const zero = places - num.toString().length + 1;
  return Array(+(zero > 0 && zero)).join("0") + num;
};

/**
 * Get diff in hours by timeEnd and timeStart
 * @param {*} timeStart
 * @param {*} timeEnd
 */
export const getTimeDiff = (timeStart, timeEnd) => {
  let timeStartLocal, timeEndLocal;

  if (timeStart && timeEnd) {
    if (timeStart === 0) {
      timeStartLocal = "00:00";
    }
    if (timeEnd === 0) {
      timeEndLocal = "00:00";
    }
    // Add get month + 1 , getMonth range (0 - 11)

    const d = new Date();
    const dd = d.getDate();
    const mm = d.getMonth() + 1;
    const yyyy = d.getYear();
    const currentDate = `${mm}/${dd}/${yyyy}`;

    timeStartLocal = new Date(`${currentDate} ${timeStart}`);
    timeEndLocal = new Date(`${currentDate} ${timeEnd}`);

    const diff = (timeEndLocal - timeStartLocal) / 60000;
    const minutes = diff % 60;

    let diffMinutes = ((minutes * 100) / 60 / 10).toString();
    diffMinutes = diffMinutes.replace(/[.]/g, "");

    const hours = (diff - minutes) / 60;

    return {
      diffInDecimal: parseFloat(`${hours}.${diffMinutes}`),
      diffFormatted: `${zeroPad(hours, 2)}:${zeroPad(minutes, 2)}`
    };
  }
  return { diffInDecimal: 0, diffFormatted: "00:00" }; // 0
};

// Convert a time in hh:mm format to minutes
// const timeToMins = time => {
//   if (time) {
//     const b = time.split(":");
//     return b[0] * 60 + +b[1];
//   }
//   return 0;
// };

// Convert minutes to a time in format hh:mm
// Returned value is in range 00  to 24 hrs
// const timeFromMins = mins => {
//   function z(n) {
//     return (n < 10 ? "0" : "") + n;
//   }

//   const h = (mins / 60 || 0) % 24;
//   const m = mins % 60;
//   return `${z(h)}:${z(m)}`;
// };

// Add two times in hh:mm format
export function addTimes(t0, t1) {
  if (t0 && !t1) {
    return t0;
  }

  if (!t0 && t1) {
    return t1;
  }

  function z(n) {
    return (n < 10 ? "0" : "") + n;
  }

  const [hour, minutes] = t0.split(":");
  const [sumHour, sumMinute] = t1.split(":");

  // this date is only used to add the hours
  let date = new Date(2014, 6, 10, hour, minutes);

  date = addHours(date, sumHour);
  date = addMinutes(date, sumMinute);

  const newHour = date.getHours();
  const newMinutes = date.getMinutes();

  return `${z(newHour)}:${z(newMinutes)}`;

  // old
  // return timeFromMins(timeToMins(t0) + timeToMins(t1));
}

// Return decimal hours to hh:mm format
export const getFormattedHours = decimalHours => {
  // this edition
  // console.log(decimalHours);
  const n = new Date(0, 0);
  n.setMinutes(+decimalHours * 60);
  // console.log(n.toTimeString());
  return n.toTimeString().slice(0, 5);
};

/**
 * Function to convert hh:mm to decimal
 */
export const timeToDecimal = t => {
  const arr = t.split(":");
  const dec = parseInt((arr[1] / 6) * 10, 10);

  const hourDec = parseInt(arr[0], 10);
  const minDec = (dec < 10 ? "0" : "") + dec;

  return parseFloat(`${hourDec}.${minDec}`);
};

/**
 * Convert time to AM, PM
 * @param {*} time24
 */
export const tConv24 = time24 => {
  let ts = time24;
  const H = +ts.substr(0, 2);
  let h = H % 12 || 12;
  h = h < 10 ? `0${h}` : h; // leading 0 at the left for 1 digit hours
  const ampm = H < 12 ? " AM" : " PM";
  ts = h + ts.substr(2, 3) + ampm;
  return ts;
};

/**
 * Helper function returns true if move_date received is equal to TODAY date.
 * @param {string} move_date
 */
export const getFirstTodayIndex = ({ move_time }) => {
  const moveDate = new Date(move_time);
  const today = new Date();
  return (
    moveDate.getDate() === today.getDate() &&
    moveDate.getMonth() === today.getMonth() &&
    moveDate.getFullYear() === today.getFullYear()
  );
};

export function round(value, decimals) {
  return Number(`${Math.round(`${value}e${decimals}`)}e-${decimals}`).toFixed(
    2
  );
}

/**
 * Helper function to formatt comma separated value based on three parameters
 * If the first one is null, then the result should be "str2, str3" and not ", str2, str3"
 * @param {string} str1
 * @param {string} str2
 * @param {string} str3
 */
export const getCommaSeparatedValues = (
  str1,
  str2,
  str3,
  str4,
  str5,
  str6,
  str7,
  str8,
  str9
) => {
  const results = [];

  if (str1) {
    results.push(str1);
  }

  if (str2) {
    results.push(str2);
  }

  if (str3) {
    results.push(str3);
  }

  if (str4) {
    results.push(str4);
  }

  if (str5) {
    results.push(str5);
  }

  if (str6) {
    results.push(str6);
  }

  if (str7) {
    results.push(str7);
  }

  if (str8) {
    results.push(str8);
  }

  if (str9) {
    results.push(str9);
  }

  return results.join(", ");
};

/**
 * Helper function return formatted date 30 JUN 10:13
 * @param {date} date
 */
export const getFormattedDate = date =>
  `${getDay(date)} ${getMonth(date)} ${getHour(date)}:${getMinute(date)}`;

export const getFormattedDateMoves = date => {
  if (!date) {
    return "";
  }

  return ` ${getDay(date)} ${getMonth(date)} ${getHour(date)}:${getMinute(
    date
  )}${getHour(date) >= 12 ? "pm" : "am"}`;
};
export const getDateForLeadMove = (date) => {
  if (!date) {
    return "";
  }

  return `  ${getDay(date)} ${getMonth(date)}`;
};

export const getTimeForLeadMoves = (date) => {
  if (!date) {
    return "";
  }

  return ` ${getHour(date)}:${getMinute(
    date
  )}${getHour(date) >= 12 ? "pm" : "am"}`;
};

export const getDateFormat = (date) => {
  const format = new Date(date);
  return `${format?.getDate()}-${format?.getMonth()+1}-${format?.getFullYear()}`;
}

export const getTimeFormat = (time) => {

  if(typeof time !== "string"){
    const format = new Date(time);
    let hours = format.getHours();
    let minutes = format.getMinutes();

    if (hours >= 12){
      hours -= 12;
      return `${hours}:${minutesFormat(minutes)} pm`;

    }else if(hours == 0){
      hours = 12;
      return `${hours}:${minutesFormat(minutes)} am`;
    } else{
      return `${hours}:${minutesFormat(minutes)} am`;  
    }
  } else {

    const format = time.split(":");
    let [hours, minutes] = format;
    
    if (hours >= 12){
      hours -= 12;
      return `${hours}:${minutes} pm`;
    }else if (hours == "00" || hours == "0"){
      hours = 12;
      return `${hours}:${minutes} am`;  
    }else {
      return `${hours}:${minutes} am`;
    }
  }
  
}

const minutesFormat = (min) => {
  if (min < 10){
    return "0"+min;
  } 
  return min;
}

export const getFormattedDateWhenTime = date =>
  ` ${getDay(date)}-${getMonthInNumber(date)}-${getYear(date)}`;

/**
 * Helper function to convert number of month to string
 * @param {number} monthNumber
 */
function getTextMonth(monthNumber) {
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
      return "Dec";
  }
}

/**
 * Show alert with custom title, content and confirmation
 * //TODO describe funtion
 * @param {function} onPressOk
 * @param {function} onPressNo (optional)
 * @param {function} onPressCancel
 * @param {string} alertTitle
 * @param {string} alertContent
 */
export const showAlert = (onPressOk, onPressNo, alertTitle, alertContent) => {
  if (onPressNo) {
    Alert.alert(
      alertTitle,
      alertContent,
      [
        { text: "Cancel", style: "destructive" },
        { text: "Yes", onPress: onPressOk },
        { text: "No", onPress: onPressNo, style: "destructive" }
      ],
      { cancelable: true }
    );
  } else {
    Alert.alert(
      alertTitle,
      alertContent,
      [
        { text: "Cancel", style: "destructive" },
        { text: "Accept", onPress: onPressOk }
      ],
      { cancelable: true }
    );
  }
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
  Alert.alert(alertTitle, alertContent, [{ text: "ENTER PAYMENT", onPress }], {
    cancelable: false
  });
  return result;
};

/**
 * Helper function to get Day from ISOString date format
 * @param {date} date
 */
const getDay = date => {
  if (date === null) {
    return "";
  }
  
  return date?.split("T")?.[0]?.split("-")?.[2];
};

/**
 * Helper function to get Month number from ISOString date format
 * @param {date} date
 */
const getMonth = date => {
  if (date === null) {
    return "";
  }

  return getTextMonth(date.split("T")[0].split("-")[1]);
};

/**
 * Helper function to get Year from ISOString date format
 * @param {date} date
 */
const getYear = date => {
  if (date === null) {
    return "";
  }

  return date.split("T")[0].split("-")[0];
};

/**
 * Helper function to get Month number
 * @param {date} date
 */
const getMonthInNumber = date => {
  if (date === null) {
    return "";
  }

  return date.split("T")[0].split("-")[1];
};

/**
 * Helper function to get Hour from ISOString date format
 * @param {date} date
 */
const getHour = date => {
  if (date === null) {
    return "";
  }

  return date.split("T")[1].split(":")[0];
};

/**
 * Helper function to get minute from ISOString date format
 * @param {date} date
 */
const getMinute = date => {
  if (date === null) {
    return "";
  }

  return date.split("T")[1].split(":")[1];
};

export const getFormattedClientName = name => {
  const nameparts = name ? name.split(" ") : "";

  let initials = "";

  if (nameparts[0]) {
    [initials] = nameparts;
  }

  if (typeof nameparts[1] === "string") {
    initials = `${initials} ${nameparts[1].substring(0, 1).toUpperCase()}`;
  }

  // let initials = nameparts[0]+' '+;
  // console.log(initials);
  return initials;
};

export async function goToCreateAccount(url) {
  try {
    await Linking.openURL(url);
  } catch (error) {
    // Alert.alert(`network error`, error)
  }
}
