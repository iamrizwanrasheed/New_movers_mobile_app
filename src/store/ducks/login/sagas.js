import { all, put, takeLatest, call } from "redux-saga/effects";
import { AsyncStorage } from "react-native";
import { login } from "../../../api";
import { Creators as loginActions, Types } from "./index";

// function* get_blogs() {
//   try {
//     let response = yield call(api_blog, {
//       method: 'get',
//       url: '/blog/wp-json/wp/v2/posts',
//     });

//     yield put(
//       blogsActions.blogs_success({
//         blogs: response.data,
//       })
//     );
//   } catch (err) {
//     yield put(blogsActions.blogs_error(true));
//     // console.log(err);
//   }
// }

function* loginAction({ data: { credentials, company, navigate } }) {
  try {
    const response = yield login(credentials, company);

    if (response.status === "ok") {
      yield put(loginActions.login_success());
      try {
        yield AsyncStorage.setItem("access_token", response.token);
        yield AsyncStorage.setItem("company", company);
        yield AsyncStorage.setItem("current_email", credentials.email);
        yield AsyncStorage.setItem("current_password", credentials.password);
        yield AsyncStorage.setItem("current_username", response.user.name);
        navigate("Moves");
      } catch (e) {
        console.error(e);
      }
    } else {
      yield put(loginActions.login_success(response.error));
    }
  } catch (err) {
    yield put(loginActions.login_failure(err));
  }
}

export default all([takeLatest(Types.LOGIN_REQUEST, loginAction)]);
