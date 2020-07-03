import { AsyncStorage } from "react-native";
import { getFirstTodayIndex } from "../../utils/helperFunction";
import { leadsMoves, bookedMoves, completeMoves } from "../../api";
import {
  FETCHING_DATA,
  FETCHING_DATA_SUCCESS,
  FETCHING_DATA_ERROR,
  FETCHING_DATA_FAILURE
} from "../../constants/ActionType";

import {
  BOOKED_MOVES,
  COMPLETE_MOVES,
  LEADS_MOVES
} from "../../constants/moves";

export const getData = item => ({
  type: FETCHING_DATA,
  item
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

export const leadsMovesAction = navigate => async dispatch => {
  dispatch(getData(LEADS_MOVES));

  try {
    const token = await AsyncStorage.getItem("access_token");
    const company = await AsyncStorage.getItem("company");

    const response = await leadsMoves({ token, company });

    if (response.status === "ok") {
      const firstTodayIndex = response.move_records.findIndex(
        getFirstTodayIndex
      );
      dispatch(
        getDataSuccess(LEADS_MOVES, response.move_records, firstTodayIndex)
      );
    } else {
      dispatch(getDataError(LEADS_MOVES, response.error));
      AsyncStorage.removeItem("access_token", () => {
        navigate("LoginStack", {
          screen: "Login"
        });
      });
    }
  } catch (err) {
    dispatch(getDataFailure(LEADS_MOVES));
  }
};

export const bookedMovesAction = navigate => async dispatch => {
  dispatch(getData(BOOKED_MOVES));

  try {
    const token = await AsyncStorage.getItem("access_token");
    const company = await AsyncStorage.getItem("company");

    const response = await bookedMoves(token, company);

    if (response.status === "ok") {
      const firstTodayIndex = response.move_records.findIndex(
        getFirstTodayIndex
      );
      dispatch(
        getDataSuccess(BOOKED_MOVES, response.move_records, firstTodayIndex)
      );
    } else {
      dispatch(getDataError(BOOKED_MOVES, response.error));
      AsyncStorage.removeItem("access_token", () => {
        navigate("LoginStack", {
          screen: "Login"
        });
      });
    }
  } catch (err) {
    dispatch(getDataFailure(BOOKED_MOVES));
  }
};

export const completeMovesAction = navigate => async dispatch => {
  dispatch(getData(COMPLETE_MOVES));

  try {
    const token = await AsyncStorage.getItem("access_token");
    const company = await AsyncStorage.getItem("company");

    const response = await completeMoves(token, company);

    if (response.status === "ok") {
      const firstTodayIndex = response.move_records.findIndex(
        getFirstTodayIndex
      );
      dispatch(
        getDataSuccess(COMPLETE_MOVES, response.move_records, firstTodayIndex)
      );
    } else {
      dispatch(getDataError(COMPLETE_MOVES, response.error));
      AsyncStorage.removeItem("access_token", () => {
        navigate("LoginStack", {
          screen: "Login"
        });
      });
    }
  } catch (err) {
    dispatch(getDataFailure(COMPLETE_MOVES));
  }
};
