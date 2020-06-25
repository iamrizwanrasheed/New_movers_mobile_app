// import { AsyncStorage } from "react-native";
import {
  CLEAN_LEADS,
  FILTERS_LEADS,
  IS_LEAD,
  LEAD_HEADER,
  CLEAN_BOOKED,
  FILTERS_BOOKED,
  IS_BOOKED,
  BOOKED_HEADER,
  CLEAN_COMPLETE,
  FILTERS_COMPLETE,
  IS_COMPLETE,
  COMPLETE_HEADER,
  LOADING_STATUS_SEARCH_IN_HEADER
} from "../../constants/headersInput";

import { getDataSuccess } from "./movesAction";

const item = "HEADER";

const changeLead = text => ({
  type: LEAD_HEADER,
  item,
  header: text
});

const changeOpenLead = isOpen => ({
  type: IS_LEAD,
  item,
  isOpen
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

const changeBooked = text => ({
  type: BOOKED_HEADER,
  item,
  header: text
});

const changeOpenBooked = isOpen => ({
  type: IS_BOOKED,
  item,
  isOpen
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

const changeComplete = text => ({
  type: COMPLETE_HEADER,
  item,
  header: text
});

const changeOpenComplete = isOpen => ({
  type: IS_COMPLETE,
  item,
  isOpen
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
      dispatch(getDataSuccess("MOVES", []));
      dispatch(
        changeSearchStatus({
          nameStatus: "loadingLead",
          valueStatus: false
        })
      );
    }, 3000);

    // } else {
    // dispatch(getDataError("MOVES", response.error));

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
  changeLead,
  changeOpenLead,
  cleanLead,
  filterLead,
  searchLead,
  changeBooked,
  changeOpenBooked,
  cleanBooked,
  filterBooked,
  searchBooked,
  changeComplete,
  changeOpenComplete,
  cleanComplete,
  filterComplete,
  searchComplete
};
