import { AsyncStorage } from "react-native";
import { getStatement } from "../../api";
import {
  FETCHING_DATA,
  FETCHING_DATA_SUCCESS,
  FETCHING_DATA_ERROR,
  FETCHING_DATA_FAILURE
} from "../../constants/ActionType";

export const getData = item => ({
  type: FETCHING_DATA,
  item
});

export const getDataSuccess = (item, data = null, firstTodayIndex) => ({
  type: FETCHING_DATA_SUCCESS,
  item,
  data,
  firstTodayIndex
});

export const getDataError = (item, error) => ({
  type: FETCHING_DATA_ERROR,
  item,
  error
});

export const getDataFailure = item => ({
  type: FETCHING_DATA_FAILURE,
  item
});

const getPreDate = () => {
  const pre = new Date();
  pre.setDate(pre.getDate() - 30);
  // console.warn(`pre ${pre}`);

  // ///////////////
  let dd2 = pre.getDate();
  let mm2 = pre.getMonth() + 1; // January is 0!

  const yyyy2 = pre.getFullYear();
  if (dd2 < 10) {
    dd2 = `0${dd2}`;
  }
  if (mm2 < 10) {
    mm2 = `0${mm2}`;
  }
  return `${yyyy2}/${mm2}/${dd2}`;
};

const getCurrentDate = () => {
  const today = new Date();
  // console.warn(`today ${today}`);
  let dd = today.getDate();
  let mm = today.getMonth() + 1; // January is 0!
  const yyyy = today.getFullYear();
  if (dd < 10) {
    dd = `0${dd}`;
  }
  if (mm < 10) {
    mm = `0${mm}`;
  }
  return `${yyyy}/${mm}/${dd}`;
};

export const statementAction = () => async dispatch => {
  dispatch(getData("STATEMENT"));
  try {
    const token = await AsyncStorage.getItem("access_token");
    const company = await AsyncStorage.getItem("company");
    const userId = await AsyncStorage.getItem("user_id");

    const response = await getStatement(
      token,
      company,
      userId,
      getPreDate(),
      getCurrentDate()
    );

    if (response.status === "ok") {
      // todo uncomment after debug
      // todo parse and add to state
      // const firstTodayIndex = response.data.findIndex(
      //     getFirstTodayIndex,
      // );

      // console.warn("-----------------------", response)
      dispatch(getDataSuccess("STATEMENT", response.data, []));
    } else {
      dispatch(getDataError("STATEMENT", response.error));
      // todo uncomment after debug
      // AsyncStorage.removeItem('access_token', (err, token) => {
      //     navigate('Login');
      // });
    }
  } catch (err) {
    dispatch(getDataFailure("STATEMENT"));
  }
};
