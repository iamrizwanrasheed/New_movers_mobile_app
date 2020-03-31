// import { all, put, takeLatest, call } from "redux-saga/effects";
// import { AsyncStorage } from "react-native";
// import { login } from "../../../api";
// import { Creators as loginActions, Types } from "./index";

// function* loginAction({ data: { credentials, company, navigate } }) {
//   try {
//     const response = yield login(credentials, company);

//     if (response.status === "ok") {
//       yield put(loginActions.login_success());
//       try {
//         yield call(AsyncStorage.setItem, "access_token", response.token);
//         yield call(AsyncStorage.setItem, "company", company);
//         yield call(AsyncStorage.setItem, "current_email", credentials.email);
//         yield call(
//           AsyncStorage.setItem,
//           "current_password",
//           credentials.password
//         );
//         yield call(
//           AsyncStorage.setItem,
//           "current_username",
//           response.user.name
//         );
//         navigate("Moves");
//       } catch (e) {}
//     } else {
//       yield put(loginActions.login_success(response.error));
//     }
//   } catch (err) {
//     yield put(loginActions.login_failure(err));
//   }
// }

// export default all([takeLatest(Types.LOGIN_REQUEST, loginAction)]);
