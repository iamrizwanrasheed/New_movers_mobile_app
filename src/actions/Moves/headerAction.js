import { AsyncStorage } from "react-native";
import {
  CLEAN_LEADS,
  FILTERS_LEADS,
  CLEAN_BOOKED,
  FILTERS_BOOKED,
  CLEAN_COMPLETE,
  FILTERS_COMPLETE,
  LOADING_STATUS_SEARCH_IN_HEADER,
  SEARCH_INPUT,
  TYPE_SEARCH,
  ESTIMATORS_IDS
} from "../../constants/headersInput";

import { leadsMoves, bookedMoves, completeMoves } from "../../api";

import {
  LEADS_MOVES,
  BOOKED_MOVES,
  COMPLETE_MOVES
} from "../../constants/moves";

import {
  getDataSuccess,
  getDataError,
  getDataFailure
} from "./commonHeaderAndMoves";

const item = "HEADER";

const estimatorIdsActions = estimatorIds => ({
  type: ESTIMATORS_IDS,
  item,
  estimatorIds
});

const searchInput = (inputForSearch, type) => ({
  type: SEARCH_INPUT,
  item,
  payload: {
    inputForSearch,
    type
  }
});

const cleanLead = () => ({
  type: CLEAN_LEADS,
  item
});

const filterLead = dataFilter => ({
  type: FILTERS_LEADS,
  item,
  dataFilter
});

const cleanBooked = () => ({
  type: CLEAN_BOOKED,
  item
});

const filterBooked = dataFilter => ({
  type: FILTERS_BOOKED,
  item,
  dataFilter
});

const cleanComplete = () => ({
  type: CLEAN_COMPLETE,
  item
});

const filterComplete = dataFilter => ({
  type: FILTERS_COMPLETE,
  item,
  dataFilter
});

const changeSearchStatus = statusSearch => ({
  type: LOADING_STATUS_SEARCH_IN_HEADER,
  item,
  statusSearch
});

const changeSearchType = headerType => ({
  type: TYPE_SEARCH,
  item,
  headerType
});

const searchLead = ({
  lead,
  estimator,
  quote,
  salesflag
}) => async dispatch => {
  dispatch(
    changeSearchStatus({
      nameStatus: "loadingLead",
      valueStatus: true
    })
  );

  try {
    const token = await AsyncStorage.getItem("access_token");
    const company = await AsyncStorage.getItem("company");

    const response = await leadsMoves({
      token,
      company,
      lead,
      estimator,
      quote,
      salesflag
    });

    if (response.status === "ok") {
      dispatch(getDataSuccess(LEADS_MOVES, response.move_records));
    } else {
      dispatch(getDataError(LEADS_MOVES, response.error));
    }
  } catch (err) {
    dispatch(getDataFailure(LEADS_MOVES));
  }

  dispatch(
    changeSearchStatus({
      nameStatus: "loadingLead",
      valueStatus: false
    })
  );
};

const searchBooked = ({
  booked,
  crewMember,
  unconfirmeBy,
  truck,
  cancelledMoves,
  operationsFlag
}) => async dispatch => {
  dispatch(
    changeSearchStatus({
      nameStatus: "loadingBooked",
      valueStatus: true
    })
  );

  console.log(
    booked,
    crewMember,
    unconfirmeBy,
    truck,
    cancelledMoves,
    operationsFlag
  );
  try {
    const token = await AsyncStorage.getItem("access_token");
    const company = await AsyncStorage.getItem("company");

    const response = await bookedMoves({
      token,
      company,
      booked,
      crewMember,
      unconfirmeBy,
      truck,
      cancelledMoves,
      operationsFlag
    });

    if (response.status === "ok") {
      dispatch(getDataSuccess(BOOKED_MOVES, response.move_records));
    } else {
      dispatch(getDataError(BOOKED_MOVES, response.error));
    }
  } catch (err) {
    dispatch(getDataFailure(BOOKED_MOVES));
  }

  dispatch(
    changeSearchStatus({
      nameStatus: "loadingBooked",
      valueStatus: false
    })
  );
};

const searchComplete = ({
  complete,
  flag,
  review,
  unpaid,
  accoutingflag,
  supportflag
}) => async dispatch => {
  dispatch(
    changeSearchStatus({
      nameStatus: "loadingComplete",
      valueStatus: true
    })
  );

  console.log(complete, flag, review, unpaid, accoutingflag, supportflag);

  try {
    const token = await AsyncStorage.getItem("access_token");
    const company = await AsyncStorage.getItem("company");

    const response = await completeMoves({
      token,
      company,
      complete,
      flag,
      review,
      unpaid,
      accoutingflag,
      supportflag
    });

    if (response.status === "ok") {
      dispatch(getDataSuccess(COMPLETE_MOVES, response.move_records));
    } else {
      dispatch(getDataError(COMPLETE_MOVES, response.error));
    }
  } catch (err) {
    dispatch(getDataFailure(COMPLETE_MOVES));
  }

  dispatch(
    changeSearchStatus({
      nameStatus: "loadingComplete",
      valueStatus: false
    })
  );
};

export {
  estimatorIdsActions,
  searchInput,
  cleanLead,
  filterLead,
  cleanBooked,
  filterBooked,
  cleanComplete,
  searchBooked,
  searchComplete,
  searchLead,
  filterComplete,
  changeSearchType
};
