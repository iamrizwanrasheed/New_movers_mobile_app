/* eslint-disable radix */
/* eslint-disable no-nested-ternary */
import React from "react";
import { Text, View } from "native-base";
import { FontAwesome } from "@expo/vector-icons";
import { TouchableOpacity } from "react-native";

import styles from "./stylesNative";
import {Colors} from '../../../constants/colors.js';

import {
  getFormattedDateMoves,
  getFormattedClientName,
  getDateForLeadMove,
  getTimeForLeadMoves
} from "../../../utils/helperFunction";

function Cards({ move, navigation, navigate, route, staffAndMovers }) {
  let colorMoveTypeAlert = "#aaaaaa";
  let colorMoveSourceAlert = "#aaaaaa";
  let colorCargoAlert = "#aaaaaa";
  let colorContractStageAlert = "#aaaaaa";
  let colorStartAccessAlert = "#aaaaaa";
  let colorEquipmentAlert = "#aaaaaa";
  let colorTimeAlert = "#aaaaaa";
  let colorPaymentAlert = "#aaaaaa";
  let colorStartCityAccessAlert = "#aaaaaa";

  if (move.move_type_alert_importance === "text_success") {
    colorMoveTypeAlert = "#27ae60";
  } else if (move.move_type_alert_importance === "text_warning") {
    colorMoveTypeAlert = "#f1c40f";
  } else if (move.move_type_alert_importance === "text_danger") {
    colorMoveTypeAlert = "#e74c3c";
  }

  if (move.move_source_alert_importance === "text_success") {
    colorMoveSourceAlert = "#27ae60";
  } else if (move.move_source_alert_importance === "text_warning") {
    colorMoveSourceAlert = "#f1c40f";
  } else if (move.move_source_alert_importance === "text_danger") {
    colorMoveSourceAlert = "#e74c3c";
  }

  if (move.cargo_alert_importance === "text_success") {
    colorCargoAlert = "#27ae60";
  } else if (move.cargo_alert_importance === "text_warning") {
    colorCargoAlert = "#f1c40f";
  } else if (move.cargo_alert_importance === "text_danger") {
    colorCargoAlert = "#e74c3c";
  }

  if (move.contract_stage_alert_importance === "text_success") {
    colorContractStageAlert = "#27ae60";
  } else if (move.contract_stage_alert_importance === "text_warning") {
    colorContractStageAlert = "#f1c40f";
  } else if (move.contract_stage_alert_importance === "text_danger") {
    colorContractStageAlert = "#e74c3c";
  }

  if (move.start_access_alert_importance === "text_success") {
    colorStartAccessAlert = "#27ae60";
  } else if (move.start_access_alert_importance === "text_warning") {
    colorStartAccessAlert = "#f1c40f";
  } else if (move.start_access_alert_importance === "text_danger") {
    colorStartAccessAlert = "#e74c3c";
  }
  if (move.start_city_access_alert_importance === "text_success") {
    colorStartCityAccessAlert = "#27ae60";
  } else if (move.start_city_access_alert_importance === "text_warning") {
    colorStartCityAccessAlert = "#f1c40f";
  } else if (move.start_city_access_alert_importance === "text_danger") {
    colorStartCityAccessAlert = "#e74c3c";
  }

  if (move.move_record_truck.equipment_alert_importance === "text_success") {
    colorEquipmentAlert = "#27ae60";
  } else if (move.move_record_truck.equipment_alert_importance === "text_warning") {
    colorEquipmentAlert = "#f1c40f";
  } else if (move.move_record_truck.equipment_alert_importance === "text_danger") {
    colorEquipmentAlert = "#e74c3c";
  }

  if (move.move_record_date[0].time_alert_importance === "text_success") {
    colorTimeAlert = "#27ae60";
  } else if (move.move_record_date[0].time_alert_importance === "text_warning") {
    colorTimeAlert = "#f1c40f";
  } else if (move.move_record_date[0].time_alert_importance === "text_danger") {
    colorTimeAlert = "#e74c3c";
  }

  if (move.move_record_payment?.payment_alert_importance === "text_success") {
    colorPaymentAlert = "#27ae60";
  } else if (move.move_record_payment?.payment_alert_importance === "text_warning") {
    colorPaymentAlert = "#f1c40f";
  } else if (move.move_record_payment?.payment_alert_importance === "text_danger") {
    colorPaymentAlert = "#e74c3c";
  }

  function showTextRight(routeName, valueForShow, isDue = false) {
    // in LEADS move.move_time
    // if (routeName === "LEADS") {
    //   return getFormattedDateMoves(valueForShow);
    // }

    // in BOOKED  move.truck_name
    if (routeName === "BOOKED") {
      if (valueForShow.length > 17) {
        return `${valueForShow.slice(0, 17)}...`;
      }
      return valueForShow;
    }

    // in COMPLETE is move.total_cost
    if (routeName === "COMPLETE") {

    return `${isDue ? "Due: " : ""}${valueForShow}`;
    }
  }

  let membersForBooked = "";

  if (route?.name === "BOOKED" && staffAndMovers) {
    staffAndMovers.forEach((member, index) => {
      if (index === 0) {
        [membersForBooked] = member;
      } else {
        membersForBooked = `${membersForBooked}, ${member[0]}`;
      }
    });
  }

  const userNameDisplay = name => {
    if (!name) return "";
    let names = name.split(" ");
    return [names[0], names[names.length - 1][0]].join(" ");
  };

  const showCrewNames = () => {
    const crewNamesList = [
      move.lead_name,
      move.mover_2_name,
      move.mover_3_name,
      move.mover_4_name,
      move.mover_5_name,
      move.mover_6_name
    ];
    let crewNames = "";

    crewNamesList.map(name => {
      if (crewNames != "" && name) crewNames += ", ";
      crewNames += userNameDisplay(name);
    });

    return crewNames;
  };
  const ChangeAmount=(num) => {
    // if(num =="0.0"){
    //   return num
    // }
   return parseFloat(num).toFixed(2)
  }
  console.log("rendering list");
  return (
    <View
      style={{
        minHeight: 56,
        justifyContent: "center",
        backgroundColor: Colors.blue1,
        borderRadius: 4,
        marginTop: 8,
        borderColor: Colors.blue2,
        borderWidth: 1,
      }}
    >
      <TouchableOpacity
        style={{ flexDirection: "row" }}
        onPress={() =>
          navigate("MoveDetail", {
            id: move.id,
            contractName: move.contract_name,
            color: move.color,
            clientName: move.move_contract_name,
            unconfirmed: move.unconfirmed,
            moveTime: move.move_record_date[0].move_time,
            received: move.received,
            stage: move.stage,
            subStage: move.sub_stage,
            isStart: move.is_start_app,
            isStop: move.is_stop_app,
            invoiceSent: move.invoice_sent,
            invoiceAccepted: move.invoice_accepted,
            payment: move.payment,
            isOoMove: move.is_oo_move
          })
        }
      >
        <View style={{ flex: 1 }}>
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between"
            }}
          >
            <View>
              <View style={styles.cardNameContainer}>
                <View style={{ flexDirection: "column", width: "40%" }}>
                  <Text numberOfLines={1} style={styles.cardTextName}>
                    {move.confirmed === 0 && route?.name !== "BOOKED" ? (
                      <FontAwesome
                        name="exclamation-triangle"
                        size={16}
                        style={{ color: Colors.redbam }}
                      />
                    ) : null}
                    {`${getFormattedClientName(
                      // (route?.name === "COMPLETE"
                        // ?
                         move.move_contract_name
                        //  : 
                        // route?.name === "LEADS"?
                        // move.move_contract_name
                        // : move.client_name) || ""
                    )}`}
                  </Text>
                  <Text style={styles.cardTextTime}>
                  {route?.name === "LEADS" ?
                  (`${getFormattedDateMoves(move.created_at)}`):
                  (`${getFormattedDateMoves(move.move_record_date[0].move_time)}`)}
                  </Text>
                </View>
            {route?.name === "LEADS" && (
              <View style={{width:"22%",justifyContent:'center'}}>
                <Text numberOfLines={1}>{move.move_subsource_id}</Text>
              </View>
            )}
            {route?.name === "LEADS" && (
              <View style={{width:"38%",justifyContent:'center'}}>
                <Text style={{textAlign:'right'}}>
                {`${getDateForLeadMove(move.move_record_date[0].move_date)}${getTimeForLeadMoves(move.move_record_date[0].move_time)}`}
                  </Text>
              </View>
            )}
              {route?.name === "BOOKED" && (
                <View
                  style={{
                    justifyContent: "center",
                    width: "50%",
                    paddingLeft: 10
                  }}
                >
                  <Text numberOfLines={1} ellipsizeMode="tail">
                    {showCrewNames()}
                  </Text>
                </View>
                )}
                {route?.name === "BOOKED" && (
                <View style={{width:"5%"}}>
                {move.is_oo_move && (
                  <View style={{ justifyContent: "center" }}>
                    <FontAwesome name="heart" size={14} color= {Colors.redoo} />
                  </View>
                )}
                </View>
                )}
                {route?.name === "COMPLETE" && (
                <View>
                 <Text
                   style={
                     route?.name === "COMPLETE" && (parseInt(move.balance_due) !== 0) && (move.balance_due !==null)
                       ? {
                           color: Colors.redbam,
                           fontWeight: "bold"
                         }
                       : {
                           color: Colors.blue6
                         }
                   }
                 >
                   {route?.name === "COMPLETE" &&
                    showTextRight(
                      route?.name,
                      (parseInt(move.balance_due) === 0) || (move.balance_due===null)
                        ? "$" + ChangeAmount(move.total_cost)
                        : `Due: $${ChangeAmount(move.balance_due)}`
                    )}
              </Text>
              </View>
              )}
              </View>

              <View
                style={{
                  flexDirection: "row",
                  marginTop: 0,
                  flexWrap: "wrap"
                }}
              >
                {move.unconfirmed.toLowerCase() == "company" ? (
                  <View style={styles.confirmContainer}>
                    <FontAwesome
                      name="exclamation-triangle"
                      size={14}
                      style={{
                        color: Colors.white,
                        marginLeft: 10,
                        marginRight: 10,
                        justifyContent: "center",
                        position: "absolute"
                      }}
                    />
                    <Text style={styles.confirmAlert}>Confirm Company</Text>
                  </View>
                ) : 
                move.current_user_assigned_to_move ? (
                  <View style={styles.confirmContainer}>
                    <FontAwesome
                      name="exclamation-triangle"
                      size={14}
                      style={{
                        color: Colors.white,
                        marginLeft: 10,
                        marginRight: 10,
                        justifyContent: "center",
                        position: "absolute"
                      }}
                    />
                    <Text style={styles.confirmAlert}>CONFIRM</Text>
                  </View>
                ) : null}

                {move.move_type_alert_id ? (
                  <View
                    style={{
                      ...styles.contentAlert,
                      borderColor: colorMoveTypeAlert,
                      borderWidth: 2
                    }}
                  >
                    <Text style={styles.textAlert}>
                      {move.move_type_alert_id}
                    </Text>
                  </View>
                ) : null}

                {move.move_source_alert_id ? (
                  <View
                    style={{
                      ...styles.contentAlert,
                      // backgroundColor: colorMoveSourceAlert
                      borderColor: colorMoveSourceAlert,
                      borderWidth: 2
                    }}
                  >
                    <Text style={styles.textAlert}>
                      {move.move_source_alert_id}
                    </Text>
                  </View>
                ) : null}
                {move.cargo_alert_id ? (
                  <View
                    style={{
                      ...styles.contentAlert,
                      // backgroundColor: colorCargoAlert
                      borderColor: colorCargoAlert,
                      borderWidth: 2
                    }}
                  >
                    <Text style={styles.textAlert}>{move.cargo_alert_id}</Text>
                  </View>
                ) : null}

                {move.contract_stage_alert_id ? (
                  <View
                    style={{
                      ...styles.contentAlert,
                      // backgroundColor: colorContractStageAlert
                      borderColor: colorContractStageAlert,
                      borderWidth: 2
                    }}
                  >
                    <Text style={styles.textAlert}>
                      {move.contract_stage_alert_id}
                    </Text>
                  </View>
                ) : null}

                {move.start_access_alert_id ? (
                  <View
                    style={{
                      ...styles.contentAlert,
                      borderColor: colorStartAccessAlert,
                      borderWidth: 2
                    }}
                  >
                    <Text style={styles.textAlert}>
                      {move.start_access_alert_id}
                    </Text>
                  </View>
                ) : null}
                {move.start_city_access_alert_id ? (
                  <View
                    style={{
                      ...styles.contentAlert,
                      borderColor: colorStartCityAccessAlert,
                      borderWidth: 2
                    }}
                  >
                    <Text style={styles.textAlert}>
                      {move.start_city_access_alert_id}
                    </Text>
                  </View>
                ) : null}

                {move.move_record_date[0].time_alert_id ? (
                  <View
                    style={{
                      ...styles.contentAlert,
                      // backgroundColor: colorTimeAlert
                      borderColor: colorTimeAlert,
                      borderWidth: 2
                    }}
                  >
                    <Text style={styles.textAlert}>{move.move_record_date[0].time_alert_id}</Text>
                  </View>
                ) : null}

                {move.move_record_truck.equipment_alert_id ? (
                  <View
                    style={{
                      ...styles.contentAlert,
                      // backgroundColor: colorEquipmentAlert
                      borderColor: colorEquipmentAlert,
                      borderWidth: 2
                    }}
                  >
                    <Text style={styles.textAlert}>
                      {move.move_record_truck.equipment_alert_id}
                    </Text>
                  </View>
                ) : null}

                {move.move_record_payment?.payment_alert_id ? (
                  <View
                    style={{
                      ...styles.contentAlert,
                      // backgroundColor: colorPaymentAlert
                      borderColor: colorPaymentAlert,
                      borderWidth: 2
                    }}
                  >
                    <Text style={styles.textAlert}>
                      {move.move_record_payment?.payment_alert_id}
                    </Text>
                  </View>
                ) : null}
              </View>
            </View>

            {/* {route?.name === "LEADS" && (
              <View>
                <Text>{move.move_subsource_id}</Text>
              </View>
            )} */}
            {/* <View>
              <Text
                style={
                  route?.name === "COMPLETE" && parseInt(move.balance_due) !== 0
                    ? {
                        color: "red",
                        fontWeight: "bold"
                      }
                    : {
                        color: "#444"
                      }
                }
              >
                {route?.name === "BOOKED"
                  ? showTextRight(route?.name, membersForBooked)
                  : showTextRight(
                      route?.name,
                      parseInt(move.balance_due) === 0
                        ? "$" + move.total_cost
                        : `Due: $${move.balance_due}`
                    )}
              </Text>
            </View> */}
          </View>

          <View
            style={{
              flex: 1,
              alignItems: "center",
              flexDirection: "row",
              flexWrap: "wrap"
              // marginTop: 5
            }}
          >
            {/* {route?.name === "BOOKED" ? null : (
              <View style={{ width: move.unconfirmed ? 100 : 0 }}>
                {move.unconfirmed ? (
                  <View
                    style={{
                      borderWidth: 2,
                      borderColor: "#e74c3c",
                      backgroundColor: "#e74c3c",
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
                        color: "#fff"
                      }}
                    >
                      <FontAwesome
                        name="exclamation-triangle"
                        size={14}
                        style={{ color: "#fff", marginRight: 5 }}
                      />
                      CONFIRM
                    </Text>
                  </View>
                ) : null}
              </View>
            )} */}
            {/* {route?.name === "BOOKED" ? null : (
              <TouchableOpacity
                style={{
                  marginRight: 10,
                  // marginTop: 5,
                  // flex: 1,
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
                      ...styles.contentAlert,
                      // backgroundColor: colorMoveTypeAlert,
                      borderColor: colorMoveTypeAlert,
                      borderWidth: 1
                    }}
                  >
                    <Text style={styles.textAlert}>
                      {move.move_type_alert_id}
                    </Text>
                  </View>
                ) : null}

                {move.move_source_alert_id ? (
                  <View
                    style={{
                      ...styles.contentAlert,
                      // backgroundColor: colorMoveSourceAlert
                      borderColor: colorMoveSourceAlert,
                      borderWidth: 1
                    }}
                  >
                    <Text style={styles.textAlert}>
                      {move.move_source_alert_id}
                    </Text>
                  </View>
                ) : null}
                {move.cargo_alert_id ? (
                  <View
                    style={{
                      ...styles.contentAlert,
                      // backgroundColor: colorCargoAlert
                      borderColor: colorCargoAlert,
                      borderWidth: 1
                    }}
                  >
                    <Text style={styles.textAlert}>{move.cargo_alert_id}</Text>
                  </View>
                ) : null}

                {move.contract_stage_alert_id ? (
                  <View
                    style={{
                      ...styles.contentAlert,
                      // backgroundColor: colorContractStageAlert
                      borderColor: colorContractStageAlert,
                      borderWidth: 1
                    }}
                  >
                    <Text style={styles.textAlert}>
                      {move.contract_stage_alert_id}
                    </Text>
                  </View>
                ) : null}

                {move.start_access_alert_id ? (
                  <View
                    style={{
                      ...styles.contentAlert,
                      // backgroundColor: colorStartAccessAlert
                      borderColor: colorStartAccessAlert,
                      borderWidth: 1
                    }}
                  >
                    <Text style={styles.textAlert}>
                      {move.start_access_alert_id}
                    </Text>
                  </View>
                ) : null}

                {move.equipment_alert_id ? (
                  <View
                    style={{
                      ...styles.contentAlert,
                      // backgroundColor: colorEquipmentAlert
                      borderColor: colorEquipmentAlert,
                      borderWidth: 1
                    }}
                  >
                    <Text style={styles.textAlert}>
                      {move.equipment_alert_id}
                    </Text>
                  </View>
                ) : null}

                {move.time_alert_id ? (
                  <View
                    style={{
                      ...styles.contentAlert,
                      // backgroundColor: colorTimeAlert
                      borderColor: colorTimeAlert,
                      borderWidth: 1
                    }}
                  >
                    <Text style={styles.textAlert}>{move.time_alert_id}</Text>
                  </View>
                ) : null}

                {move.payment_alert_id ? (
                  <View
                    style={{
                      ...styles.contentAlert,
                      // backgroundColor: colorPaymentAlert
                      borderColor: colorPaymentAlert,
                      borderWidth: 1
                    }}
                  >
                    <Text style={styles.textAlert}>
                      {move.payment_alert_id}
                    </Text>
                  </View>
                ) : null}
              </TouchableOpacity>
            )} */}
          </View>
        </View>
      </TouchableOpacity>
    </View>
  );
}

export default Cards;
