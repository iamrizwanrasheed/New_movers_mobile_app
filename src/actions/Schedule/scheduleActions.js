import { getAvailableTime } from "../../api";

import {
  OPENMONTHVIEW,
  SHOW_AVAILABILITY_MOVER_TIME,
  AVAILABILITY_MOVER_TIME,
  DELETE_AVAILABILITY_MOVER_TIME,
  OPEN_TRUCKS,
  SCHEDULE_TRUCK_SELECT
} from "../../constants/schedule";

// actions
export const openTrucks = truckModalStatus => ({
  type: OPEN_TRUCKS,
  truckModalStatus
});

export const changeProfileTruckSchedule = profileInTruck => ({
  type: SCHEDULE_TRUCK_SELECT,
  profileInTruck
});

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

export const deleteAvailabilityMoverTime = indexOccupation => ({
  type: DELETE_AVAILABILITY_MOVER_TIME,
  indexOccupation
});

// thunks

export const scheduleAvailableAction = () => async dispatch => {
  dispatch(openTrucks(!true));
  try {
    const { data } = await getAvailableTime();
    if (data) {
      dispatch(
        setAvailabilityMoverTime({
          allDates: data
        })
      );
    }
  } catch (err) {
    // console.log(err);
  }
};
