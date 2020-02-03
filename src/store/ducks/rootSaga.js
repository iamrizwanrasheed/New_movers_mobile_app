import { all } from "redux-saga/effects";

import login from "./login/sagas";
import company from "./company/sagas";

export default function* rootSaga() {
  return yield all([login, company]);
}
