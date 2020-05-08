// import { AsyncStorage } from "react-native";
import { getAllProfiles } from "../../api"; // HERE SHOULD BE THE CALL TO THE PROFILES
import {
  CHANGE_PROFILE,
  CURRENT_PROFILE,
  FETCHING_DATA_PROFILES,
  FETCHING_DATA_PROFILES_SUCCESS,
  FETCHING_DATA_PROFILES_ERROR,
  FETCHING_DATA_PROFILES_FAILURE,
  LOADING_PROFILE,
  OPEN_MODAL_PROFILE
} from "../../constants/profile";

export const changeProfile = profile => ({
  type: CHANGE_PROFILE,
  profile
});

export const currentProfile = profile => ({
  type: CURRENT_PROFILE,
  profile
});

export const getProfiles = () => ({
  type: FETCHING_DATA_PROFILES
});

export const getProfilesSuccess = (data = []) => ({
  type: FETCHING_DATA_PROFILES_SUCCESS,
  data
});

export const getProfilesError = () => ({
  type: FETCHING_DATA_PROFILES_ERROR
});

export const getProfilesFailure = () => ({
  type: FETCHING_DATA_PROFILES_FAILURE
});

export const getProfilesAction = () => async dispatch => {
  dispatch(getProfiles());
  try {
    // const token = await AsyncStorage.getItem("access_token");
    // const company = await AsyncStorage.getItem("company");
    // const userId = await AsyncStorage.getItem("user_id");

    const response = await getAllProfiles();

    if (response.status === "ok") {
      dispatch(getProfilesSuccess(response.data, []));
    } else {
      dispatch(getProfilesError());
    }
  } catch (err) {
    dispatch(getProfilesFailure());
  }
};

export const loadingProfileAction = status => ({
  type: LOADING_PROFILE,
  status
});

export const openModalProfileAction = status => ({
  type: OPEN_MODAL_PROFILE,
  status
});
