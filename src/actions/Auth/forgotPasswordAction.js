// import { AsyncStorage } from "react-native";
import { AsyncStorage } from "@react-native-async-storage/async-storage";
import { send_password_email } from "../../api";
import { View, StyleSheet, Button, Alert } from "react-native";
import {
  FETCHING_DATA_FORGOT_PASSWORD,
  FETCHING_DATA_SUCCESS_FORGOT_PASSWORD,
  FETCHING_DATA_ERROR_FORGOT_PASSWORD,
  FETCHING_DATA_FAILURE_FORGOT_PASSWORD
} from "../../constants/ActionType";

export const getData = item => ({
  type: FETCHING_DATA_FORGOT_PASSWORD,
  item
});

export const getDataSuccess = (item, data = null) => ({
  type: FETCHING_DATA_SUCCESS_FORGOT_PASSWORD,
  item,
  data
});

export const getDataError = (item, error) => ({
  type: FETCHING_DATA_ERROR_FORGOT_PASSWORD,
  item,
  error
});

export const getDataFailure = (item, reason) => ({
  type: FETCHING_DATA_FAILURE_FORGOT_PASSWORD,
  item,
  reason
});

export const resetPasswordAction = (
  credentials,
  navigate
) => async dispatch => {
  dispatch(getData("FORGOT_PASSWORD"));
  try {
    const response = await send_password_email(credentials);
    if (response.status === "ok") {
      Alert.alert(
        "New Password Email",
        "A new password has been sent at your email address.",
        [
          { text: "OK", onPress: () => navigate("LoginStack", { screen: "Login" }) }
        ]
      );
      dispatch(getDataSuccess("PASSORD RESET"));
    } else {
      dispatch(getDataError("ERROR", response.error));
    }
  } catch (err) {
    dispatch(getDataFailure("ERROR", err));
  }
};

