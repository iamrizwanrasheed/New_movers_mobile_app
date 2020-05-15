/* eslint-disable react/jsx-one-expression-per-line */
/* eslint-disable no-case-declarations */
/* eslint-disable camelcase */
import React, { useEffect, useState } from "react";
import * as Font from "expo-font";
import KeyboardSpacer from "react-native-keyboard-spacer";
import Modal from "react-native-modal";
import moment from "moment";
import SegmentedControlTab from "react-native-segmented-control-tab";
import Spinner from "react-native-loading-spinner-overlay";

import {
  ActivityIndicator,
  AsyncStorage,
  KeyboardAvoidingView,
  Platform,
  RefreshControl,
  StatusBar
} from "react-native";

import {
  Button,
  Container,
  Content,
  Fab,
  Root,
  Text,
  Toast,
  View
} from "native-base";

import { FontAwesome, FontAwesome5, Ionicons } from "@expo/vector-icons";
import { GiftedChat } from "react-native-gifted-chat";

import ExpandableCard from "../../../components/ExpandableCard";
import FabTimePicker from "../../../components/FabTimePicker";
import HowSection from "../../../components/How";
import MoneySection from "../../../components/Money/MoneySection/index";
import Review from "../../../components/Review";
import WhatSection from "../../../components/What";
import WhenSection from "../../../components/When";
import WhereSection from "../../../components/Where";
import WhoSection from "../../../components/Who/WhoSection";

import {
  getFormattedDate,
  getFormattedClientName,
  showAlert,
  round
} from "../../../utils/helperFunction";
import {
  updateMoveDetails,
  WhatRooms,
  movedetails,
  RoomDetails
} from "../../../api";

import onChangeTextHandler from "./ChangeTextHandler";
import onPressOk from "./OnPressOk";

import RenderBadge from "./Badge";
import RenderCompleteMoveModal from "./CompleteMoveModal";
import styles from "./stylesNative";

import {
  clearData,
  onSend,
  showCardExpand,
  submitWho,
  submitReview,
  submitWhat,
  submitWhen,
  submitHow,
  submitWhere,
  submitLoadingDetails,
  updateRooms
} from "./submitFunctions";

const robotoRegular = require("../../../assets/fonts/Roboto-Regular.ttf");
const robotoBold = require("../../../assets/fonts/Roboto-Bold.ttf");
const openSansRegular = require("../../../assets/fonts/OpenSans-Regular.ttf");
const openSansSemiBold = require("../../../assets/fonts/OpenSans-SemiBold.ttf");

