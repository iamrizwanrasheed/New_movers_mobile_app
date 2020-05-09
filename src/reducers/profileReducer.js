import {
  CHANGE_PROFILE,
  CHANGE_PROFILES_MOVES,
  CHANGE_PROFILES_STAFF,
  CHANGE_PROFILES_TRUCK,
  CURRENT_PROFILE,
  LOADING_PROFILE,
  OPEN_MODAL_PROFILE
} from "../constants/profile";

const initialState = {
  currentProfileData: {},
  loading: false,
  loadingProfile: false,
  openModalProfile: false,
  profilesMovers: [],
  profileSelected: {},
  profilesStaff: [],
  profilesTruck: [],
  typesProfiles: [
    {
      icon: "truck",
      name: "Trucks"
    },
    {
      icon: "people-carry",
      name: "Movers"
    },
    {
      icon: "user-alt",
      name: "Staff"
    }
  ]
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

    case CHANGE_PROFILES_MOVES:
      return {
        ...state,
        profilesMovers: action.profilesMoves
      };

    case CHANGE_PROFILES_STAFF:
      return {
        ...state,
        profilesStaff: action.profilesStaff
      };

    case CHANGE_PROFILES_TRUCK:
      return {
        ...state,
        profilesTruck: action.profilesTruck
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
