import { getAvailableTime, getSchedule } from "../../api";

import {
  AVAILABILITY_MOVER_TIME,
  CHANGE_PROFILES_MOVES,
  CHANGE_PROFILES_STAFF,
  CHANGE_PROFILES_TRUCK,
  DELETE_AVAILABILITY_MOVER_TIME,
  LOADING_AVAILABLE,
  OPEN_MONTH_VIEW,
  OPEN_TRUCKS,
  SCHEDULE_TRUCK_SELECT,
  SHOW_AVAILABILITY_MOVER_TIME
} from "../../constants/schedule";

// actions
export const changeProfileMoves = profilesMoves => ({
  type: CHANGE_PROFILES_MOVES,
  profilesMoves
});

export const changeProfileStaff = profilesStaff => ({
  type: CHANGE_PROFILES_STAFF,
  profilesStaff
});

export const changeProfileTrucks = profilesTruck => ({
  type: CHANGE_PROFILES_TRUCK,
  profilesTruck
});

export const openTrucks = truckModalStatus => ({
  type: OPEN_TRUCKS,
  truckModalStatus
});

export const changeProfileTruckSchedule = profileInTruck => ({
  type: SCHEDULE_TRUCK_SELECT,
  profileInTruck
});

export const openMonthViewAction = openMonthView => ({
  type: OPEN_MONTH_VIEW,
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

// thunks

export const scheduleAvailableAction = () => async dispatch => {
  dispatch(openTrucks(true));
  try {
    dispatch(loadingAvailable(true));
    const { data } = await getAvailableTime();
    if (data) {
      dispatch(
        setAvailabilityMoverTime({
          allDates: data
        })
      );
    }
    dispatch(loadingAvailable(false));
  } catch (err) {
    dispatch(loadingAvailable(false));

    // console.log(err);
  }
};

export const scheduleProfilesGet = () => async dispatch => {
  try {
    const { status, data } = await getSchedule();

    if (status === "ok") {
      dispatch(changeProfileMoves(data));
      dispatch(changeProfileStaff(data));
      dispatch(changeProfileTrucks(data));
    }
  } catch (err) {
    // console.log(err);
  }
};
