import { all, put, takeLatest } from "redux-saga/effects";
import { companyValidation } from "../../../api";
import { API_OOMOVERS_CUSTOM_URL } from "../../../constants/ApiOomovers";

import { Creators as companyActions, Types } from "./index";

function* companyAction({ data: { company, navigate } }) {
  try {
    const response = yield companyValidation(company);

    if (response) {
      const customUrl = API_OOMOVERS_CUSTOM_URL(company);
      yield put(companyActions.company_success(customUrl));
      try {
        navigate("Login", {
          company
        });
      } catch (e) {
        // console.error(e);
      }
    } else {
      yield put(companyActions.company_error(response.error));
    }
  } catch (err) {
    yield put(companyActions.company_failure(err));
  }
}

export default all([takeLatest(Types.COMPANY_REQUEST, companyAction)]);
