// import { AsyncStorage } from "react-native";
import { getAllProfiles } from "../../api"; // HERE SHOULD BE THE CALL TO THE PROFILES
import {
  CHANGE_PROFILE,
  CHANGE_PROFILES_MOVES,
  CHANGE_PROFILES_STAFF,
  CHANGE_PROFILES_TRUCK,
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

export const changeProfileMoves = profilesMoves => ({
  type: CHANGE_PROFILES_MOVES,
  profilesMoves
});

export const changeProfileStaff = profilesStaff => ({
  type: CHANGE_PROFILES_STAFF,
  profilesStaff
});

export const changeProfileTrucks = profilesTruck => ({
  type: CHANGE_PROFILES_TRUCK,
  profilesTruck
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

    const { status, data } = await getAllProfiles();

    if (status === "ok") {
      dispatch(getProfilesSuccess(data));
      dispatch(changeProfileMoves(data));
      dispatch(changeProfileStaff(data));
      dispatch(changeProfileTrucks(data));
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
