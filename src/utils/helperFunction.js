import { Alert } from "react-native";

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

export const getFirstTodayIndex = element => {
  let today = `${new Date().getDate()}/${new Date().getMonth()}/${new Date().getYear()} `;
  let moveDate = `${new Date(element.move_date).getDate()}/${new Date(
    element.move_date
  ).getMonth()}/${new Date(element.move_date).getYear()} `;
  return today == moveDate;
};

export const getCommaSeparatedValues = (str1, str2, str3) => {
  results = [];
  str1 ? results.push(str1) : null;
  str2 ? results.push(str2) : null;
  str3 ? results.push(str3) : null;
  return results.join(", ");
};

export const getFormattedDate = date => {
  return `${getDay(date)} ${getMonth(date)} ${getHour(date)}:${getMinute(
    date
  )}`;
};

// function to convert number of month to string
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
// get Firstname from moves data
export const getFirstname = date => {
  return data.split(" ")[0];
};
// get Lastname from moves data
export const getLastname = data => {
  var str = data.split(" ")[1];
  if (str) {
    return String(str).charAt(0);
  } else {
    return "";
  }
};
// get Day from moves data
const getDay = date => {
  return date.split("T")[0].split("-")[2];
};

const getMonth = date => {
  return getTextMonth(date.split("T")[0].split("-")[1]);
};

// get Time from moves data
const getHour = date => {
  return date.split("T")[1].split(":")[0];
};
// get Minute from moves data
const getMinute = date => {
  return date.split("T")[1].split(":")[1];
};
