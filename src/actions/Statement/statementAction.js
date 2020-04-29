import { AsyncStorage } from "react-native";
import { getStatement } from "../../api";
import {
  FETCHING_DATA,
  FETCHING_DATA_SUCCESS,
  FETCHING_DATA_ERROR,
  FETCHING_DATA_FAILURE,
  OPEN_DRIVERS
} from "../../constants/ActionType";

// actions
export const openDriver = driverModalStatus => ({
  type: OPEN_DRIVERS,
  item: "STATEMENT",
  driverModalStatus
});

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

// thunks

const getPreDate = () => {
  const d = new Date();

  const yyyy = d.getFullYear();

  return `${yyyy}/01/01`;
};

const getCurrentDate = () => {
  const today = new Date();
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
  dispatch(openDriver(true));
  try {
    const token = await AsyncStorage.getItem("access_token");
    const company = await AsyncStorage.getItem("company");
    const userId = await AsyncStorage.getItem("userId");

    const response = await getStatement(
      token,
      company,
      userId,
      getPreDate(),
      getCurrentDate()
    );

    if (response.status === "ok") {
      dispatch(getDataSuccess("STATEMENT", response.data, []));
    } else {
      dispatch(getDataError("STATEMENT", response.error));
    }
  } catch (err) {
    dispatch(getDataFailure("STATEMENT"));
  }
};
