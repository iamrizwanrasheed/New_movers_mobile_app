import { moves } from "../../api";
import { AsyncStorage } from "react-native";
import { getFirstTodayIndex } from "../../utils/helperFunction";
import * as data from "../../api/dummy.json";

export const getData = item => {
  return {
    type: "FETCHING_DATA",
    item
  };
};

export const getDataSuccess = (item, data = null, firstTodayIndex) => {
  return {
    type: "FETCHING_DATA_SUCCESS",
    item,
    data,
    firstTodayIndex
  };
};

export const getDataError = (item, error) => {
  return {
    type: "FETCHING_DATA_ERROR",
    item,
    error
  };
};

export const getDataFailure = item => {
  return {
    type: "FETCHING_DATA_FAILURE",
    item
  };
};

export const movesAction = navigate => {
  return async dispatch => {
    dispatch(getData("MOVES"));
    AsyncStorage.getItem("access_token", (err, token) => {
      console.log("token", token);
      moves(token)
        .then(response => {
          if (response.status == "ok") {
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
  };
};
// export const movesAction = () => {
//   return async dispatch => {
//     dispatch(getData("MOVES"));
//     AsyncStorage.getItem("access_token", (err, token) => {
//       console.log("token", token);
//       moves(token)
//         .then(response => {
//           console.log("movesActions>>>>>>>>>>>>>>>", response);
//           if (response.status == "ok") {
//             console.log("move response", response);
//             dispatch(getDataSuccess("MOVES", response.move_records));
//           } else {
//             dispatch(getDataSuccess("MOVES"));
//             AsyncStorage.removeItem("access_token", (err, token) => {
//               dispatch(NavigationActions.navigate({ routeName: "Login" }));
//             });
//           }
//         })
//         .catch(err => {
//           console.log(err);
//           dispatch(getDataFailure("MOVES"));
//         });
//     });
//   };
// };
