/* eslint-disable react/destructuring-assignment */
import React, { useEffect, useState } from "react";
import { Ionicons, FontAwesome } from "@expo/vector-icons";
import * as Font from "expo-font";
import {
  Container,
  Body,
  Content,
  Text,
  Card,
  View,
  CardItem
} from "native-base";

import {
  TouchableOpacity,
  RefreshControl,
  Platform,
  StatusBar
} from "react-native";

// import differenceInHours from "date-fns/differenceInHours";
// import addHours from "date-fns/addHours";
// import addMinutes from "date-fns/addMinutes";
// import subHours from "date-fns/subHours";
// import subMinutes from "date-fns/subMinutes";

import { withNavigationFocus } from "react-navigation";
import {
  getFormattedDate,
  getCommaSeparatedValues
} from "../../../utils/helperFunction";

import NoMoves from "./NoMoves";
import styles from "./stylesNative";

const robotoRegular = require("../../../assets/fonts/Roboto-Regular.ttf");
const robotoBold = require("../../../assets/fonts/Roboto-Bold.ttf");

function MovesScreen({ navigation, fetchMyMoves, isFocused, moves }) {
  const [fontLoaded, setFontLoaded] = useState(false);
  const { navigate } = navigation;

  // const timeToDecimal = t => {
  //   const arr = t.split(":");
  //   const dec = parseInt((arr[1] / 6) * 10, 10);

  //   const hourDec = parseInt(arr[0], 10);
  //   const minDec = (dec < 10 ? "0" : "") + dec;

  //   return parseFloat(`${hourDec}.${minDec}`);
  // };

  // function addTimes(
  //   breakTime,
  //   travelTime,
  //   estimatedWorkTime,
  //   minimumTotalTime,
  //   timeDiff
  // ) {
  //   const [hourBreakTime, minutesBreakTime] = breakTime.split(":");
  //   const [hourTravelTime, minutesTravelTime] = travelTime.split(":");
  //   const [
  //     hourEstimatedWorkTime,
  //     minutesEstimatedWorkTime
  //   ] = estimatedWorkTime.split(":");
  //   const [
  //     hourMinimumTotalTime,
  //     minutesMinimumTotalTime
  //   ] = minimumTotalTime.split(":");

  //   const [hourTimeDiff, minutesTimeDiff] = "18:03".split(":");

  //   // this date is only used to add the hours

  //   let dateBreakTime = new Date(2014, 6, 10, hourBreakTime, minutesBreakTime);
  //   let dateTravelTime = new Date(
  //     2014,
  //     6,
  //     10,
  //     hourTravelTime,
  //     minutesTravelTime
  //   );

  //   let dateEstimatedWorkTime = new Date(
  //     2014,
  //     6,
  //     10,
  //     hourEstimatedWorkTime,
  //     minutesEstimatedWorkTime
  //   );

  //   let dateMinimumTotalTime = new Date(
  //     2014,
  //     6,
  //     10,
  //     hourMinimumTotalTime,
  //     minutesMinimumTotalTime
  //   );

  //   console.log(hourTimeDiff, minutesTimeDiff);

  //   let dateTimeDiff = new Date(2014, 6, 10, hourTimeDiff, minutesTimeDiff);
  //   console.log(dateTimeDiff);

  //   function z(n) {
  //     return (n < 10 ? "0" : "") + n;
  //   }

  //   const breakTimeLocal = timeToDecimal(breakTime);
  //   const travelTimeLocal = timeToDecimal(travelTime);
  //   const estimatedWorkTimeLocal = timeToDecimal(estimatedWorkTime);
  //   const minimumTotalTimeLocal = timeToDecimal(minimumTotalTime);

  //   let totalHours = 0;
  //   let totalHoursTest = new Date();
  //   // Start or stop is not set, or stop is less than start
  //   if (timeDiff <= 0) {
  //     totalHoursTest = subHours(dateEstimatedWorkTime, hourBreakTime);
  //     totalHoursTest = subMinutes(totalHoursTest, minutesBreakTime);

  //     totalHoursTest = addHours(totalHoursTest, hourTravelTime);
  //     totalHoursTest = addMinutes(totalHoursTest, minutesTravelTime);

  //     totalHours = estimatedWorkTimeLocal - breakTimeLocal + travelTimeLocal;
  //   }

  //   if (timeDiff > 0) {
  //     totalHoursTest = subHours(dateTimeDiff, hourBreakTime);
  //     totalHoursTest = subMinutes(totalHoursTest, minutesBreakTime);

  //     totalHoursTest = addHours(totalHoursTest, hourTravelTime);
  //     totalHoursTest = addMinutes(totalHoursTest, minutesTravelTime);

  //     totalHours = timeDiff - breakTimeLocal + travelTimeLocal;
  //   }

  //   // console.log("total hours", totalHours);
  //   totalHoursTest = `${totalHoursTest.getHours()}:${totalHoursTest.getMinutes()}`;

  //   totalHours =
  //     totalHours >= minimumTotalTimeLocal ? totalHours : minimumTotalTimeLocal;

  //   // console.log("total hours", totalHours);
  //   if (totalHours < 0.0) {
  //     Toast.show({
  //       text: "The total hours is negative.",
  //       duration: 5000,
  //       type: "error"
  //     });
  //     totalHours = 0.0;
  //   }

  //   return totalHours;
  // }

  // function excecutePlease() {
  //   const result = addTimes(
  //     "0:00", // breakTime
  //     "2:02", // travelTime
  //     "1:00", // estimatedWorkTime
  //     "0:00", // minimumTotalTime
  //     "18.03" // timeDiff
  //   );

  //   console.log(result);
  // }

  async function loadFont() {
    await Font.loadAsync({
      "roboto-regular": robotoRegular,
      "roboto-bold": robotoBold
    });
    // Set fontLoaded to true when Fonts is loaded
    setFontLoaded(true);
  }

  useEffect(() => {
    loadFont();
    // Fetch moves from action, dispatching Actions
    fetchMyMoves(navigate);
  }, []);

  useEffect(() => {
    if (isFocused) {
      fetchMyMoves(navigate);
    }
  }, [isFocused]);

  /**
   * This function return 'for over 24 hours' if the diff between Today and moveTime
   * is greater than 24 hour
   * @param {*} moveTime
   */
  function isGreaterThan24Hours(moveTime) {
    const now = new Date();
    const mtime = new Date(moveTime);
    const diff = (now - mtime) / 1000 / 60 / 60;
    if (diff >= 24) {
      return "for over 24 hours";
    }
    return null;
  }

  function refreshControl() {
    return (
      <RefreshControl
        refreshing={moves.isFetching}
        onRefresh={() => fetchMyMoves(navigate)}
      />
    );
  }

  return (
    <Container style={{ backgroundColor: "#fff" }}>
      <StatusBar
        barStyle={Platform.OS === "ios" ? "default" : "dark-content"}
      />
      {/* <TouchableOpacity onPress={excecutePlease}>
        <Text>Press me</Text>
      </TouchableOpacity> */}

      <Content padder refreshControl={refreshControl()}>
        {moves.data && !moves.isFetching && moves.data.length === 0 && (
          <NoMoves />
        )}

        {moves.data &&
          !moves.isFetching &&
          moves.data.length > 0 &&
          fontLoaded &&
          moves.data.map(move => (
            <View
              key={move.id}
              style={{
                borderColor: "#ccc",
                borderRadius: 8,
                borderWidth: 1,
                marginBottom: 16,
                overflow: "hidden"
              }}
            >
              <TouchableOpacity
                onPress={() =>
                  navigate("MoveDetail", {
                    id: move.id,
                    contractName: move.contract_name,
                    color: move.color,
                    clientName: move.client_name,
                    unconfirmed: move.unconfirmed,
                    moveTime: move.move_time,
                    received: move.received,
                    stage: move.stage,
                    subStage: move.sub_stage,
                    isStart: move.is_start_app,
                    isStop: move.is_stop_app,
                    invoiceSent: move.invoice_sent,
                    invoiceAccepted: move.invoice_accepted,
                    payment: move.payment
                  })
                }
              >
                <Card pointerEvents="none" button style={styles.cardList}>
                  <CardItem
                    header
                    style={[
                      Platform.OS === "ios"
                        ? styles.cardItemIOS
                        : styles.cardItemAndroid,
                      { backgroundColor: move.color }
                    ]}
                  >
                    <Text style={styles.cardHeaderText}>
                      {`${getFormattedDate(move.move_time)} · ${
                        move.client_name
                      }`}
                    </Text>
                  </CardItem>

                  <CardItem style={styles.cartListContent}>
                    <Body>
                      {move.unconfirmed ? (
                        <Text style={styles.cardConfirmationText}>
                          <FontAwesome
                            name="exclamation-triangle"
                            size={12}
                            color="#e74c3c"
                          />
                          {` Unconfirmed by ${move.unconfirmed}`}
                          {isGreaterThan24Hours(move.book_date)}
                        </Text>
                      ) : null}

                      <Text style={styles.cardBasicInfo}>
                        {`${move.truck_name} ${
                          move.minimum_time !== ""
                            ? `${move.minimum_time} hours`
                            : " "
                        }`}
                      </Text>
                      {move.driver || move.mover_2_name || move.mover_3_name ? (
                        <Text style={styles.cardCollaborators}>
                          {getCommaSeparatedValues(
                            move.lead_name,
                            move.mover_2_name,
                            move.mover_3_name
                          )}
                        </Text>
                      ) : null}

                      {move.move_type_alert_id ||
                      move.move_source_alert_id ||
                      move.cargo_alert_id ||
                      move.contract_stage_alert_id ||
                      move.start_access_alert_id ||
                      move.stop_access_alert_id ||
                      move.equipment_alert_id ||
                      move.time_alert_id ||
                      move.payment_alert_id ? (
                        <Text style={styles.cardFooterText}>
                          <Ionicons name="md-alert" size={15} color="#F44336" />
                          {getCommaSeparatedValues(
                            move.move_type_alert_id,
                            move.move_source_alert_id,
                            move.cargo_alert_id,
                            move.contract_stage_alert_id,
                            move.start_access_alert_id,
                            move.stop_access_alert_id,
                            move.equipment_alert_id,
                            move.time_alert_id,
                            move.payment_alert_id
                          )}
                        </Text>
                      ) : null}
                    </Body>
                  </CardItem>
                </Card>
              </TouchableOpacity>
            </View>
          ))}
      </Content>
    </Container>
  );
}

MovesScreen.navigationOptions = () => ({
  headerShown: false
});

export default withNavigationFocus(MovesScreen);