function MoveDetailScreen(props) {
  const {
    move,
    navigation,
    getMoveDetails,
    updateCostsSelected,
    isFetching
  } = props;

  const [cardType, setCardType] = useState("");
  const [companyName, setStateCompanyName] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessage] = useState([
    {
      _id: 1,
      text: "Hello developer",
      createdAt: new Date(),
      user: {
        _id: 2,
        name: "React Native",
        avatar: "https://placeimg.com/140/140/any"
      }
    }
  ]);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [showSave, setShowSave] = useState(false);
  // Message to show on app
  const [stateAlert, setStateAlert] = useState("");
  // Complete modal values
  const [stateActionColor, setStateActionColor] = useState("");
  const [stateActionIcon, setStateActionIcon] = useState("");
  const [stateActionName, setStateActionName] = useState("");
  const [stateData, setStateData] = useState(move?.data || {});
  const [stateIsConfirm, setStateIsConfirm] = useState(false);
  const [stateIsCompleteMoveModal, setStateIsCompleteMoveModal] = useState(
    false
  );
  const [stateIsStartmove, setStateIsStartmove] = useState(false);
  const [statePaymentTypeSelected, setStatePaymentTypeSelected] = useState(
    null
  );
  const [statePaymentAmount, setStatePaymentAmount] = useState(0);
  const [stateReceiverSelected, setStateReceiverSelected] = useState(null);

  const [showContentHow, setShowContentHow] = useState("");
  const [showContentMoney, setShowContentMoney] = useState("");
  const [showContentWhat, setShowContentWhat] = useState("");
  const [showContentWhen, setShowContentWhen] = useState("");
  const [showContentWhere, setShowContentWhere] = useState("");
  const [showContentWho, setShowContentWho] = useState("");
  const [showContentReview, setShowContentReview] = useState("");
  const [showExpandHow, setShowExpandHow] = useState(true);
  const [showExpandMoney, setShowExpandMoney] = useState(true);
  const [showExpandWhat, setShowExpandWhat] = useState(true);
  const [showExpandWhen, setShowExpandWhen] = useState(true);
  const [showExpandWhere, setShowExpandWhere] = useState(true);
  const [showExpandWho, setShowExpandWho] = useState(true);
  const [showExpandReview, setShowExpandReview] = useState(true);

  const [timeout, set_timeout] = useState(0);

  const [whatRooms, setWhatRooms] = useState([]);
  const [whatRoomsList, setWhatRoomsList] = useState([]);
  const [whatSectionOnly, setWhatSectionOnly] = useState(false);

  async function company() {
    const companyNameLocal = await AsyncStorage.getItem("company");
    //  console.log(name);
    setStateCompanyName(companyNameLocal);
  }

  async function loadFont() {
    await Font.loadAsync({
      "roboto-regular": robotoRegular,
      "roboto-bold": robotoBold,
      "OpenSans-regular": openSansRegular,
      "OpenSans-bold": openSansSemiBold
    });
  }

  async function whatRoomsDeatils() {
    const token = await AsyncStorage.getItem("access_token");
    const companyNameLocal = await AsyncStorage.getItem("company");

    const moveId = props.navigation.getParam("id");
    const selectedRooms = [];

    WhatRooms(token, companyNameLocal, moveId).then(responseJson => {
      // console.log(responseJson.data, "HIroomstest");

      RoomDetails(token).then(response => {
        // console.log(response.data, "HIroomstest");

        let lengthofRooms = 0;
        response.data.forEach(element => {
          lengthofRooms += 1;
          const elementLocal = { ...element };

          if (responseJson.data[elementLocal.id]) {
            // console.log(responseJson.data[elementLocal.id][0].quantity, "testcount");
            elementLocal.alreadySelected = true;
            elementLocal.count = responseJson.data[elementLocal.id][0].quantity;
            elementLocal.selectedId = responseJson.data[elementLocal.id][0].id;
            selectedRooms.push(responseJson.data[elementLocal.id][0]);
            // whatRooms.push(responseJson.data[element.id]);
            setWhatRooms(selectedRooms);
            setWhatRoomsList(response.data);
          } else {
            elementLocal.alreadySelected = false;
            elementLocal.count = 0;
            setWhatRoomsList(response.data);
          }
          // console.log(response.data.length,'test',lengthofRooms);
          if (response.data.length === lengthofRooms) {
            setLoading(false);
            // SetWhatSectionOnly(false);
            // showCardexpand('what');
          }
        });
      });
      // console.log(responseJson.data[4], "hhh");
    });
  }

  async function moveRecordDetails() {
    setLoading(true);
    const moveRecordId = navigation.getParam("id");
    const token = await AsyncStorage.getItem("access_token");
    const companyNameLocal = await AsyncStorage.getItem("company");

    const { data } = await movedetails(token, companyNameLocal, moveRecordId);
    if (data) {
      setStateData(data);
      const { stage, sub_stage, color } = data;
      const { received } = data.move;

      let message;
      let actionColor;
      let actionName;
      let actionIcon;
      // Set the header bar color param to the current color returned from API
      navigation.setParams({ color });
      // Conditions checking stage, substage, received, invoice sent and invoice accepted
      if ((stage === "Book" || stage === null) && sub_stage === "Start") {
        // Move is Booked and is Started, extra check stage === null because some exceptions
        actionColor = "#ea4335";
        actionName = "stop";
        actionIcon = "stop";
      } else if ((stage === "Book" || stage === null) && sub_stage === "Stop") {
        actionColor = "#b8cc00";
        actionName = "sendInvoice";
        actionIcon = "money";
      } else if (
        (stage === "Book" || stage === null) &&
        !received &&
        sub_stage !== "Invoice"
      ) {
        // Move is Booked and need Confirm
        actionColor = "#34a853";
        actionName = "confirm";
        actionIcon = "check";
      } else if (
        (stage === "Book" || stage === null) &&
        received &&
        sub_stage !== "Invoice"
      ) {
        // Move is Booked and is confirmed
        actionColor = "#34a853";
        actionName = "start";
        actionIcon = "play";
      } else if (sub_stage === "Invoice") {
        actionColor = "#1e88e5";
        actionName = "submit";
        actionIcon = "share";
      }
      // Show Unconfirmed by message if "unconfirmed" property has values
      if (data.unconfirmed) {
        message = ` Unconfirmed by ${data.unconfirmed}`;
      }
      // Check for substage Payment and Post and overwrite all message built with the following
      if (sub_stage === "Payment") {
        message = "Unposted";
      }

      if (sub_stage === "Post") {
        message = "";
      }
      /* END Total cost and taxes calulation */
      setStateAlert(message);
      setStateActionColor(actionColor);
      setStateActionIcon(actionIcon);
      setStateActionName(actionName);
      setStateData(move.data || {});
    }
    setLoading(false);
  }

  useEffect(() => {
    const moveRecordId = navigation.getParam("id");
    navigation.setParams({
      getMoveDetails
    });

    loadFont();
    company();
    whatRoomsDeatils();
    moveRecordDetails();
    getMoveDetails(moveRecordId);
  }, []);

  useEffect(() => {
    if (!move.isFetching && stateData !== move.data) {
      // console.log(props.move.data); err here

      const { stage, sub_stage, color } = move.data;
      const { received } = move.data.move;

      let message;
      let actionColor;
      let actionName;
      let actionIcon;
      // Set the header bar color param to the current color returned from API
      navigation.setParams({ color });
      // Conditions checking stage, substage, received, invoice sent and invoice accepted
      if ((stage === "Book" || stage === null) && sub_stage === "Start") {
        // Move is Booked and is Started, extra check stage === null because some exceptions
        actionColor = "#ea4335";
        actionName = "stop";
        actionIcon = "stop";
      } else if ((stage === "Book" || stage === null) && sub_stage === "Stop") {
        actionColor = "#b8cc00";
        actionName = "sendInvoice";
        actionIcon = "money";
      } else if (
        (stage === "Book" || stage === null) &&
        !received &&
        sub_stage !== "Invoice"
      ) {
        // Move is Booked and need Confirm
        actionColor = "#34a853";
        actionName = "confirm";
        actionIcon = "check";
      } else if (
        (stage === "Book" || stage === null) &&
        received &&
        sub_stage !== "Invoice"
      ) {
        // Move is Booked and is confirmed
        actionColor = "#34a853";
        actionName = "start";
        actionIcon = "play";
      } else if (sub_stage === "Invoice") {
        actionColor = "#1e88e5";
        actionName = "submit";
        actionIcon = "share";
      }
      // Show Unconfirmed by message if "unconfirmed" property has values
      if (move.data.unconfirmed) {
        message = ` Unconfirmed by ${move.data.unconfirmed}`;
      }
      // Check for substage Payment and Post and overwrite all message built with the following
      if (sub_stage === "Payment") {
        message = "Unposted";
      }
      if (sub_stage === "Post") {
        message = "";
      }
      /* END Total cost and taxes calulation */
      setStateData(move.data || {});
      setStateAlert(message);
      setStateActionColor(actionColor);
      setStateActionIcon(actionIcon);
      setStateActionName(actionName);
    }
  }, [move]);

  function toggleCompleteModal() {
    setStateIsCompleteMoveModal(!stateIsCompleteMoveModal);
  }

  function acceptCompleteModal() {
    setTimeout(() => {
      onPressOk("complete", undefined, stateData, props, {
        paymentAmount: statePaymentAmount,
        receiverSelected: stateReceiverSelected,
        paymentTypeSelected: statePaymentAmount
      });
      toggleCompleteModal();
    }, 1500);
  }

  // alert Cancel click event
  function onPressCancel(action) {
    switch (action) {
      case "confirm":
        setStateIsConfirm(false);
        break;
      case "start":
        setStateIsStartmove(false);
        break;
      default:
    }
  }

  /**
   * Generic move handleclick,
   */
  function moveHandleClick(date, type, title, content) {
    setTimeout(() => {
      showAlert(
        () => onPressOk(type, date, stateData, props),
        undefined,
        title,
        content
      );
    }, 1000);
  }

  /**
   * Show confirm dialog for each action buttons
   */
  function confirmHandleClick() {
    const alertTitle = "Confirm this move?";
    const alertContent = "This will confirm that you have received this move.";
    showAlert(
      () => onPressOk("confirm", undefined, stateData, props),
      undefined,
      alertTitle,
      alertContent
    );
  }

  /**
   * Handle start, stop, break complete and confirm buttons
   * @param {*} actionName (start, stop, break, submit, confirm)
   * @param {*} time (hh:mm:ss format)
   */
  async function handleActionButton(actionName, time) {
    let alertTitle;
    let alertContent;

    switch (actionName) {
      case "min_total_time":
        alertTitle = "Update Minimum time for this move?";
        alertContent =
          "The value of the minimum time is used to estimate the cost of the move";
        moveHandleClick(time, "min_total_time", alertTitle, alertContent);
        break;
      case "estimated_work_time":
        alertTitle = "Update Estimated Work time for this move?";
        alertContent =
          "The value of the estimation time is used to estimate the cost of the move";
        moveHandleClick(time, "estimated_work_time", alertTitle, alertContent);
        break;
      case "start":
        alertTitle = "Start this move?";
        alertContent = "A start time will be recorded on the move contract.";
        moveHandleClick(time, "start", alertTitle, alertContent);
        break;
      case "stop":
        alertTitle = "Stop this move?";
        alertContent = "A stop time will be recorded on the move contract.";
        moveHandleClick(time, "stop", alertTitle, alertContent);
        break;
      case "break":
        alertTitle = "Update break time for this move?";
        alertContent = "A break time will be recorded on the move contract.";
        moveHandleClick(time, "break", alertTitle, alertContent);
        break;
      case "travel":
        alertTitle = "Update travel time for this move?";
        alertContent = "A Travel time will be recorded on the move contract.";
        moveHandleClick(time, "travel", alertTitle, alertContent);
        break;
      case "sendInvoice":
        alertTitle = "Send Invoice";
        alertContent = "Pay now mail will be sent to customer";
        moveHandleClick(time, "sendInvoice", alertTitle, alertContent);
        break;
      case "submit":
        // Get move record to check if move is completed or not
        const moveId = stateData.move.id;
        try {
          const token = await AsyncStorage.getItem("access_token");
          const companyNameLocal = await AsyncStorage.getItem("company");

          const response = await movedetails(token, companyNameLocal, moveId);

          if (response.status === "ok") {
            const { stage } = response.data;

            if (stage === "Complete") {
              Toast.show({
                text: "Move is already paid",
                duration: 3000,
                type: "error"
              });
              getMoveDetails(moveId);
            } else {
              toggleCompleteModal();
            }
          }
        } catch (err) {
          // console.log(err)
        }

        break;
      case "confirm":
        confirmHandleClick();
        break;
      default:
        break;
    }
  }

  function editShowSave(card, show, item) {
    console.log(card);
    setCardType(card);
    setShowSave(show);
    if (card === "who") {
      setStateData({ ...stateData, who: item });
    }
  }

  function renderAlerts(item, importance) {
    if (item !== "") {
      return RenderBadge(item, importance);
    }
    return null;
  }

  function handleSingleIndexSelect(index) {
    // handle tab selection for single Tab Selection SegmentedControlTab
    setSelectedIndex(index);
  }

  function refreshControl() {
    return (
      <RefreshControl
        refreshing={move.isFetching}
        // onRefresh={() => getMoveDetails(stateData.move.id)}
        onRefresh={() => moveRecordDetails()}
      />
    );
  }

  const isComplete = !!(stateData && stateData.stage === "Complete");

  return (
    <Root>
      <View
        style={{
          backgroundColor: "white",
          height: 45,
          zIndex: 99999,
          position: "absolute",
          width: "100%",
          overflow: "hidden"
        }}
      >
        <View
          style={{
            marginTop: -5,
            shadowColor: "#666666",
            shadowOffset: { width: 0, height: 1 },
            shadowOpacity: 0.8,
            shadowRadius: 4,
            elevation: 6,
            ...Platform.select({
              ios: {
                // backgroundColor: 'red',
              },
              android: {
                overflow: "hidden"
              }
            }),
            backgroundColor: "white"
          }}
        >
          <SegmentedControlTab
            values={["DETAILS", "CHAT"]}
            selectedIndex={selectedIndex}
            tabsContainerStyle={{
              height: 40,
              backgroundColor: "white",
              borderBottomColor: "white",
              borderColor: "white",
              borderWidth: 0
            }}
            tabStyle={{
              backgroundColor: "white",
              borderRadius: 0,
              borderColor: "white",
              borderWidth: 0
            }}
            onTabPress={handleSingleIndexSelect}
            borderRadius={0}
            activeTabStyle={{
              backgroundColor: "white",
              borderBottomWidth: 2,
              borderBottomColor: "#4285f4",
              borderBottomStyle: "ridge"
            }}
            activeTabTextStyle={{
              fontFamily: "OpenSans-bold",
              color: "#666666",
              fontWeight: "bold",
              opacity: 1
            }}
            tabTextStyle={{
              fontFamily: "OpenSans-bold",
              fontWeight: "bold",
              fontSize: 12,
              color: "#aaaaaa",
              opacity: 1
            }}
          />
        </View>
      </View>

      <StatusBar barStyle="default" />

      <KeyboardAvoidingView
        behavior="padding"
        style={styles.container}
        keyboardVerticalOffset={80}
      >
        {selectedIndex === 0 ? (
          <Container style={{ marginTop: 30 }}>
            {loading === true ? (
              <ActivityIndicator
                animating
                color="#000"
                size="large"
                style={{
                  backgroundColor: "transparent",
                  position: "absolute",
                  height: "100%",
                  width: "100%",
                  justifyContent: "center",
                  zIndex: 99999
                }}
              />
            ) : null}

            <Content padder refreshControl={refreshControl()}>
              {stateAlert ? (
                <Text style={styles.cardConfirmationText}>
                  <FontAwesome5
                    name="exclamation-triangle"
                    size={12}
                    color="#e74c3c"
                  />
                  {stateAlert}
                </Text>
              ) : null}

              {stateData.move ? (
                <View style={{ padding: 10 }}>
                  <Text
                    style={{
                      fontFamily: "OpenSans-bold",
                      textAlign: "left",
                      fontWeight: "600",
                      color: "#666666",
                      fontSize: 12
                    }}
                  >
                    {stateData.move.id}.{companyName}
                  </Text>
                </View>
              ) : null}

              {stateData && stateData.who ? (
                <ExpandableCard
                  cardType={cardType}
                  clearData={card =>
                    clearData(
                      card,
                      setShowContentHow,
                      setShowContentReview,
                      setShowContentMoney,
                      setShowContentWhat,
                      setShowContentWhen,
                      setShowContentWhere,
                      setShowContentWho
                    )
                  }
                  currentConteShow={showContentWho}
                  icon="user"
                  info={
                    stateData.who.name !== "" &&
                    stateData.permissions.can_view_customer_contact
                      ? stateData.who.name
                      : ""
                  }
                  move={stateData.move}
                  saveData={stateData.who}
                  showCardExpand={card =>
                    showCardExpand(
                      card,
                      setShowContentHow,
                      setShowContentWhat,
                      setShowContentWhen,
                      setShowContentWhere,
                      setShowContentWho,
                      setShowContentMoney,
                      setShowContentReview,
                      //
                      setShowExpandHow,
                      setShowExpandMoney,
                      setShowExpandWhat,
                      setShowExpandWhen,
                      setShowExpandWhere,
                      setShowExpandWho,
                      setShowExpandReview,
                      //
                      showExpandHow,
                      showExpandMoney,
                      showExpandWhat,
                      showExpandWhen,
                      showExpandWhere,
                      showExpandWho,
                      showExpandReview
                    )
                  }
                  showContent="who"
                  showExpandWho={showExpandWho}
                  showSaveWho={showSave}
                  submitData={submitWho}
                  title="Who"
                  // expandable={whoExpandable}
                  // changecard={changeExpanstion}
                >
                  <WhoSection
                    who={stateData.who}
                    move={stateData.move}
                    permissions={stateData.permissions}
                    editShowSave={editShowSave}
                  />
                  {renderAlerts(
                    stateData.who.move_type_alert,
                    stateData.who.move_type_alert_importance
                  )}
                  {renderAlerts(
                    stateData.who.move_source_alert,
                    stateData.who.move_source_alert_importance
                  )}
                </ExpandableCard>
              ) : null}

              {stateData.what && whatRoomsList.length > 0 ? (
                <ExpandableCard
                  cardType={cardType}
                  clearData={card =>
                    clearData(
                      card,
                      setShowContentHow,
                      setShowContentReview,
                      setShowContentMoney,
                      setShowContentWhat,
                      setShowContentWhen,
                      setShowContentWhere,
                      setShowContentWho
                    )
                  }
                  currentConteShow={showContentWhat}
                  icon="suitcase"
                  info={
                    (stateData.what.cargo_type !== ""
                      ? stateData.what.cargo_type
                      : "") +
                    (stateData.what.descriptor !== ""
                      ? ` | ${stateData.what.descriptor}`
                      : "")
                  }
                  move={stateData.move}
                  saveData={stateData.what}
                  showCardExpand={card =>
                    showCardExpand(
                      card,
                      setShowContentHow,
                      setShowContentWhat,
                      setShowContentWhen,
                      setShowContentWhere,
                      setShowContentWho,
                      setShowContentMoney,
                      setShowContentReview,
                      //
                      setShowExpandHow,
                      setShowExpandMoney,
                      setShowExpandWhat,
                      setShowExpandWhen,
                      setShowExpandWhere,
                      setShowExpandWho,
                      setShowExpandReview,
                      //
                      showExpandHow,
                      showExpandMoney,
                      showExpandWhat,
                      showExpandWhen,
                      showExpandWhere,
                      showExpandWho,
                      showExpandReview
                    )
                  }
                  showContent="what"
                  showExpandWhat={showExpandWhat}
                  showSaveWhat={showSave}
                  submitData={submitWhat}
                  title="What"
                  // expandable={whoExpandable}
                  // changecard={changeExpanstion}
                >
                  <WhatSection
                    what={stateData.what}
                    whatRoomslist={whatRooms}
                    allRoomsList={whatRoomsList}
                    updateRoom={updateRooms}
                    editShowSave={editShowSave}
                    // roomsopenCloseexpancard={roomsopenCloseexpancard}
                  />
                  {renderAlerts(
                    stateData.what.cargo_alert_id,
                    stateData.what.cargo_alert_importance
                  )}
                </ExpandableCard>
              ) : null}

              {stateData.where ? (
                <ExpandableCard
                  cardType={cardType}
                  clearData={card =>
                    clearData(
                      card,
                      setShowContentHow,
                      setShowContentReview,
                      setShowContentMoney,
                      setShowContentWhat,
                      setShowContentWhen,
                      setShowContentWhere,
                      setShowContentWho
                    )
                  }
                  currentConteShow={showContentWhere}
                  icon="location-arrow"
                  info={
                    (stateData.where.location_from.length > 0 &&
                    stateData.where.location_from[0].locale !== ""
                      ? stateData.where.location_from[0].locale
                      : "") +
                    (stateData.where.location_to.length > 0 &&
                    stateData.where.location_to[0].locale !== ""
                      ? ` | ${stateData.where.location_to[0].locale}`
                      : "")
                  }
                  move={stateData.move}
                  saveData={stateData.where}
                  showCardExpand={card =>
                    showCardExpand(
                      card,
                      setShowContentHow,
                      setShowContentWhat,
                      setShowContentWhen,
                      setShowContentWhere,
                      setShowContentWho,
                      setShowContentMoney,
                      setShowContentReview,
                      //
                      setShowExpandHow,
                      setShowExpandMoney,
                      setShowExpandWhat,
                      setShowExpandWhen,
                      setShowExpandWhere,
                      setShowExpandWho,
                      setShowExpandReview,
                      //
                      showExpandHow,
                      showExpandMoney,
                      showExpandWhat,
                      showExpandWhen,
                      showExpandWhere,
                      showExpandWho,
                      showExpandReview
                    )
                  }
                  showContent="where"
                  showExpandWhere={showExpandWhere}
                  showSaveWhere={showSave}
                  submitData={submitWhere}
                  title="Where"
                >
                  <WhereSection
                    where={stateData.where}
                    permissions={stateData.permissions}
                    loadingDetailsFunction={submitLoadingDetails}
                    editShowSave={editShowSave}
                  />
                  {stateData.where.location_from.map(where =>
                    renderAlerts(
                      where.access_alert_id,
                      where.access_alert_importance
                    )
                  )}
                  {stateData.where.location_to.map(where =>
                    renderAlerts(
                      where.access_alert_id,
                      where.access_alert_importance
                    )
                  )}
                </ExpandableCard>
              ) : null}

              {stateData.when && (
                <ExpandableCard
                  cardType={cardType}
                  clearData={card =>
                    clearData(
                      card,
                      setShowContentHow,
                      setShowContentReview,
                      setShowContentMoney,
                      setShowContentWhat,
                      setShowContentWhen,
                      setShowContentWhere,
                      setShowContentWho
                    )
                  }
                  currentConteShow={showContentWhen}
                  icon="clock"
                  info={
                    stateData.money.move_cost.minimum_time !== ""
                      ? `Est: ${stateData.money.move_cost.minimum_time}`
                      : ""
                  }
                  move={stateData.move}
                  saveData={stateData.when}
                  showCardExpand={card =>
                    showCardExpand(
                      card,
                      setShowContentHow,
                      setShowContentWhat,
                      setShowContentWhen,
                      setShowContentWhere,
                      setShowContentWho,
                      setShowContentMoney,
                      setShowContentReview,
                      //
                      setShowExpandHow,
                      setShowExpandMoney,
                      setShowExpandWhat,
                      setShowExpandWhen,
                      setShowExpandWhere,
                      setShowExpandWho,
                      setShowExpandReview,
                      //
                      showExpandHow,
                      showExpandMoney,
                      showExpandWhat,
                      showExpandWhen,
                      showExpandWhere,
                      showExpandWho,
                      showExpandReview
                    )
                  }
                  showContent="when"
                  showExpandWhen={showExpandWhen}
                  showSaveWhen={showSave}
                  submitData={submitWhen}
                  title="When"
                >
                  <WhenSection
                    when={stateData.when}
                    editShowSave={editShowSave}
                  />
                  {renderAlerts(
                    stateData.when.details.time_alert_id,
                    stateData.when.details.time_alert_importance
                  )}
                </ExpandableCard>
              )}

              {stateData.how && (
                <ExpandableCard
                  cardType={cardType}
                  clearData={card =>
                    clearData(
                      card,
                      setShowContentHow,
                      setShowContentReview,
                      setShowContentMoney,
                      setShowContentWhat,
                      setShowContentWhen,
                      setShowContentWhere,
                      setShowContentWho
                    )
                  }
                  currentConteShow={showContentHow}
                  icon="truck"
                  info={
                    (stateData &&
                    stateData.how &&
                    stateData.how.truck &&
                    stateData.how.truck.truck &&
                    stateData.how.truck.truck.description !== ""
                      ? stateData.how.truck.truck.description
                      : "") +
                    (stateData.how.truck.user
                      ? ` | ${stateData.how.truck.user.name}`
                      : "")
                  }
                  move={stateData.move}
                  saveData={stateData.how}
                  showCardExpand={card =>
                    showCardExpand(
                      card,
                      setShowContentHow,
                      setShowContentWhat,
                      setShowContentWhen,
                      setShowContentWhere,
                      setShowContentWho,
                      setShowContentMoney,
                      setShowContentReview,
                      //
                      setShowExpandHow,
                      setShowExpandMoney,
                      setShowExpandWhat,
                      setShowExpandWhen,
                      setShowExpandWhere,
                      setShowExpandWho,
                      setShowExpandReview,
                      //
                      showExpandHow,
                      showExpandMoney,
                      showExpandWhat,
                      showExpandWhen,
                      showExpandWhere,
                      showExpandWho,
                      showExpandReview
                    )
                  }
                  showContent="how"
                  showExpandHow={showExpandHow}
                  showSaveHow={showSave}
                  submitData={submitHow}
                  title="How"
                >
                  <HowSection
                    how={stateData.how}
                    calendar_truck_group_id={
                      stateData.where.location_from[0].calendar_truck_group_id
                    }
                    editShowSave={editShowSave}
                  />
                  {renderAlerts(
                    stateData.how.truck.equipment_alert_id,
                    stateData.how.equipment_alert_importance
                  )}
                </ExpandableCard>
              )}

              {stateData.money && stateData.permissions.can_view_money && (
                <ExpandableCard
                  clearData={card =>
                    clearData(
                      card,
                      setShowContentHow,
                      setShowContentReview,
                      setShowContentMoney,
                      setShowContentWhat,
                      setShowContentWhen,
                      setShowContentWhere,
                      setShowContentWho
                    )
                  }
                  currentConteShow={showContentMoney}
                  icon="dollar-sign"
                  info={`Balance Due: $${round(
                    parseFloat(stateData.move.balance_due || 0),
                    2
                  )}`}
                  move={stateData.move}
                  showCardExpand={card =>
                    showCardExpand(
                      card,
                      setShowContentHow,
                      setShowContentWhat,
                      setShowContentWhen,
                      setShowContentWhere,
                      setShowContentWho,
                      setShowContentMoney,
                      setShowContentReview,
                      //
                      setShowExpandHow,
                      setShowExpandMoney,
                      setShowExpandWhat,
                      setShowExpandWhen,
                      setShowExpandWhere,
                      setShowExpandWho,
                      setShowExpandReview,
                      //
                      showExpandHow,
                      showExpandMoney,
                      showExpandWhat,
                      showExpandWhen,
                      showExpandWhere,
                      showExpandWho,
                      showExpandReview
                    )
                  }
                  showContent="money"
                  showExpandMoney={showExpandMoney}
                  title="Money"
                >
                  <MoneySection
                    money={stateData.money}
                    move={stateData.move}
                    when={stateData.when}
                    where={stateData.where}
                    permissions={stateData.permissions}
                    provinceTaxes={stateData.province_taxes}
                    payment={stateData.payment}
                    actionName={stateActionName}
                    isComplete={isComplete}
                    handleActionButton={handleActionButton}
                    onChangeTextHandler={onChangeTextHandler}
                    actionsProps={props}
                    stateData={stateData}
                    timeout={timeout}
                    set_timeout={set_timeout}
                    updateCostsSelected={updateCostsSelected}
                  />
                </ExpandableCard>
              )}
              {stateData.move ? (
                <ExpandableCard
                  cardType={cardType}
                  clearData={card =>
                    clearData(
                      card,
                      setShowContentHow,
                      setShowContentReview,
                      setShowContentMoney,
                      setShowContentWhat,
                      setShowContentWhen,
                      setShowContentWhere,
                      setShowContentWho
                    )
                  }
                  currentConteShow={showContentReview}
                  icon="thumbs-up"
                  info=""
                  move={stateData.move}
                  saveData={stateData.move}
                  showCardExpand={card =>
                    showCardExpand(
                      card,
                      setShowContentHow,
                      setShowContentWhat,
                      setShowContentWhen,
                      setShowContentWhere,
                      setShowContentWho,
                      setShowContentMoney,
                      setShowContentReview,
                      //
                      setShowExpandHow,
                      setShowExpandMoney,
                      setShowExpandWhat,
                      setShowExpandWhen,
                      setShowExpandWhere,
                      setShowExpandWho,
                      setShowExpandReview,
                      //
                      showExpandHow,
                      showExpandMoney,
                      showExpandWhat,
                      showExpandWhen,
                      showExpandWhere,
                      showExpandWho,
                      showExpandReview
                    )
                  }
                  showContent="review"
                  showExpandReview={showExpandReview}
                  showSaveReview={showSave}
                  submitData={submitReview}
                  title="Review"
                >
                  <Review Review={stateData.move} editShowSave={editShowSave} />
                </ExpandableCard>
              ) : null}

              {/* Empty space to prevent overlap FAB button with the last card */}
              <View style={{ height: 100 }} />
              <Spinner
                visible={move.updating}
                textContent="Updating costs..."
                textStyle={styles.spinnerTextStyle}
              />

              {!move.isFetching && (
                <Modal
                  isVisible={stateIsCompleteMoveModal}
                  style={styles.modal}
                  onBackButtonPress={() => toggleCompleteModal()}
                  propagateSwipe
                >
                  <RenderCompleteMoveModal
                    isFetching={isFetching}
                    data={stateData}
                    receiverSelected={stateReceiverSelected}
                    paymentTypeSelected={statePaymentTypeSelected}
                    paymentAmount={statePaymentAmount}
                    setStateReceiverSelected={setStateReceiverSelected}
                    setStatePaymentTypeSelected={setStatePaymentTypeSelected}
                    setStatePaymentAmount={setStatePaymentAmount}
                    // setState={this.setState}
                    toggleCompleteModal={toggleCompleteModal}
                    acceptCompleteModal={acceptCompleteModal}
                  />
                </Modal>
              )}
            </Content>
          </Container>
        ) : (
          <View style={{ flex: 1 }}>
            <GiftedChat
              messages={messages}
              onSend={messagesSend => onSend(messagesSend)}
              user={{
                _id: 1
              }}
            />
            {Platform.OS === "android" ? <KeyboardSpacer /> : null}
          </View>
        )}

        {!move.isFetching &&
          stateData.permissions &&
          stateData.permissions.can_edit_my_moves &&
          (stateActionName === "start" || stateActionName === "stop") && (
            <FabTimePicker
              type={stateActionName}
              backgroundColor={stateActionColor}
              icon={stateActionIcon}
              handleActionButton={handleActionButton}
            />
          )}

        {!move.isFetching &&
        !isComplete &&
        (stateActionName === "confirm" ||
          (stateData.permissions &&
            stateData.permissions.can_edit_my_moves &&
            stateData.sub_stage !== "Payment" &&
            stateData.sub_stage !== "Post" &&
            stateActionName !== "start" &&
            stateActionName !== "stop")) ? (
          <View>
            <Fab
              active={false}
              direction="up"
              containerStyle={{}}
              style={{ backgroundColor: stateActionColor }}
              position="bottomRight"
              onPress={() => handleActionButton(stateActionName)}
            >
              <FontAwesome name={stateActionIcon || "spinner"} />
            </Fab>
          </View>
        ) : null}
      </KeyboardAvoidingView>
    </Root>
  );
}

