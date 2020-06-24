import {
  CLEAN_LEADS,
  FILTERS_LEADS,
  IS_LEAD,
  LEAD_HEADER,
  CLEAN_BOOKED,
  FILTERS_BOOKED,
  IS_BOOKED,
  BOOKED_HEADER,
  CLEAN_COMPLETE,
  FILTERS_COMPLETE,
  IS_COMPLETE,
  COMPLETE_HEADER
} from "../../constants/headersInput";

const item = "HEADER";

const changeLead = text => ({
  type: LEAD_HEADER,
  item,
  header: text
});

const changeOpenLead = isOpen => ({
  type: IS_LEAD,
  item,
  isOpen
});

const cleanLead = () => ({
  type: CLEAN_LEADS,
  item
});

const filterLead = dataFilter => ({
  type: FILTERS_LEADS,
  item,
  dataFilter
});

const changeBooked = text => ({
  type: BOOKED_HEADER,
  item,
  header: text
});

const changeOpenBooked = isOpen => ({
  type: IS_BOOKED,
  item,
  isOpen
});

const cleanBooked = () => ({
  type: CLEAN_BOOKED,
  item
});

const filterBooked = dataFilter => ({
  type: FILTERS_BOOKED,
  item,
  dataFilter
});

const changeComplete = text => ({
  type: COMPLETE_HEADER,
  item,
  header: text
});

const changeOpenComplete = isOpen => ({
  type: IS_COMPLETE,
  item,
  isOpen
});

const cleanComplete = () => ({
  type: CLEAN_COMPLETE,
  item
});

const filterComplete = dataFilter => ({
  type: FILTERS_COMPLETE,
  item,
  dataFilter
});

const searchLead = (lead, estimator, quote, salesflag) => async dispatch => {
  console.log(lead, estimator, quote, salesflag);
};

const searchBooked = (
  booked,
  booker,
  crewmember,
  unconfirmeby,
  truck,
  cancelledmoves,
  operationssflag
) => async dispatch => {
  console.log(
    booked,
    booker,
    crewmember,
    unconfirmeby,
    truck,
    cancelledmoves,
    operationssflag
  );
};

const searchComplete = (
  complete,
  flag,
  review,
  unpaid,
  accoutingflag,
  supportflag
) => async dispatch => {
  console.log(complete, flag, review, unpaid, accoutingflag, supportflag);
};

export {
  changeLead,
  changeOpenLead,
  cleanLead,
  filterLead,
  searchLead,
  changeBooked,
  changeOpenBooked,
  cleanBooked,
  filterBooked,
  searchBooked,
  changeComplete,
  changeOpenComplete,
  cleanComplete,
  filterComplete,
  searchComplete
};
