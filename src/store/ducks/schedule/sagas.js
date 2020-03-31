// import { AsyncStorage } from "react-native";
// import { all, put, takeLatest, call } from "redux-saga/effects";
// import { getStatement } from "../../../api";
// import { Creators as statementActions, Types } from "./index";

// const getPreDate = () => {
//   const pre = new Date();
//   pre.setDate(pre.getDate() - 30);
//   // console.warn(`pre ${pre}`);

//   // ///////////////
//   let dd2 = pre.getDate();
//   let mm2 = pre.getMonth() + 1; // January is 0!

//   const yyyy2 = pre.getFullYear();
//   if (dd2 < 10) {
//     dd2 = `0${dd2}`;
//   }
//   if (mm2 < 10) {
//     mm2 = `0${mm2}`;
//   }
//   return `${yyyy2}/${mm2}/${dd2}`;
// };

// const getCurrentDate = () => {
//   const today = new Date();
//   // console.warn(`today ${today}`);
//   let dd = today.getDate();
//   let mm = today.getMonth() + 1; // January is 0!
//   const yyyy = today.getFullYear();
//   if (dd < 10) {
//     dd = `0${dd}`;
//   }
//   if (mm < 10) {
//     mm = `0${mm}`;
//   }
//   return `${yyyy}/${mm}/${dd}`;
// };

// function* statementAction() {
//   const token = yield call(AsyncStorage.getItem, "access_token");
//   const company = yield call(AsyncStorage.getItem, "company");
//   const userId = yield call(AsyncStorage.getItem, "user_id");

//   try {
//     const response = yield call(
//       getStatement,
//       token,
//       company,
//       userId,
//       getPreDate(),
//       getCurrentDate()
//     );

//     if (response.status === "ok") {
//       yield put(
//         statementActions.statement_success({
//           data: response.data,
//           firstTodayIndex: []
//         })
//       );
//     } else {
//       yield put(statementActions.statement_error(response.error));
//     }
//   } catch (e) {
//     yield put(statementActions.statement_failure());
//   }
// }

// export default all([takeLatest(Types.STATEMENT_REQUEST, statementAction)]);
