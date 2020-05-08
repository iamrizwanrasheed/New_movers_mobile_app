import {
  CHANGE_PROFILE,
  CURRENT_PROFILE,
  FETCHING_DATA_PROFILES,
  FETCHING_DATA_PROFILES_SUCCESS,
  FETCHING_DATA_PROFILES_ERROR,
  FETCHING_DATA_PROFILES_FAILURE,
  LOADING_PROFILE,
  OPEN_MODAL_PROFILE
} from "../constants/profile";

const initialState = {
  currentProfileData: {},
  loading: false,
  loadingProfile: false,
  openModalProfile: false,
  profiles: [],
  profileSelected: {}
};

export default function profileReducer(state = initialState, action) {
  switch (action.type) {
    case CHANGE_PROFILE:
      return {
        ...state,
        profileSelected: action.profile,
        openModalProfile: false,
        loadingProfile: false
      };

    case CURRENT_PROFILE:
      return {
        ...state,
        currentProfileData: action.profile
      };

    case FETCHING_DATA_PROFILES:
      return {
        ...state,
        loading: true
      };

    case FETCHING_DATA_PROFILES_SUCCESS:
      return {
        ...state,
        profiles: action.data,
        loading: false
      };

    case FETCHING_DATA_PROFILES_ERROR:
      return {
        ...state,
        loading: false
      };

    case FETCHING_DATA_PROFILES_FAILURE:
      return {
        ...state,
        loading: false
      };

    case LOADING_PROFILE:
      return {
        ...state,
        loadingProfile: action.status
      };

    case OPEN_MODAL_PROFILE:
      return {
        ...state,
        openModalProfile: action.status
      };

    default:
      return state;
  }
}
