import { AsyncStorage } from "react-native";
import { all, put, takeLatest, call } from "redux-saga/effects";
import { moves } from "../../../api";
import { getFirstTodayIndex } from "../../../utils/helperFunction";
import { navigate } from "../../../utils/navigation";
import { Creators as movesActions, Types } from "./index";

function* movesAction() {
  const token = yield call(AsyncStorage.getItem, "access_token");
  const company = yield call(AsyncStorage.getItem, "company");
  try {
    const response = yield call(moves, (token, company));
    if (response.status === "ok") {
      const firstTodayIndex = response.move_records.findIndex(
        getFirstTodayIndex
      );
      yield put(
        movesActions.moves_success({
          data: response.move_records,
          firstTodayIndex
        })
      );
    } else {
      yield put(movesActions.moves_error(response.error));
      yield call(AsyncStorage.removeItem, "access_token");
      navigate("Login");
    }
  } catch (e) {
    yield put(movesActions.moves_failure());
  }
}

export default all([takeLatest(Types.MOVES_REQUEST, movesAction)]);
