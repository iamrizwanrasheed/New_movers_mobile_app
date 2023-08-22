// import { AsyncStorage } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { login } from "../../api";
import {
  FETCHING_DATA_LOGIN,
  FETCHING_DATA_SUCCESS_LOGIN,
  FETCHING_DATA_ERROR_LOGIN,
  FETCHING_DATA_FAILURE_LOGIN,
  USER_LOAD,
  USER_LOGOUT,
  SET_EXPO_TOKEN
} from "../../constants/ActionType";

export const getData = item => ({
  type: FETCHING_DATA_LOGIN,
  item
});

export const logoutUser = () => ({
  type: USER_LOGOUT,
  item: "LOGIN"
});

export const getDataSuccess = (item, data = null) => ({
  type: FETCHING_DATA_SUCCESS_LOGIN,
  item,
  data
});

export const userSuccess = (item, data = null) => ({
  type: USER_LOAD,
  item,
  data
});
export const tokenSuccess = (item, data = null) => ({
  type: SET_EXPO_TOKEN,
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
  try {
    const response = await login(credentials, company, navigate);

    if (response.status === "ok") {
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
        dob: response.user.dob,
        vm_pass: response.user.vm_pass,
        ext_no: response.user.ext_no,
        pay_rate: response.user.active,
        avatar: response.user.avatar,
        role: response.role
      };

      dispatch(getDataSuccess("LOGIN"));
      dispatch(userSuccess("USER", user));

      await AsyncStorage.setItem("access_token", response.token);
      await AsyncStorage.setItem("company", company);
      await AsyncStorage.setItem("current_email", credentials.email);
      await AsyncStorage.setItem("current_password", credentials.password);
      // await AsyncStorage.setItem("current_username", user.name);
      await AsyncStorage.setItem("user", JSON.stringify(user));
      console.log("user", user);
      navigate("StackHome", { screen: "Moves" });
    } else {
      dispatch(getDataError("LOGIN", response.error));
    }
  } catch (err) {
    dispatch(getDataFailure("LOGIN", err));
  }
};
