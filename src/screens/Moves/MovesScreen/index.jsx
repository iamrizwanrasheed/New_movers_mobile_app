/* eslint-disable react/destructuring-assignment */
import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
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
  StatusBar,
  AsyncStorage
} from "react-native";

// import differenceInHours from "date-fns/differenceInHours";
// import addHours from "date-fns/addHours";
// import addMinutes from "date-fns/addMinutes";
// import subHours from "date-fns/subHours";
// import subMinutes from "date-fns/subMinutes";

import { withNavigationFocus } from "react-navigation";
import { changeProfileUserStatement } from "../../../actions/Statement/statementAction";
import {
  getFormattedDate,
  getCommaSeparatedValues
} from "../../../utils/helperFunction";
// import { scheduleAvailableAction } from "../../../actions/Schedule/scheduleActions";

import NoMoves from "./NoMoves";
import styles from "./stylesNative";

const robotoRegular = require("../../../assets/fonts/Roboto-Regular.ttf");
const robotoBold = require("../../../assets/fonts/Roboto-Bold.ttf");

function MovesScreen({ navigation, fetchMyMoves, isFocused, moves }) {
  const [fontLoaded, setFontLoaded] = useState(false);
  const { navigate } = navigation;

  const dispatch = useDispatch();

  async function loadFont() {
    await Font.loadAsync({
      "roboto-regular": robotoRegular,
      "roboto-bold": robotoBold
    });
    // Set fontLoaded to true when Fonts is loaded
    setFontLoaded(true);
  }

  async function getUserStatementHeader() {
    const profile = JSON.parse(await AsyncStorage.getItem("user"));
    dispatch(
      changeProfileUserStatement({
        name: profile.name,
        image: profile.avatar
          ? `https://oomovers.bookamove.com/${profile.avatar.url}`
          : ""
      })
    );
  }

  useEffect(() => {
    loadFont();
    // Fetch moves from action, dispatching Actions
    fetchMyMoves(navigate);
    getUserStatementHeader();
    // dispatch(scheduleAvailableAction());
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
      <StatusBar barStyle="default" />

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
