/* eslint-disable radix */
/* eslint-disable camelcase */
import React, { useEffect, useState } from "react";
import { Calendar } from "react-native-calendars";
import { StatusBar } from "react-native";
import { useSelector, useDispatch } from "react-redux";
import { View } from "native-base";
// import { withNavigationFocus } from "react-navigation";

import { bookedMovesAction } from "../../../actions/Moves/movesAction";
import { openMonthViewAction } from "../../../actions/Schedule/scheduleActions";

import WeekView from "../../../components/Schedule/WeekView";

import styles from "./stylesNatives";

function ScheduleScreen({
  isFocused,
  // fetchMyMoves,
  navigation
  // moves
}) {
  const [events, set_events] = useState([]);
  const [initial_date, set_initial_date] = useState(new Date());
  const {
    bookedMoves,
    schedule: { openMonthView }
  } = useSelector(state => state);

  // console.log(bookedMoves);

  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(bookedMovesAction(navigation.navigate));
  }, [isFocused]);

  useEffect(() => {
    dispatch(bookedMovesAction(navigation.navigate));
  }, [isFocused]);

  useEffect(() => {
    const eventsEffect = [];
    bookedMoves.data.forEach(move => {
      const estimationTimeSplitted = move.move_record_date[0].estimation_time.split(":");
      const estimationTimeHours = estimationTimeSplitted[0];
      const estimationTimeMinutes = estimationTimeSplitted[1];
      const moveTime = new Date(move.move_record_date[0].move_time);

      moveTime.setHours(
        moveTime.getHours() + parseInt(estimationTimeHours || 0)
      );

      moveTime.setMinutes(
        moveTime.getMinutes() + parseInt(estimationTimeMinutes || 0)
      );

      // Remove timezone from date string
      let startTime = new Date(move.move_record_date[0].move_time);
      const dTimezone = new Date();
      const offset = dTimezone.getTimezoneOffset() / 60;
      const dateStart = new Date(Date.parse(startTime));

      dateStart.setHours(dateStart.getHours() + offset);
      startTime = dateStart;

      let stopTime = moveTime;
      const dateStop = new Date(Date.parse(stopTime));

      dateStop.setHours(dateStop.getHours() + offset);
      stopTime = dateStop;

      let fullNameSplitted = move.move_contract_name.split(" ");
      fullNameSplitted =
        fullNameSplitted.length > 1
          ? `${fullNameSplitted[0]} ${fullNameSplitted[1][0]}.`
          : fullNameSplitted[0];

      let fullNameDesciption = move.cargo_descriptor;
      fullNameDesciption =
      fullNameDesciption.length > 0
          ? `${fullNameDesciption}`
          :``;

      eventsEffect.push({
        id: move.id,
        description: `${fullNameDesciption}`,
        clientName:`${fullNameSplitted}`,
        startDate: startTime,
        endDate: stopTime,
        color: move.color,
        isOoMove:move.is_oo_move,
        move
      });
    });

    set_events(eventsEffect);
  }, []);

  function onDayPress(day) {
    set_initial_date(new Date(day.timestamp));
    dispatch(openMonthViewAction(!openMonthView));
  }

  function onDayLongPress(day) {
    set_initial_date(new Date(day.timestamp));
    dispatch(openMonthViewAction(!openMonthView));
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" translucent />
      {openMonthView && (
        <Calendar
          current={initial_date}
          onDayPress={day => onDayPress(day)}
          onDayLongPress={day => onDayLongPress(day)}
        />
      )}
      <WeekView
        events={events}
        selectedDate={initial_date}
        numberOfDays={7}
        onEventPress={event =>
          navigation.navigate("MoveDetail", {
            id: event.move.id,
            contractName: event.move.contract_name,
            color: event.move.color,
            clientName: event.move.move_contract_name,
            unconfirmed: event.move.unconfirmed,
            moveTime: event.move.move_record_date[0].move_time,
            received: event.move.received,
            stage: event.move.stage,
            subStage: event.move.sub_stage,
            isStart: event.move.is_start_app,
            isStop: event.move.is_stop_app,
            invoiceSent: event.move.invoice_sent,
            invoiceAccepted: event.move.invoice_accepted,
            payment: event.move.payment,
            isOoMove: event.move.is_oo_move,
            refresh: () => dispatch(bookedMovesAction(navigation.navigate))
          })
        }
        headerStyle={styles.headerStyle}
        formatDateHeader="MMM D"
        locale="en"
      />
    </View>
  );
}

ScheduleScreen.navigationOptions = () => ({
  headerShown: false
});

export default ScheduleScreen;
// export default withNavigationFocus(ScheduleScreen);
