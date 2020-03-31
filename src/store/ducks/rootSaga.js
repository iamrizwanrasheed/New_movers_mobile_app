import { all } from "redux-saga/effects";

import login from "./login/sagas";
import company from "./company/sagas";
import moveDetails from "./moveDetails/sagas";
import moves from "./moves/sagas";
import pastMoves from "./pastMoves/sagas";
import statement from "./statement/sagas";

export default function* rootSaga() {
  return yield all([login, company, moveDetails, moves, pastMoves, statement]);
}
