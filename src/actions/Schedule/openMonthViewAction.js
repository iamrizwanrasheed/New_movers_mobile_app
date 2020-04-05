import {
  OPENMONTHVIEW,
  SHOW_AVAILABILITY_MOVER_TIME
} from "../../constants/OpenMonthView";

export const OpenMonthView = openMonthView => ({
  type: OPENMONTHVIEW,
  openMonthView
});

export const showAvailabilityMoverTime = showMoverTimeAvailable => ({
  type: SHOW_AVAILABILITY_MOVER_TIME,
  showMoverTimeAvailable
});
