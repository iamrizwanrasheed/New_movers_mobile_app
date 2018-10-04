import { AsyncStorage } from "react-native";
import { login } from "../../api";
import {
  FETCHING_DATA,
  FETCHING_DATA_SUCCESS,
  FETCHING_DATA_ERROR,
  FETCHING_DATA_FAILURE
} from "../../constants/ActionType";

export const getData = item => {
  return {
    type: FETCHING_DATA,
    item
  };
};

export const getDataSuccess = (item, data = null) => {
  return {
    type: FETCHING_DATA_SUCCESS,
    item,
    data
  };
};

export const getDataError = (item, error) => {
  return {
    type: FETCHING_DATA_ERROR,
    item,
    error
  };
};

export const getDataFailure = item => {
  return {
    type: FETCHING_DATA_FAILURE,
    item
  };
};

export const loginAction = (credentials, navigate) => {
  return async dispatch => {
    dispatch(getData("LOGIN"));
    login(credentials)
      .then(async response => {
        console.log("login respsonse", response);
        if (response.status == "ok") {
          dispatch(getDataSuccess("LOGIN"));
          await AsyncStorage.setItem("access_token", response.token);
          await AsyncStorage.setItem("current_email", credentials.email);
          await AsyncStorage.setItem("current_password", credentials.password);
          await AsyncStorage.setItem("current_username", response.user.name);
          navigate("Moves");
        } else {
          dispatch(getDataError("LOGIN", response.error));
        }
      })
      .catch(err => {
        console.log(err);
        dispatch(getDataFailure("LOGIN"));
      });
  };
};
