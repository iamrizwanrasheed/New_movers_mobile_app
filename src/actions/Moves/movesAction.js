import { AsyncStorage } from "react-native";
import { moves, pastMoves } from "../../api";
import { getFirstTodayIndex } from "../../utils/helperFunction";
import {
  FETCHING_DATA,
  FETCHING_DATA_SUCCESS,
  FETCHING_DATA_ERROR,
  FETCHING_DATA_FAILURE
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

  AsyncStorage.getItem("access_token", (err, token) => {
    AsyncStorage.getItem("company", (err, company) => {
      moves(token, company)
        .then(response => {
          if (response.status === "ok") {
            const firstTodayIndex = response.move_records.findIndex(
              getFirstTodayIndex
            );
            dispatch(
              getDataSuccess("MOVES", response.move_records, firstTodayIndex)
            );
          } else {
            dispatch(getDataError("MOVES", response.error));
            AsyncStorage.removeItem("access_token", (err, token) => {
              navigate("Login");
            });
          }
        })
        .catch(err => {
          dispatch(getDataFailure("MOVES"));
        });
    });
  });
};

export const pastMovesAction = navigate => async dispatch => {
  dispatch(getData("PAST_MOVES"));
  AsyncStorage.getItem("access_token", (err, token) => {
    AsyncStorage.getItem("company", (err, company) => {
      pastMoves(token, company)
        .then(response => {
          if (response.status === "ok") {
            const firstTodayIndex = response.move_records.findIndex(
              getFirstTodayIndex
            );
            dispatch(
              getDataSuccess(
                "PAST_MOVES",
                response.move_records,
                firstTodayIndex
              )
            );
          } else {
            dispatch(getDataError("PAST_MOVES", response.error));
            AsyncStorage.removeItem("access_token", (err, token) => {
              navigate("Login");
            });
          }
        })
        .catch(err => {
          dispatch(getDataFailure("PAST_MOVES"));
        });
    });
  });

  // dispatch(getData("MOVES"));
  // AsyncStorage.getItem("access_token", (err, token) => {
  //   AsyncStorage.getItem("company", (err, company) => {
  //     pastMoves(token, company)
  //       .then(response => {
  //         if (response.status === "ok") {
  //           const firstTodayIndex = response.move_records.findIndex(
  //             getFirstTodayIndex
  //           );
  //           dispatch(
  //             getDataSuccess("MOVES", response.move_records, firstTodayIndex)
  //           );
  //         } else {
  //           dispatch(getDataError("MOVES", response.error));
  //           AsyncStorage.removeItem("access_token", (err, token) => {
  //             navigate("Login");
  //           });
  //         }
  //       })
  //       .catch(err => {
  //         dispatch(getDataFailure("MOVES"));
  //       });
  //   });
  // });
};
