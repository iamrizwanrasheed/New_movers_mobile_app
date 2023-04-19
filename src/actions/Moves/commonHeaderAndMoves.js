import { STAFF_AND_MEMBERS, TRUCK_BOOKED } from "../../constants/moves";

import {
  FETCHING_DATA,
  FETCHING_DATA_SCROLL_SUCCESS,
  FETCHING_DATA_SUCCESS,
  FETCHING_DATA_ERROR,
  FETCHING_DATA_FAILURE
} from "../../constants/ActionType";

export const getData = item => ({
  type: FETCHING_DATA,
  item
});

export const getDataSuccessScroll = (item, data = null) => ({
  type: FETCHING_DATA_SCROLL_SUCCESS,
  item,
  data
});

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

export const notCallAction = (item, type) => ({
  type,
  item
});

export const fetchChatroomMessages = (data, type) => ({
  type,
  data
});

export const sendChatroomMessages = (data, type) => ({
  type,
  data
})

export const receivedChatroomMessages = (data, type) => ({
  type,
  data
})

export const fetchNotifications = (data, type) => ({
  type,
  data
});

export const removeNotification = (data, type) => ({
  type,
  data
});

export const estimatorIdsActions = (data, type) => ({
  type,
  data
});