MoveDetailScreen.navigationOptions = ({ navigation }) => ({
  headerTintColor: "#666",
  headerStyle: {
    backgroundColor: "white",
    elevation: 0, // remove shadow on Android
    shadowOpacity: 0, // remove shadow on iOS,
    borderWidth: 0
  },
  headerLeft: () => (
    <View>
      <Button transparent onPress={() => navigation.navigate("Moves")}>
        <Text style={{ marginLeft: 10 }}>
          <FontAwesome5 solid name="arrow-left" size={20} color="#aaaaaa" />
        </Text>
        <Text
          style={{
            marginLeft: -6,
            color: "#666666",
            fontWeight: "600",
            fontSize: 20,
            fontFamily: "OpenSans-bold",
            textTransform: "capitalize"
          }}
        >
          {`${getFormattedClientName(navigation.getParam("clientName"))}`}
        </Text>
      </Button>
    </View>
  ),
  headerRight: () => (
    <View>
      <Text
        style={{
          color: "#888888",
          fontWeight: "600",
          marginRight: 10,
          fontSize: 14,
          fontFamily: "OpenSans-bold"
        }}
      >
        {moment.utc(navigation.getParam("moveTime")).format("MMM D h:mma")}
      </Text>
    </View>
  )
});

export default MoveDetailScreen;

