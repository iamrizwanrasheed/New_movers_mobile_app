/* eslint-disable camelcase */
import React, { useState, useEffect } from "react";
import { StyleSheet } from "react-native";
import { View } from "native-base"; // Body, Text, Button, Icon
import { withNavigationFocus } from "react-navigation";
import { Calendar } from "react-native-calendars";
import WeekView from "../../../components/Schedule/WeekView/WeekView";
// import WeekView from "../../../components/Schedule/WeekView/WeekViewTest";

// const app = require("../../../app.json");

function ScheduleScreen({
  dispatch,
  fetchMyMoves,
  navigation,
  moves,
  openMonthView,
  openMonthViewAction,
  isFocused
}) {
  const [events_state, set_events_state] = useState([]);
  // const [monthViewIsExpanded_state, set_monthViewIsExpanded_state] = useState(
  //   false
  // );
  const [initialDate_state, set_initialDate_state] = useState(new Date());

  useEffect(() => {
    dispatch(fetchMyMoves(navigation.navigate));
  }, [isFocused]);

  // async componentDidMount() {
  //   // this.props.navigation.setParams({ openMonthView: this.openMonthView });
  //   this.props.fetchMyMoves(this.props.navigation.navigate);
  // }

  useEffect(() => {
    const events = [];
    moves.data.forEach(move => {
      const estimationTimeSplitted = move.estimation_time.split(":");
      const estimationTimeHours = estimationTimeSplitted[0];
      const estimationTimeMinutes = estimationTimeSplitted[1];
      const moveTime = new Date(move.move_time);
      moveTime.setHours(
        moveTime.getHours() + parseInt(estimationTimeHours || 0)
      );
      moveTime.setMinutes(
        moveTime.getMinutes() + parseInt(estimationTimeMinutes || 0)
      );

      // Remove timezone from date string
      let startTime = new Date(move.move_time);
      const dTimezone = new Date();
      const offset = dTimezone.getTimezoneOffset() / 60;
      const dateStart = new Date(Date.parse(startTime));
      dateStart.setHours(dateStart.getHours() + offset);
      startTime = dateStart;

      let stopTime = moveTime;
      // var dTimezone = new Date();
      // let offset = dTimezone.getTimezoneOffset() / 60;
      const date = new Date(Date.parse(stopTime));
      date.setHours(date.getHours() + offset);
      stopTime = date;

      let fullNameSplitted = move.client_name.split(" ");
      fullNameSplitted =
        fullNameSplitted.length > 1
          ? `${fullNameSplitted[0]} ${fullNameSplitted[1][0]}.`
          : fullNameSplitted[0];

      events.push({
        id: move.id,
        description: `${fullNameSplitted} - \n ${move.cargo_descriptor}`,
        startDate: startTime,
        endDate: stopTime,
        color: move.color,
        move
      });
    });

    set_events_state(events);
  }, []);

  // openMonthView = () => {
  //   this.setState({ monthViewIsExpanded: !this.state.monthViewIsExpanded });
  // };

  function onDayPress(day) {
    set_initialDate_state(new Date(day.timestamp));
    dispatch(openMonthViewAction(!openMonthView));
  }

  function onDayLongPress(day) {
    set_initialDate_state(new Date(day.timestamp));
    dispatch(openMonthViewAction(!openMonthView));
  }

  // render() {
  //   const { events, initialDate } = this.state;
  //   const {
  //     openMonthView: { openMonthView }
  //   } = this.props;

  return (
    <View style={styles.container}>
      {openMonthView && (
        <Calendar
          current={initialDate_state}
          onDayPress={day => onDayPress(day)}
          onDayLongPress={day => onDayLongPress(day)}
        />
      )}
      <WeekView
        events={events_state}
        selectedDate={initialDate_state}
        numberOfDays={7}
        onEventPress={event =>
          navigation.navigate("MoveDetail", {
            id: event.move.id,
            contractName: event.move.contract_name,
            color: event.move.color,
            clientName: event.move.client_name,
            unconfirmed: event.move.unconfirmed,
            moveTime: event.move.move_time,
            received: event.move.received,
            stage: event.move.stage,
            subStage: event.move.sub_stage,
            isStart: event.move.is_start_app,
            isStop: event.move.is_stop_app,
            invoiceSent: event.move.invoice_sent,
            invoiceAccepted: event.move.invoice_accepted,
            payment: event.move.payment,
            refresh: () => dispatch(fetchMyMoves(navigation.navigate))
          })
        }
        headerStyle={styles.headerStyle}
        formatDateHeader="MMM D"
        locale="en"
      />
    </View>
  );
  // }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFF"
  },
  headerStyle: {
    backgroundColor: "#EEE",
    color: "#444"
    // backgroundColor: '#4286f4',
  }
});

export default ScheduleScreen;
