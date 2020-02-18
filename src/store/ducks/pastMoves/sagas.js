import { AsyncStorage } from "react-native";
import { all, put, takeLatest, call } from "redux-saga/effects";
import { pastMoves } from "../../../api";
import { getFirstTodayIndex } from "../../../utils/helperFunction";
import { navigate } from "../../../utils/navigation";
import { Creators as pastMovesActions, Types } from "./index";

function* pastMovesAction() {
  const token = yield call(AsyncStorage.getItem, "access_token");
  const company = yield call(AsyncStorage.getItem, "company");

  try {
    const response = yield call(pastMoves, token, company);

    if (response.status === "ok") {
      const firstTodayIndex = response.move_records.findIndex(
        getFirstTodayIndex
      );

      yield put(
        pastMovesActions.past_moves_success({
          data: response.move_records,
          firstTodayIndex
        })
      );
    } else {
      yield put(pastMovesActions.past_moves_error(response.error));
      yield call(AsyncStorage.removeItem, "access_token");
      navigate("Login");
    }
  } catch (e) {
    yield put(pastMovesActions.past_moves_failure());
  }
}

export default all([takeLatest(Types.PAST_MOVES_REQUEST, pastMovesAction)]);
