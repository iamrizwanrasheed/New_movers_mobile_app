import { all, put, takeLatest, call } from "redux-saga/effects";
import { AsyncStorage } from "react-native";
import { login } from "../../../api";
import { Creators as loginActions, Types } from "./index";
import { Creators as userAction } from "../user";

function* loginAction({ data: { credentials, company, navigate } }) {
  try {
    const response = yield login(credentials, company);

    if (response.status === "ok") {
      yield put(loginActions.login_success());
      try {
        const user = {
          id: response.user.id,
          name: response.user.name,
          title: response.user.title,
          email_pers: response.user.email_pers,
          sin: response.user.sin,
          spouse: response.user.spouse,
          children: response.user.children,
          email: response.user.email,
          home_phone: response.user.home_phone,
          cell_phone: response.user.cell_phone,
          work_phone: response.user.work_phone,
          address: response.user.address,
          building: response.user.building,
          city: response.user.city,
          locale: response.user.locale,
          province: response.user.province,
          postal_code: response.user.postal_code,
          account_id: response.user.account_id,
          active: response.user.active,
          phone_pass: response.user.phone_pass,
          vm_pass: response.user.vm_pass,
          ext_no: response.user.ext_no,
          pay_rate: response.user.active,
          avatar: response.user.avatar,
          role: response.role
        };

        yield put(userAction.user_success(user));

        yield call(AsyncStorage.setItem, "access_token", response.token);
        yield call(AsyncStorage.setItem, "company", company);
        yield call(AsyncStorage.setItem, "current_email", credentials.email);
        yield call(
          AsyncStorage.setItem,
          "current_password",
          credentials.password
        );
        yield call(
          AsyncStorage.setItem,
          "current_username",
          response.user.name
        );

        yield call(AsyncStorage.setItem, "user", JSON.stringify(user));

        navigate("Moves");
      } catch (e) {
        // console.log(e);
      }
    } else {
      yield put(loginActions.login_success(response.error));
    }
  } catch (err) {
    yield put(loginActions.login_failure(err));
  }
}

export default all([takeLatest(Types.LOGIN_REQUEST, loginAction)]);
