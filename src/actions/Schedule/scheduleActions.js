import compareDesc from "date-fns/compareDesc";

import { getAvailableTime } from "../../api";

import {
  OPENMONTHVIEW,
  SHOW_AVAILABILITY_MOVER_TIME,
  AVAILABILITY_MOVER_TIME,
  DELETE_AVAILABILITY_MOVER_TIME
} from "../../constants/schedule";

export const OpenMonthView = openMonthView => ({
  type: OPENMONTHVIEW,
  openMonthView
});

export const showAvailabilityMoverTime = showMoverTimeAvailable => ({
  type: SHOW_AVAILABILITY_MOVER_TIME,
  showMoverTimeAvailable
});

export const changeAvailabilityMoverTime = arrayOccupation => ({
  type: AVAILABILITY_MOVER_TIME,
  arrayOccupation
});

export const deleteAvailabilityMoverTime = indexOccupation => ({
  type: DELETE_AVAILABILITY_MOVER_TIME,
  indexOccupation
});

export const scheduleAvailableAction = () => async dispatch => {
  try {
    const { data } = await getAvailableTime();
    if (data) {
      const newDates = data.filter(
        date =>
          compareDesc(new Date(date.start_time), new Date()) !== 1 &&
          !date.available_type
      );
      dispatch(changeAvailabilityMoverTime(newDates));
    }
  } catch (err) {
    // console.log(err);
  }
};
