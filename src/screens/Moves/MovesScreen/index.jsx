/* eslint-disable react/destructuring-assignment */
import React, { useEffect, useState } from "react";
import * as Font from "expo-font";
import { Container, Content, Text, View } from "native-base";
import { FontAwesome } from "@expo/vector-icons";
import { useDispatch } from "react-redux";
import { TouchableOpacity, RefreshControl, StatusBar } from "react-native";
// import { withNavigationFocus } from "@react-navigation";
import { useNavigationState } from "@react-navigation/native";

import {
  getFormattedDateMoves,
  getFormattedClientName
} from "../../../utils/helperFunction";
import { scheduleAvailableAction } from "../../../actions/Schedule/scheduleActions";

import NoMoves from "./NoMoves";
import styles from "./stylesNative";

const robotoRegular = require("../../../assets/fonts/Roboto-Regular.ttf");
const robotoBold = require("../../../assets/fonts/Roboto-Bold.ttf");

function MovesScreen({ navigation, fetchMyMoves, isFocused, moves }) {
  const [fontLoaded, setFontLoaded] = useState(false);
  const { navigate } = navigation;
  const { routeNames, index: indexRouteName } = useNavigationState(
    state => state
  );

  const routeName = routeNames[indexRouteName];

  const dispatch = useDispatch();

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
    dispatch(scheduleAvailableAction());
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
  // function isGreaterThan24Hours(moveTime) {
  //   const now = new Date();
  //   const mtime = new Date(moveTime);
  //   const diff = (now - mtime) / 1000 / 60 / 60;
  //   if (diff >= 24) {
  //     return "for over 24 hours";
  //   }
  //   return null;
  // }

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
          moves.data.map(move => {
            let colorMoveTypeAlert = "#aaaaaa";
            let colorMoveSourceAlert = "#aaaaaa";
            let colorCargoAlert = "#aaaaaa";
            let colorContractStageAlert = "#aaaaaa";
            let colorStartAccessAlert = "#aaaaaa";
            let colorEquipmentAlert = "#aaaaaa";
            let colorTimeAlert = "#aaaaaa";
            let colorPaymentAlert = "#aaaaaa";

            if (move.move_type_alert_importance === "text_success") {
              colorMoveTypeAlert = "#27ae60";
            } else if (move.move_type_alert_importance === "text_warning") {
              colorMoveTypeAlert = "#f1c40f";
            } else if (move.move_type_alert_importance === "text_danger") {
              colorMoveTypeAlert = "#e74c3c";
            }

            if (move.move_source_alert_id === "text_success") {
              colorMoveSourceAlert = "#27ae60";
            } else if (move.move_source_alert_id === "text_warning") {
              colorMoveSourceAlert = "#f1c40f";
            } else if (move.move_source_alert_id === "text_danger") {
              colorMoveSourceAlert = "#e74c3c";
            }

            if (move.cargo_alert_id === "text_success") {
              colorCargoAlert = "#27ae60";
            } else if (move.cargo_alert_id === "text_warning") {
              colorCargoAlert = "#f1c40f";
            } else if (move.cargo_alert_id === "text_danger") {
              colorCargoAlert = "#e74c3c";
            }

            if (move.contract_stage_alert_id === "text_success") {
              colorContractStageAlert = "#27ae60";
            } else if (move.contract_stage_alert_id === "text_warning") {
              colorContractStageAlert = "#f1c40f";
            } else if (move.contract_stage_alert_id === "text_danger") {
              colorContractStageAlert = "#e74c3c";
            }

            if (move.start_access_alert_id === "text_success") {
              colorStartAccessAlert = "#27ae60";
            } else if (move.start_access_alert_id === "text_warning") {
              colorStartAccessAlert = "#f1c40f";
            } else if (move.start_access_alert_id === "text_danger") {
              colorStartAccessAlert = "#e74c3c";
            }

            if (move.equipment_alert_id === "text_success") {
              colorEquipmentAlert = "#27ae60";
            } else if (move.equipment_alert_id === "text_warning") {
              colorEquipmentAlert = "#f1c40f";
            } else if (move.equipment_alert_id === "text_danger") {
              colorEquipmentAlert = "#e74c3c";
            }

            if (move.time_alert_id === "text_success") {
              colorTimeAlert = "#27ae60";
            } else if (move.time_alert_id === "text_warning") {
              colorTimeAlert = "#f1c40f";
            } else if (move.time_alert_id === "text_danger") {
              colorTimeAlert = "#e74c3c";
            }

            if (move.payment_alert_id === "text_success") {
              colorPaymentAlert = "#27ae60";
            } else if (move.payment_alert_id === "text_warning") {
              colorPaymentAlert = "#f1c40f";
            } else if (move.payment_alert_id === "text_danger") {
              colorPaymentAlert = "#e74c3c";
            }

            return (
              <View
                key={move.id}
                style={{
                  paddingTop: routeName === "PastMoves" ? 20 : 20,
                  paddingBottom: routeName === "PastMoves" ? 20 : 15,
                  borderBottomColor: "#eeeeee",
                  borderBottomWidth: 1,
                  minHeight: 64,
                  justifyContent: "center"
                }}
              >
                <TouchableOpacity
                  style={{ flexDirection: "row" }}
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
                  <View style={{ flex: 1.2 }}>
                    <Text style={styles.cardTextTime}>
                      {`${getFormattedDateMoves(move.move_time)}`}
                    </Text>
                  </View>

                  <View style={{ flex: 1 }}>
                    <Text style={styles.cardTextName}>
                      {move.confirmed === 0 && routeName !== "PastMoves" ? (
                        <FontAwesome
                          name="exclamation-triangle"
                          size={16}
                          style={{ color: "#e74c3c" }}
                        />
                      ) : null}
                      {`${getFormattedClientName(move.client_name)}`}
                    </Text>
                  </View>

                  <View
                    style={{
                      flex: 1,
                      justifyContent: "center",
                      alignItems: "center"
                    }}
                  >
                    {routeName === "PastMoves" ? null : (
                      <View style={{ width: 100, marginTop: -5 }}>
                        {move.unconfirmed ? (
                          <View
                            style={{
                              borderWidth: 2,
                              borderColor: "#e74c3c",
                              borderRadius: 50,
                              height: 24,
                              alignItems: "center",
                              justifyContent: "center"
                            }}
                          >
                            <Text
                              style={{
                                textAlign: "center",
                                fontFamily: "OpenSans-bold",
                                fontSize: 12,
                                fontWeight: "600",
                                color: "#666666"
                              }}
                            >
                              <FontAwesome
                                name="exclamation-triangle"
                                size={14}
                                style={{ color: "#e74c3c" }}
                              />
                              CONFIRM
                            </Text>
                          </View>
                        ) : null}
                      </View>
                    )}
                  </View>
                </TouchableOpacity>

                {routeName === "PastMoves" ? null : (
                  <TouchableOpacity
                    style={{
                      marginLeft: 10,
                      marginRight: 10,
                      marginTop: 5,
                      flex: 1,
                      flexDirection: "row",
                      flexWrap: "wrap"
                    }}
                    onPress={() =>
                      navigation.navigate("Home", {
                        screen: "MoveDetail",
                        params: {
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
                        }
                      })
                    }
                  >
                    {move.move_type_alert_id ? (
                      <View
                        style={{
                          backgroundColor: colorMoveTypeAlert,
                          borderRadius: 50,
                          height: 24,
                          alignItems: "center",
                          justifyContent: "center",
                          paddingLeft: 10,
                          paddingRight: 10,
                          margin: 5
                        }}
                      >
                        <Text
                          style={{
                            color: "white",
                            textAlign: "center",
                            fontFamily: "OpenSans-bold",
                            fontSize: 12,
                            fontWeight: "600",
                            textTransform: "uppercase"
                          }}
                        >
                          {move.move_type_alert_id}
                        </Text>
                      </View>
                    ) : null}
                    {move.move_source_alert_id ? (
                      <View
                        style={{
                          backgroundColor: colorMoveSourceAlert,
                          borderRadius: 50,
                          height: 24,
                          alignItems: "center",
                          justifyContent: "center",
                          paddingLeft: 10,
                          paddingRight: 10,
                          margin: 5
                        }}
                      >
                        <Text
                          style={{
                            color: "white",
                            textAlign: "center",
                            fontFamily: "OpenSans-bold",
                            fontSize: 12,
                            fontWeight: "600",
                            textTransform: "uppercase"
                          }}
                        >
                          {move.move_source_alert_id}
                        </Text>
                      </View>
                    ) : null}
                    {move.cargo_alert_id ? (
                      <View
                        style={{
                          backgroundColor: colorCargoAlert,
                          borderRadius: 50,
                          height: 24,
                          alignItems: "center",
                          justifyContent: "center",
                          paddingLeft: 10,
                          paddingRight: 10,
                          margin: 5
                        }}
                      >
                        <Text
                          style={{
                            color: "white",
                            textAlign: "center",
                            fontFamily: "OpenSans-bold",
                            fontSize: 12,
                            fontWeight: "600",
                            textTransform: "uppercase"
                          }}
                        >
                          {move.cargo_alert_id}
                        </Text>
                      </View>
                    ) : null}
                    {move.contract_stage_alert_id ? (
                      <View
                        style={{
                          backgroundColor: colorContractStageAlert,
                          borderRadius: 50,
                          height: 24,
                          alignItems: "center",
                          justifyContent: "center",
                          paddingLeft: 10,
                          paddingRight: 10,
                          margin: 5
                        }}
                      >
                        <Text
                          style={{
                            color: "white",
                            textAlign: "center",
                            fontFamily: "OpenSans-bold",
                            fontSize: 12,
                            fontWeight: "600",
                            textTransform: "uppercase"
                          }}
                        >
                          {move.contract_stage_alert_id}
                        </Text>
                      </View>
                    ) : null}
                    {move.start_access_alert_id ? (
                      <View
                        style={{
                          backgroundColor: colorStartAccessAlert,
                          borderRadius: 50,
                          height: 24,
                          alignItems: "center",
                          justifyContent: "center",
                          paddingLeft: 10,
                          paddingRight: 10,
                          margin: 5
                        }}
                      >
                        <Text
                          style={{
                            color: "white",
                            textAlign: "center",
                            fontFamily: "OpenSans-bold",
                            fontSize: 12,
                            fontWeight: "600",
                            textTransform: "uppercase"
                          }}
                        >
                          {move.start_access_alert_id}
                        </Text>
                      </View>
                    ) : null}
                    {move.equipment_alert_id ? (
                      <View
                        style={{
                          backgroundColor: colorEquipmentAlert,
                          borderRadius: 50,
                          height: 24,
                          alignItems: "center",
                          justifyContent: "center",
                          paddingLeft: 10,
                          paddingRight: 10,
                          margin: 5
                        }}
                      >
                        <Text
                          style={{
                            color: "white",
                            textAlign: "center",
                            fontFamily: "OpenSans-bold",
                            fontSize: 12,
                            fontWeight: "600",
                            textTransform: "uppercase"
                          }}
                        >
                          {move.equipment_alert_id}
                        </Text>
                      </View>
                    ) : null}
                    {move.time_alert_id ? (
                      <View
                        style={{
                          backgroundColor: colorTimeAlert,
                          borderRadius: 50,
                          height: 24,
                          alignItems: "center",
                          justifyContent: "center",
                          paddingLeft: 10,
                          paddingRight: 10,
                          margin: 5
                        }}
                      >
                        <Text
                          style={{
                            color: "white",
                            textAlign: "center",
                            fontFamily: "OpenSans-bold",
                            fontSize: 12,
                            fontWeight: "600",
                            textTransform: "uppercase"
                          }}
                        >
                          {move.time_alert_id}
                        </Text>
                      </View>
                    ) : null}
                    {move.payment_alert_id ? (
                      <View
                        style={{
                          backgroundColor: colorPaymentAlert,
                          borderRadius: 50,
                          height: 24,
                          alignItems: "center",
                          justifyContent: "center",
                          paddingLeft: 10,
                          paddingRight: 10,
                          margin: 5
                        }}
                      >
                        <Text
                          style={{
                            color: "white",
                            textAlign: "center",
                            fontFamily: "OpenSans-bold",
                            fontSize: 12,
                            fontWeight: "600",
                            textTransform: "uppercase"
                          }}
                        >
                          {move.payment_alert_id}
                        </Text>
                      </View>
                    ) : null}
                  </TouchableOpacity>
                )}
              </View>
            );
          })}
      </Content>
    </Container>
  );
}

MovesScreen.navigationOptions = () => ({
  headerShown: false
});

export default MovesScreen;
// export default withNavigationFocus(MovesScreen);
