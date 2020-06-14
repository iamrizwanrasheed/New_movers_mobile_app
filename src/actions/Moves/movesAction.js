import { AsyncStorage } from "react-native";

import {
  moves,
  movesForScroll,
  pastMoves,
  pastMovesForScroll
} from "../../api";
import { getFirstTodayIndex } from "../../utils/helperFunction";

import {
  FETCHING_DATA,
  FETCHING_DATA_SUCCESS,
  FETCHING_DATA_ERROR,
  FETCHING_DATA_FAILURE,
  FETCHING_DATA_SCROLL_SUCCESS
} from "../../constants/ActionType";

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

export const getDataSuccessScroll = (item, data = null) => ({
  type: FETCHING_DATA_SCROLL_SUCCESS,
  item,
  data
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

export const movesAction = navigate => async dispatch => {
  dispatch(getData("MOVES"));

  try {
    const token = await AsyncStorage.getItem("access_token");
    const company = await AsyncStorage.getItem("company");

    const response = await moves(token, company);

    if (response.status === "ok") {
      const firstTodayIndex = response.move_records.findIndex(
        getFirstTodayIndex
      );

      dispatch(getDataSuccess("MOVES", response.move_records, firstTodayIndex));
    } else {
      dispatch(getDataError("MOVES", response.error));
      AsyncStorage.removeItem("access_token", () => {
        navigate("LoginStack", { screen: "Login" });
      });
    }
  } catch (err) {
    dispatch(getDataFailure("MOVES"));
  }
};

export const pastMovesAction = navigate => async dispatch => {
  dispatch(getData("PAST_MOVES"));

  try {
    const token = await AsyncStorage.getItem("access_token");
    const company = await AsyncStorage.getItem("company");

    const response = await pastMoves(token, company);

    if (response.status === "ok") {
      const firstTodayIndex = response.move_records.findIndex(
        getFirstTodayIndex
      );
      dispatch(
        getDataSuccess("PAST_MOVES", response.move_records, firstTodayIndex)
      );
    } else {
      dispatch(getDataError("PAST_MOVES", response.error));
      AsyncStorage.removeItem("access_token", () => {
        navigate("LoginStack", { screen: "Login" });
      });
    }
  } catch (err) {
    dispatch(getDataFailure("PAST_MOVES"));
  }
};

export const movesActionForScroll = (
  navigate,
  pageNumber
) => async dispatch => {
  try {
    const token = await AsyncStorage.getItem("access_token");
    const company = await AsyncStorage.getItem("company");

    const response = await movesForScroll(token, company, pageNumber);

    if (response.status === "ok") {
      if (response.move_records.length > 0) {
        dispatch(getDataSuccessScroll("MOVES", response.move_records));
      }
    } else {
      dispatch(getDataError("MOVES", response.error));
      AsyncStorage.removeItem("access_token", () => {
        navigate("LoginStack", { screen: "Login" });
      });
    }
  } catch (err) {
    // dispatch(getDataFailure("MOVES"));
  }
};

export const pastMovesActionForScroll = (
  navigate,
  pageNumber
) => async dispatch => {
  try {
    const token = await AsyncStorage.getItem("access_token");
    const company = await AsyncStorage.getItem("company");

    const response = await pastMovesForScroll(token, company, pageNumber);
    console.log("opa", response.move_records.length);

    if (response.status === "ok") {
      if (response.move_records.length > 0) {
        dispatch(getDataSuccessScroll("MOVES", response.move_records));
      }
    } else {
      dispatch(getDataError("PAST_MOVES", response.error));
      AsyncStorage.removeItem("access_token", () => {
        navigate("LoginStack", { screen: "Login" });
      });
    }
  } catch (err) {
    console.log(err);
    // dispatch(getDataFailure("PAST_MOVES"));
  }
};