// {
/* <Container>
<Content padder refreshControl={refreshControl()}>
  {stateAlert ? (
    <Text style={styles.cardConfirmationText}>
      <FontAwesome
        name="exclamation-triangle"
        size={12}
        color="#e74c3c"
      />
      {stateAlert}
    </Text>
  ) : null}

  {stateData && stateData.who ? (
    <ExpandableCard
      title="Who"
      icon="user"
      info={
        stateData.who.name !== "" &&
        stateData.permissions.can_view_customer_contact
          ? stateData.who.name
          : ""
      }
      move={stateData.move}
    >
      <WhoSection
        move={stateData.move}
        permissions={stateData.permissions}
        who={stateData.who}
        // functions
        editShowSave={editShowSave}
      />
      {renderAlerts(
        stateData.who.move_type_alert,
        stateData.who.move_type_alert_importance
      )}
      {renderAlerts(
        stateData.who.move_source_alert,
        stateData.who.move_source_alert_importance
      )}
    </ExpandableCard>
  ) : null}

  {stateData.what ? (
    <ExpandableCard
      title="What"
      icon="suitcase"
      info={
        (stateData.what.cargo_type !== ""
          ? stateData.what.cargo_type
          : "") +
        (stateData.what.descriptor !== ""
          ? ` | ${stateData.what.descriptor}`
          : "")
      }
      move={stateData.move}
    >
      <WhatSection what={stateData.what} />
      {renderAlerts(
        stateData.what.cargo_alert_id,
        stateData.what.cargo_alert_importance
      )}
    </ExpandableCard>
  ) : null}

  {stateData.where ? (
    <ExpandableCard
      title="Where"
      icon="location-arrow"
      info={
        (stateData.where.location_from.length > 0 &&
        stateData.where.location_from[0].locale !== ""
          ? stateData.where.location_from[0].locale
          : "") +
        (stateData.where.location_to.length > 0 &&
        stateData.where.location_to[0].locale !== ""
          ? ` | ${stateData.where.location_to[0].locale}`
          : "")
      }
      move={stateData.move}
    >
      <WhereSection
        where={stateData.where}
        permissions={stateData.permissions}
      />
      {stateData.where.location_from.map(where =>
        renderAlerts(
          where.access_alert_id,
          where.access_alert_importance
        )
      )}
      {stateData.where.location_to.map(where =>
        renderAlerts(
          where.access_alert_id,
          where.access_alert_importance
        )
      )}
    </ExpandableCard>
  ) : null}

  {stateData.when && (
    <ExpandableCard
      title="When"
      icon="clock-o"
      info={
        stateData.money.move_cost.minimum_time !== ""
          ? `Est: ${stateData.money.move_cost.minimum_time}`
          : ""
      }
      move={stateData.move}
    >
      <WhenSection when={stateData.when} />
      {renderAlerts(
        stateData.when.details.time_alert_id,
        stateData.when.details.time_alert_importance
      )}
    </ExpandableCard>
  )}

  {stateData.how && (
    <ExpandableCard
      title="How"
      icon="truck"
      info={
        (stateData &&
        stateData.how &&
        stateData.how.truck &&
        stateData.how.truck.truck &&
        stateData.how.truck.truck.description !== ""
          ? stateData.how.truck.truck.description
          : "") +
        (stateData.how.truck.user
          ? ` | ${stateData.how.truck.user.name}`
          : "")
      }
      move={stateData.move}
    >
      <HowSection how={stateData.how} />
      {renderAlerts(
        stateData.how.truck.equipment_alert_id,
        stateData.how.equipment_alert_importance
      )}
    </ExpandableCard>
  )}

  {stateData.money && stateData.permissions.can_view_money && (
    <ExpandableCard
      title="Money"
      icon="dollar"
      info={`Balance Due: $${round(
        parseFloat(stateData.move.balance_due || 0),
        2
      )}`}
      move={stateData.move}
    >
      <MoneySection
        money={stateData.money}
        move={stateData.move}
        when={stateData.when}
        where={stateData.where}
        permissions={stateData.permissions}
        provinceTaxes={stateData.province_taxes}
        payment={stateData.payment}
        actionName={stateActionName}
        isComplete={isComplete}
        handleActionButton={handleActionButton}
        onChangeTextHandler={onChangeTextHandler}
        actionsProps={props}
        stateData={stateData}
        timeout={timeout}
        set_timeout={set_timeout}
        updateCostsSelected={updateCostsSelected}
      />
    </ExpandableCard>
  )}

  <View style={{ height: 100 }} />
  <Spinner
    visible={move.updating}
    textContent="Updating costs..."
    textStyle={styles.spinnerTextStyle}
  />
  {!move.isFetching && (
    <Modal
      isVisible={stateIsCompleteMoveModal}
      style={styles.modal}
      onBackButtonPress={() => toggleCompleteModal()}
      propagateSwipe
    >
      <RenderCompleteMoveModal
        isFetching={isFetching}
        data={stateData}
        receiverSelected={stateReceiverSelected}
        paymentTypeSelected={statePaymentTypeSelected}
        paymentAmount={statePaymentAmount}
        setStateReceiverSelected={setStateReceiverSelected}
        setStatePaymentTypeSelected={setStatePaymentTypeSelected}
        setStatePaymentAmount={setStatePaymentAmount}
        // setState={this.setState}
        toggleCompleteModal={toggleCompleteModal}
        acceptCompleteModal={acceptCompleteModal}
      />
    </Modal>
  )}
</Content>
</Container> */
// }
