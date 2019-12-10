import moment from "moment";

export const getFormattedDate = (date, format) => moment(date).format(format);

export const setLocale = locale => {
  moment.locale(locale);
};

export const addLocale = (locale, obj) => {
  moment.locale(locale, obj);
};

export const getCurrentMonth = date => moment(date).format("MMMM Y");
