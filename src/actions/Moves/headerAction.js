import {
  LEAD_HEADER,
  IS_LEAD,
  BOOKED_HEADER,
  IS_BOOKED,
  COMPLETE_HEADER,
  IS_COMPLETE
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

export {
  changeLead,
  changeOpenLead,
  changeBooked,
  changeOpenBooked,
  changeComplete,
  changeOpenComplete
};
