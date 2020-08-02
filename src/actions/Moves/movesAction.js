import { AsyncStorage } from "react-native";

import { getFirstTodayIndex } from "../../utils/helperFunction";

import {
  leadsMoves,
  leadsMovesForScroll,
  bookedMoves,
  bookedMovesForScroll,
  completeMoves,
  completeMovesForScroll
} from "../../api";

import {
  BOOKED_MOVES,
  COMPLETE_MOVES,
  LEADS_MOVES
} from "../../constants/moves";

import {
  getData,
  getDataSuccessScroll,
  getDataSuccess,
  getDataError,
  getDataFailure,
  staffAndMembersActions,
  truckBookedActions,
  notCallAction
} from "./commonHeaderAndMoves";
import { estimatorIdsActions } from "./headerAction";

// import {
//   FETCHING_DATA,
//   FETCHING_DATA_SUCCESS,
//   FETCHING_DATA_ERROR,
//   FETCHING_DATA_FAILURE,
//   FETCHING_DATA_SCROLL_SUCCESS
// } from "../../constants/ActionType";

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
      dispatch(estimatorIdsActions(response.estimators));
      dispatch(staffAndMembersActions(response.staff_and_movers));

      if (response.move_records.length < 20) {
        dispatch(notCallAction(LEADS_MOVES, "NOT_CALL"));
      }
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

export const leadsMovesActionForScroll = (
  navigate,
  pageNumber
) => async dispatch => {
  try {
    const token = await AsyncStorage.getItem("access_token");
    const company = await AsyncStorage.getItem("company");

    const response = await leadsMovesForScroll(token, company, pageNumber);

    if (response.status === "ok") {
      if (response.move_records.length > 0) {
        dispatch(getDataSuccessScroll(LEADS_MOVES, response.move_records));
      }

      if (response.move_records.length < 20) {
        dispatch(notCallAction(LEADS_MOVES, "NOT_CALL"));
      }
    } else {
      dispatch(getDataError(LEADS_MOVES, response.error));
      AsyncStorage.removeItem("access_token", () => {
        navigate("LoginStack", { screen: "Login" });
      });
    }
  } catch (err) {
    // dispatch(getDataFailure("MOVES"));
  }
};

export const bookedMovesAction = navigate => async dispatch => {
  dispatch(getData(BOOKED_MOVES));

  try {
    const token = await AsyncStorage.getItem("access_token");
    const company = await AsyncStorage.getItem("company");

    const response = await bookedMoves({ token, company });

    if (response.status === "ok") {
      const firstTodayIndex = response.move_records.findIndex(
        getFirstTodayIndex
      );

      dispatch(
        getDataSuccess(BOOKED_MOVES, response.move_records, firstTodayIndex)
      );
      dispatch(
        truckBookedActions(
          response.move_records.map(mover => ({
            label: mover.truck_name,
            value: mover.truck_id
          }))
        )
      );
      dispatch(estimatorIdsActions(response.estimators));
      dispatch(staffAndMembersActions(response.staff_and_movers));

      if (response.move_records.length < 20) {
        dispatch(notCallAction(BOOKED_MOVES, "NOT_CALL"));
      }

      // dispatch(getDataSuccess("MOVES", response.move_records, firstTodayIndex));
    } else {
      dispatch(getDataError(BOOKED_MOVES, response.error));
      AsyncStorage.removeItem("access_token", () => {
        navigate("LoginStack", { screen: "Login" });
      });
    }
  } catch (err) {
    dispatch(getDataFailure(BOOKED_MOVES));
  }
};

export const bookedMovesActionForScroll = (
  navigate,
  pageNumber
) => async dispatch => {
  try {
    const token = await AsyncStorage.getItem("access_token");
    const company = await AsyncStorage.getItem("company");

    const response = await bookedMovesForScroll(token, company, pageNumber);

    if (response.status === "ok") {
      if (response.move_records.length > 0) {
        dispatch(getDataSuccessScroll(BOOKED_MOVES, response.move_records));
      }

      if (response.move_records.length < 20) {
        dispatch(notCallAction(BOOKED_MOVES, "NOT_CALL"));
      }
    } else {
      dispatch(getDataError(BOOKED_MOVES, response.error));
      AsyncStorage.removeItem("access_token", () => {
        navigate("LoginStack", { screen: "Login" });
      });
    }
  } catch (err) {
    // dispatch(getDataFailure("MOVES"));
  }
};

export const completeMovesAction = navigate => async dispatch => {
  dispatch(getData(COMPLETE_MOVES));

  try {
    const token = await AsyncStorage.getItem("access_token");
    const company = await AsyncStorage.getItem("company");

    const response = await completeMoves({ token, company });

    if (response.status === "ok") {
      const firstTodayIndex = response.move_records.findIndex(
        getFirstTodayIndex
      );
      dispatch(
        getDataSuccess(COMPLETE_MOVES, response.move_records, firstTodayIndex)
      );
      dispatch(estimatorIdsActions(response.estimators));
      dispatch(staffAndMembersActions(response.staff_and_movers));

      if (response.move_records.length < 20) {
        dispatch(notCallAction(COMPLETE_MOVES, "NOT_CALL"));
      }
    } else {
      dispatch(getDataError(COMPLETE_MOVES, response.error));
      AsyncStorage.removeItem("access_token", () => {
        navigate("LoginStack", { screen: "Login" });
      });
    }
  } catch (err) {
    dispatch(getDataFailure(COMPLETE_MOVES));
  }
};

export const completeMovesActionForScroll = (
  navigate,
  pageNumber
) => async dispatch => {
  try {
    const token = await AsyncStorage.getItem("access_token");
    const company = await AsyncStorage.getItem("company");

    const response = await completeMovesForScroll(token, company, pageNumber);

    if (response.status === "ok") {
      if (response.move_records.length > 0) {
        dispatch(getDataSuccessScroll(COMPLETE_MOVES, response.move_records));
      }

      if (response.move_records.length < 20) {
        dispatch(notCallAction(COMPLETE_MOVES, "NOT_CALL"));
      }
    } else {
      dispatch(getDataError(COMPLETE_MOVES, response.error));
      AsyncStorage.removeItem("access_token", () => {
        navigate("LoginStack", { screen: "Login" });
      });
    }
  } catch (err) {
    // dispatch(getDataFailure("MOVES"));
  }
};

// export const headerMovesAction = navigate => async dispatch => {
//   dispatch(getData(COMPLETE_MOVES));

//   try {
//     const token = await AsyncStorage.getItem("access_token");
//     const company = await AsyncStorage.getItem("company");

// const response = await completeMoves({ token, company });

// if (response.status === "ok") {
// console.log(token, company);
// const firstTodayIndex = response.move_records.findIndex(
//   getFirstTodayIndex
// );
// dispatch(
//   getDataSuccess(COMPLETE_MOVES, response.move_records, firstTodayIndex)
// );
// dispatch(estimatorIdsActions(response.estimators));
// dispatch(staffAndMembersActions(response.staff_and_movers));
// } else {
//   dispatch(getDataError(COMPLETE_MOVES, response.error));
//   AsyncStorage.removeItem("access_token", () => {
//     navigate("LoginStack", { screen: "Login" });
//   });
// }
//   } catch (err) {
//     dispatch(getDataFailure(COMPLETE_MOVES));
//   }
// };
