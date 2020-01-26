import { companyValidation } from "../../api";
import {
  COMPANY_FETCHING_DATA,
  COMPANY_FETCHING_DATA_SUCCESS,
  COMPANY_FETCHING_DATA_ERROR,
  COMPANY_FETCHING_DATA_FAILURE
} from "../../constants/ActionType";

export const getData = item => ({
  type: COMPANY_FETCHING_DATA,
  item
});

export const getDataSuccess = (item, data = null) => ({
  type: COMPANY_FETCHING_DATA_SUCCESS,
  item,
  data
});

export const getDataError = (item, error) => ({
  type: COMPANY_FETCHING_DATA_ERROR,
  item,
  error
});

export const getDataFailure = (item, reason) => ({
  type: COMPANY_FETCHING_DATA_FAILURE,
  item,
  reason
});

export const companyAction = (company, navigate) => async dispatch => {
  dispatch(getData("COMPANY"));

  companyValidation(company)
    .then(async response => {
      if (response) {
        dispatch(getDataSuccess("COMPANY"));
        try {
          navigate("Login", {
            company
          });
        } catch (e) {
          console.error(e);
        }
      } else {
        dispatch(getDataError("COMPANY", response.error));
      }
    })
    .catch(err => {
      dispatch(getDataFailure("COMPANY", err));
    });
};
