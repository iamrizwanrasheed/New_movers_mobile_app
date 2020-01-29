import { AsyncStorage } from "react-native";
import { login } from "../../api";
import {
  FETCHING_DATA_LOGIN,
  FETCHING_DATA_SUCCESS_LOGIN,
  FETCHING_DATA_ERROR_LOGIN,
  FETCHING_DATA_FAILURE_LOGIN
} from "../../constants/ActionType";

export const getData = item => ({
  type: FETCHING_DATA_LOGIN,
  item
});

export const getDataSuccess = (item, data = null) => ({
  type: FETCHING_DATA_SUCCESS_LOGIN,
  item,
  data
});

export const getDataError = (item, error) => ({
  type: FETCHING_DATA_ERROR_LOGIN,
  item,
  error
});

export const getDataFailure = (item, reason) => ({
  type: FETCHING_DATA_FAILURE_LOGIN,
  item,
  reason
});

export const loginAction = (
  credentials,
  company,
  navigate
) => async dispatch => {
  dispatch(getData("LOGIN"));
  console.log(credentials);
  login(credentials, company)
    .then(async response => {
      console.log(response.status);
      if (response.status === "ok") {
        dispatch(getDataSuccess("LOGIN"));
        try {
          await AsyncStorage.setItem("access_token", response.token);
          await AsyncStorage.setItem("company", company);
          await AsyncStorage.setItem("current_email", credentials.email);
          await AsyncStorage.setItem("current_password", credentials.password);
          await AsyncStorage.setItem("current_username", response.user.name);
          navigate("Moves");
        } catch (e) {
          console.error(e);
        }
      } else {
        dispatch(getDataError("LOGIN", response.error));
      }
    })
    .catch(err => {
      dispatch(getDataFailure("LOGIN", err));
    });
};
