import { getAvailableTime } from "../../api";

import {
  OPENMONTHVIEW,
  SHOW_AVAILABILITY_MOVER_TIME,
  AVAILABILITY_MOVER_TIME,
  DELETE_AVAILABILITY_MOVER_TIME,
  LOADING_AVAILABLE
} from "../../constants/schedule";

export const OpenMonthView = openMonthView => ({
  type: OPENMONTHVIEW,
  openMonthView
});

export const showAvailabilityMoverTime = showMoverTimeAvailable => ({
  type: SHOW_AVAILABILITY_MOVER_TIME,
  showMoverTimeAvailable
});

export const setAvailabilityMoverTime = payload => ({
  type: AVAILABILITY_MOVER_TIME,
  payload
});

export const loadingAvailable = loading => ({
  type: LOADING_AVAILABLE,
  loading
});

export const deleteAvailabilityMoverTime = indexOccupation => ({
  type: DELETE_AVAILABILITY_MOVER_TIME,
  indexOccupation
});

export const scheduleAvailableAction = () => async dispatch => {
  try {
    dispatch(loadingAvailable(true));
    const { data } = await getAvailableTime();
    if (data) {
      dispatch(
        setAvailabilityMoverTime({
          allDates: data
        })
      );
      dispatch(loadingAvailable(false));
    }
  } catch (err) {
    dispatch(loadingAvailable(false));

    // console.log(err);
  }
};
