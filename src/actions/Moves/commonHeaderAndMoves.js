import { STAFF_AND_MEMBERS, TRUCK_BOOKED } from "../../constants/headersInput";

import {
  FETCHING_DATA_SUCCESS,
  FETCHING_DATA_ERROR,
  FETCHING_DATA_FAILURE
} from "../../constants/ActionType";

export const staffAndMembersActions = staffAndMembers => ({
  type: STAFF_AND_MEMBERS,
  item: "HEADER",
  staffAndMembers
});

export const truckBookedActions = truckBooked => ({
  type: TRUCK_BOOKED,
  item: "HEADER",
  truckBooked
});

export const getDataSuccess = (item, data = null, firstTodayIndex) => ({
  type: FETCHING_DATA_SUCCESS,
  item,
  data,
  firstTodayIndex
});

export const getDataError = (item, error) => ({
  type: FETCHING_DATA_ERROR,
  item,
  error
});

export const getDataFailure = item => ({
  type: FETCHING_DATA_FAILURE,
  item
});
