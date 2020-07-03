// import { AsyncStorage } from "react-native";
import {
  CLEAN_LEADS,
  FILTERS_LEADS,
  CLEAN_BOOKED,
  FILTERS_BOOKED,
  CLEAN_COMPLETE,
  FILTERS_COMPLETE,
  LOADING_STATUS_SEARCH_IN_HEADER,
  SEARCH_INPUT,
  TYPE_SEARCH
} from "../../constants/headersInput";

import { LEADS_MOVES } from "../../constants/moves";

import { getDataSuccess } from "./movesAction";

const item = "HEADER";

const searchInput = inputForSearch => ({
  type: SEARCH_INPUT,
  item,
  inputForSearch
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

const searchLead = (lead, estimator, quote, salesflag) => async dispatch => {
  dispatch(
    changeSearchStatus({
      nameStatus: "loadingLead",
      valueStatus: true
    })
  );
  console.log(lead, estimator, quote, salesflag);
  try {
    // const token = await AsyncStorage.getItem("access_token");
    // const company = await AsyncStorage.getItem("company");

    // const response = await getMovesSearch(token, company);

    // if (response.status === "ok") {
    // const firstTodayIndex = response.move_records.findIndex(
    //   getFirstTodayIndex
    // );
    setTimeout(() => {
      dispatch(getDataSuccess(LEADS_MOVES, []));
      dispatch(
        changeSearchStatus({
          nameStatus: "loadingLead",
          valueStatus: false
        })
      );
    }, 3000);

    // } else {
    // dispatch(getDataError(LEADS_MOVES, response.error));

    // }
  } catch (err) {
    // dispatch(getDataFailure("MOVES"));
  }
};

const searchBooked = (
  booked,
  booker,
  crewmember,
  unconfirmeby,
  truck,
  cancelledmoves,
  operationssflag
) => async dispatch => {
  dispatch(
    changeSearchStatus({
      nameStatus: "loadingBooked",
      valueStatus: true
    })
  );

  console.log(
    booked,
    booker,
    crewmember,
    unconfirmeby,
    truck,
    cancelledmoves,
    operationssflag
  );

  setTimeout(() => {
    dispatch(
      changeSearchStatus({
        nameStatus: "loadingBooked",
        valueStatus: false
      })
    );
  }, 3000);
};

const searchComplete = (
  complete,
  flag,
  review,
  unpaid,
  accoutingflag,
  supportflag
) => async dispatch => {
  dispatch(
    changeSearchStatus({
      nameStatus: "loadingComplete",
      valueStatus: true
    })
  );

  console.log(complete, flag, review, unpaid, accoutingflag, supportflag);

  setTimeout(() => {
    dispatch(
      changeSearchStatus({
        nameStatus: "loadingComplete",
        valueStatus: false
      })
    );
  }, 3000);
};

export {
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
