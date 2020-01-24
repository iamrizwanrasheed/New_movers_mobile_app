import React, { Component } from "react";
import { StyleSheet } from "react-native";
import { View } from "native-base"; // Body, Text, Button, Icon
import { withNavigationFocus } from "react-navigation";
import { Calendar } from "react-native-calendars";
import WeekView from "../../components/Schedule/WeekView/WeekView";

// const app = require("../../../app.json");

class ScheduleScreen extends Component {
  static navigationOptions = ({ navigation }) => ({
    headerShown: false
  });
  //   headerTitle: () => (
  //     <Body>
  //       <Text
  //         style={{
  //           fontSize: 20,
  //           color: "gray",
  //           fontWeight: "bold",
  //           marginLeft: 10,
  //           alignSelf: "flex-start"
  //         }}
  //       >
  //         Schedule
  //       </Text>
  //     </Body>
  //   ),
  //   headerLeft: () => (
  //     <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
  //       <Button transparent onPress={() => navigation.openDrawer()}>
  //         <Icon name="md-menu" size={26} style={{ color: "gray" }} />
  //       </Button>
  //     </View>
  //   ),
  //   headerRight: () => (
  //     <View>
  //       <Button
  //         transparent
  //         onPress={() => navigation.state.params.openMonthView()}
  //       >
  //         <Icon name="md-calendar" style={{ color: "gray", fontSize: 25 }} />
  //       </Button>
  //     </View>
  //   )
  // });

  constructor(props) {
    super(props);
    this.state = {
      events: [],
      monthViewIsExpanded: false,
      initialDate: new Date()
    };
  }

  componentDidUpdate(prevProps) {
    if (prevProps.isFocused !== this.props.isFocused) {
      if (this.props.isFocused) {
        this.props.fetchMyMoves(this.props.navigation.navigate);
      }
    }
  }

  async componentDidMount() {
    this.props.navigation.setParams({ openMonthView: this.openMonthView });
    this.props.fetchMyMoves(this.props.navigation.navigate);
  }

  static getDerivedStateFromProps(props, state) {
    const events = [];
    props.moves.data.forEach(move => {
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
      var dTimezone = new Date();
      var offset = dTimezone.getTimezoneOffset() / 60;
      var date = new Date(Date.parse(startTime));
      date.setHours(date.getHours() + offset);
      startTime = date;

      let stopTime = moveTime;
      var dTimezone = new Date();
      var offset = dTimezone.getTimezoneOffset() / 60;
      var date = new Date(Date.parse(stopTime));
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
    return { events };
  }

  openMonthView = () => {
    this.setState({ monthViewIsExpanded: !this.state.monthViewIsExpanded });
  };

  render() {
    const { events, monthViewIsExpanded, initialDate } = this.state;

    return (
      <View style={styles.container}>
        {monthViewIsExpanded && (
          <Calendar
            current={initialDate}
            onDayPress={day => {
              this.setState({ initialDate: new Date(day.timestamp) });
            }}
            onDayLongPress={day => {
              this.setState({ initialDate: new Date(day.timestamp) });
            }}
          />
        )}
        <WeekView
          events={events}
          selectedDate={initialDate}
          numberOfDays={7}
          onEventPress={event =>
            this.props.navigation.navigate("MoveDetail", {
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
              refresh: () =>
                this.props.fetchMyMoves(this.props.navigation.navigate)
            })
          }
          headerStyle={styles.headerStyle}
          formatDateHeader="MMM D"
          locale="en"
        />
      </View>
    );
  }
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

export default withNavigationFocus(ScheduleScreen);
