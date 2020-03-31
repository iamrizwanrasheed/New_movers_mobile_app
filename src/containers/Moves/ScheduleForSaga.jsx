import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { withNavigationFocus } from "react-navigation";
// import { Container } from './styles';
import ScheduleScreen from "../../screens/Moves/ScheduleScreen/forSaga";

import { Creators as movesActions } from "../../store/ducks/moves";
import { Creators as scheduleActions } from "../../store/ducks/schedule";

function Schedule({ navigation, isFocused }) {
  const { moves, schedule } = useSelector(state => state);

  const dispatch = useDispatch();

  return (
    <ScheduleScreen
      moves={moves}
      openMonthView={schedule.openMonthView}
      dispatch={dispatch}
      fetchMyMoves={movesActions.moves_request}
      openMonthViewAction={scheduleActions.open_month_view}
      navigation={navigation}
      isFocused={isFocused}
    />
  );
}

Schedule.navigationOptions = () => ({
  headerShown: false
});

export default withNavigationFocus(Schedule);
