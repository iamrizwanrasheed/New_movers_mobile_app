/* eslint-disable no-nested-ternary */
/* eslint-disable react/jsx-indent */
/* eslint-disable react/jsx-one-expression-per-line */
/* eslint-disable no-case-declarations */
/* eslint-disable camelcase */
import React, { useEffect, useState, useLayoutEffect, Fragment } from "react";
import * as Font from "expo-font";
import Modal from "react-native-modal";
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
  Container,
  Content,
  Fab,
  Text,
  // Toast,
  View
} from "native-base";

import { FontAwesome, FontAwesome5 } from "@expo/vector-icons";

import ExpandableCard from "../../../components/ExpandableCard";
import FabTimePicker from "../../../components/FabTimePicker";
import HowSection from "../../../components/How";
import MoneySection from "../../../components/Money/MoneySection/index";
import Review from "../../../components/Review";
import WhatSection from "../../../components/What";
import WhenSection from "../../../components/When";
import WhereSection from "../../../components/Where";
import WhoSection from "../../../components/Who";

import { showAlert, round } from "../../../utils/helperFunction";
import {
  // updateMoveDetails,
  WhatRooms,
  movedetails,
  RoomDetails,
  specialCargoDetails,
  pianoSurchargeAmount,
  pianoSurchargeDescription
} from "../../../api";

import onChangeTextHandler from "./ChangeTextHandler";
import onPressOk from "./OnPressOk";

import RenderBadge from "./Badge";
import RenderCompleteMoveModal from "./CompleteMoveModal";
import styles from "./stylesNative";

import {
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
import ChatScreen from "../ChatScreen";
import reactotron from "reactotron-react-native";

const robotoRegular = require("../../../assets/fonts/Roboto-Regular.ttf");
const robotoBold = require("../../../assets/fonts/Roboto-Bold.ttf");
const openSansRegular = require("../../../assets/fonts/OpenSans-Regular.ttf");
const openSansSemiBold = require("../../../assets/fonts/OpenSans-SemiBold.ttf");

function MoveDetailScreen(props) {
  const {
    move,
    // navigation,
    confirmAction,
    route,
    getMoveDetails,
    getDataSuccess,
    updateCostsSelected,
    isFetching
  } = props;

  // console.log(move.isFetching);

  const [cardType, setCardType] = useState("");
  const [companyName, setStateCompanyName] = useState("");
  const [loading, setLoading] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [showSave, setShowSave] = useState(false);
  // Message to show on app
  const [stateAlert, setStateAlert] = useState("");
  // Complete modal values
  const [stateActionColor, setStateActionColor] = useState("");
  const [stateActionIcon, setStateActionIcon] = useState("");
  const [stateActionName, setStateActionName] = useState("");
  const [stateData, setStateData] = useState(move?.data || {});
  // const [stateIsConfirm, setStateIsConfirm] = useState(false);
  const [stateIsCompleteMoveModal, setStateIsCompleteMoveModal] = useState(
    false
  );
  // const [stateIsStartmove, setStateIsStartmove] = useState(false);
  const [statePaymentTypeSelected, setStatePaymentTypeSelected] = useState(
    "Cash"
  );
  const [statePaymentAmount, setStatePaymentAmount] = useState(0);
  const [stateReceiverSelected, setStateReceiverSelected] = useState("Company");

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

  const [pianoSurchargeAmountList, setPianoSurchargeAmountList] = useState([]);
  const [
    pianoSurchargeDescriptionList,
    setPianoSurchargeDescriptionList
  ] = useState([]);

  const [timeout, set_timeout] = useState(0);

  const [whatRooms, setWhatRooms] = useState([]);
  const [whatRoomsList, setWhatRoomsList] = useState([]);
  const [specialCargosList, setspecialCargosList] = useState([]);
  // const [whatSectionOnly, setWhatSectionOnly] = useState(false);
  async function company() {
    const companyNameLocal = await AsyncStorage.getItem("company");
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

  async function whatRoomsDetails() {
    const token = await AsyncStorage.getItem("access_token");
    const companyNameLocal = await AsyncStorage.getItem("company");

    const moveId = route?.params?.id;
    const selectedRooms = [];

    const { data: whatRoomData } = await WhatRooms(
      token,
      companyNameLocal,
      moveId
    );
    const { data: roomDetails } = await RoomDetails(token);
    if (whatRoomData && roomDetails) {
      let lengthofRooms = 0;
      roomDetails.forEach(element => {
        lengthofRooms += 1;
        // const elementLocal = { ...element };

        if (whatRoomData[element.id]) {
          element.alreadySelected = true;
          element.count = whatRoomData[element.id][0].quantity;
          element.selectedId = whatRoomData[element.id][0].id;
          selectedRooms.push(whatRoomData[element.id][0]);
          // whatRooms.push(whatRoomData[element.id]);
          setWhatRooms(selectedRooms);
          setWhatRoomsList(roomDetails);
        } else {
          element.alreadySelected = false;
          element.count = 0;
          setWhatRoomsList(roomDetails);
        }

        if (roomDetails.length === lengthofRooms) {
          // setLoading(false);
          // SetWhatSectionOnly(false);
          // showCardexpand('what');
        }
      });
    }
    // WhatRooms(token, companyNameLocal, moveId).then(responseJson => {

    //   RoomDetails(token).then(response => {

    //     let lengthofRooms = 0;
    //     response.data.forEach(element => {
    //       lengthofRooms += 1;
    //       const elementLocal = { ...element };

    //       if (responseJson.data[elementLocal.id]) {
    //         elementLocal.alreadySelected = true;
    //         elementLocal.count = responseJson.data[elementLocal.id][0].quantity;
    //         elementLocal.selectedId = responseJson.data[elementLocal.id][0].id;
    //         selectedRooms.push(responseJson.data[elementLocal.id][0]);
    //         // whatRooms.push(responseJson.data[element.id]);
    //         setWhatRooms(selectedRooms);
    //         setWhatRoomsList(response.data);
    //       } else {
    //         elementLocal.alreadySelected = false;
    //         elementLocal.count = 0;
    //         setWhatRoomsList(response.data);
    //       }
    //       if (response.data.length === lengthofRooms) {
    //         setLoading(false);
    //         // SetWhatSectionOnly(false);
    //         // showCardexpand('what');
    //       }
    //     });
    //   });
    // });
  }

  async function loadSpecialCargoDetails() {
    const token = await AsyncStorage.getItem("access_token");
    const res = await specialCargoDetails(token);
    if (res.status === "ok") {
      let specialCargo = res.data;
      if (specialCargo && specialCargo.length > 0) {
        const specialCargoData = specialCargo.map(cargo => ({
          value: cargo.id,
          label: cargo.description
        }));
        setspecialCargosList(specialCargoData);
      }
    }
  }

  async function loadPianoSurchargeAmount() {
    const token = await AsyncStorage.getItem("access_token");
    const { data: pianoSurcharge } = await pianoSurchargeAmount(token);

    if (pianoSurcharge && pianoSurcharge.length > 0) {
      const pianoSurchargeAmountData = pianoSurcharge.map(cargo => ({
        value: cargo.description,
        label: cargo.description
      }));
      setPianoSurchargeAmountList(pianoSurchargeAmountData);
    }
  }

  async function loadPianoSurchargeDescription() {
    const token = await AsyncStorage.getItem("access_token");
    const { data: pianoSurcharge } = await pianoSurchargeDescription(token);

    if (pianoSurcharge && pianoSurcharge.length > 0) {
      const pianoSurchargeDescriptionData = pianoSurcharge.map(cargo => ({
        value: cargo.description,
        label: cargo.description
      }));
      setPianoSurchargeDescriptionList(pianoSurchargeDescriptionData);
    }
  }

  async function moveRecordDetails() {
    setLoading(true);
    const moveRecordId = route?.params?.id;
    const token = await AsyncStorage.getItem("access_token");
    const companyNameLocal = await AsyncStorage.getItem("company");
    const current_user_email = await AsyncStorage.getItem("current_email");

    const { data } = await movedetails(token, companyNameLocal, moveRecordId);
    if (data) {
      setStateData(data);
      //getDataSuccess("MOVEDETAIL", data);
      const { stage, sub_stage } = data; // , color
      const { received } = data.move;

      let message;
      let actionColor;
      let actionName;
      let actionIcon;
      // Set the header bar color param to the current color returned from API
      // navigation.setParams({ color });
      // Conditions checking stage, substage, received, invoice sent and invoice accepted
      if ((stage === "Book" || stage === null) && sub_stage === "Start") {
        // Move is Booked and is Started, extra check stage === null because some exceptions
        actionColor = "#4285f4";
        actionName = "stop";
        actionIcon = "stop";
      } else if ((stage === "Book" || stage === null) && sub_stage === "Stop") {
        actionColor = "#4285f4";
        actionName = "Send Invoice";
        actionIcon = "file-invoice-dollar";
        // <i class="fas fa-file-invoice-dollar"></i>
      } else if (
        (stage === "Book" || stage === null) &&
        (unconfirmed_by !== "" && unconfirmed_by !== null) &&
        sub_stage !== "Invoice"
      ) {
        if (data?.how?.truck?.user?.email === current_user_email && !confirmed_by_truck){
          // Move is Booked and need Confirm
          actionColor = "#4285f4";
          actionName = "confirm";
          actionIcon = "check";
        }
        else if (data?.how?.truck?.mover2?.email === current_user_email && !confirmed_by_helper1){
          // Move is Booked and need Confirm
          actionColor = "#4285f4";
          actionName = "confirm";
          actionIcon = "check";
        }
        else if (data?.how?.truck?.mover3?.email === current_user_email && !confirmed_by_helper2){
          // Move is Booked and need Confirm
          actionColor = "#4285f4";
          actionName = "confirm";
          actionIcon = "check";
        }
        else if (data?.how?.truck?.mover4?.email === current_user_email && !confirmed_by_helper3){
          // Move is Booked and need Confirm
          actionColor = "#4285f4";
          actionName = "confirm";
          actionIcon = "check";
        }
        else if (data?.how?.truck?.mover5?.email === current_user_email && !confirmed_by_helper4){
          // Move is Booked and need Confirm
          actionColor = "#4285f4";
          actionName = "confirm";
          actionIcon = "check";
        }
        else if (data?.how?.truck?.mover6?.email === current_user_email && !confirmed_by_helper5){
          // Move is Booked and need Confirm
          actionColor = "#4285f4";
          actionName = "confirm";
          actionIcon = "check";
        }
        else if(!confirmed_by_customer){
          // Move is Booked and need Confirm
          actionColor = "#4285f4";
          actionName = "confirm";
          actionIcon = "check";
        }
      } else if (
        (stage === "Book" || stage === null) &&
        (unconfirmed_by === "" || unconfirmed_by === null) &&
        sub_stage !== "Invoice"
      ) {
        // Move is Booked and is confirmed
        actionColor = "#4285f4";
        actionName = "start";
        actionIcon = "play";
      } else if (sub_stage === "Invoice") {
        actionColor = "#4285f4";
        actionName = "Payment";
        actionIcon = "cash-register";
      }
      // Show Unconfirmed by message if "unconfirmed" property has values
      unconfirmed_list = []
      if (data?.who?.name){
        unconfirmed_list.push("Customer");
      }
      if (data?.how?.truck?.user){
        unconfirmed_list.push(data.how.truck.user.name);
      }
      if (data?.how?.truck?.mover2){
        unconfirmed_list.push(data.how.truck.mover2.name);
      }
      if (data?.how?.truck?.mover3){
        unconfirmed_list.push(data.how.truck.mover3.name);
      }
      if (data?.how?.truck?.mover4){
        unconfirmed_list.push(data.how.truck.mover4.name);
      }
      if (data?.how?.truck?.mover5){
        unconfirmed_list.push(data.how.truck.mover5.name);
      }
      if (data?.how?.truck?.mover6){
        unconfirmed_list.push(data.how.truck.mover6.name);
      }

      if (data.unconfirmed) {
        message = ` Unconfirmed by ${unconfirmed_list}`;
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
      // setStateData(move.data || {});
    }
    setLoading(false);
  }
  useLayoutEffect(() => {
    // whatRoomsDetails();
    loadFont();
    company();
    //  moveRecordDetails();
  }, []);

  function confirmLocale(moveID) {
    confirmAction(moveID);
    route.params.unconfirmed = "customer";
  }

  useLayoutEffect(() => {
    whatRoomsDetails();
    loadFont();
    company();
    moveRecordDetails();
    loadSpecialCargoDetails();
    //  loadPianoSurchargeAmount();
    //  loadPianoSurchargeDescription();
  }, []);

  useEffect(() => {
    moveRecordDetails();
    //console.log("move updated==============================>");
    //  loadPianoSurchargeAmount();
    // loadPianoSurchargeDescription();
  }, [move]);

  function toggleCompleteModal() {
    setStateIsCompleteMoveModal(!stateIsCompleteMoveModal);
  }

  function acceptCompleteModal() {
    setTimeout(() => {
      onPressOk("complete", undefined, stateData, props, {
        paymentAmount: statePaymentAmount,
        receiverSelected: stateReceiverSelected,
        paymentTypeSelected: statePaymentTypeSelected
      });
      toggleCompleteModal();
    }, 1500);
  }

  // alert Cancel click event
  // function onPressCancel(action) {
  //   switch (action) {
  //     case "confirm":
  //       setStateIsConfirm(false);
  //       break;
  //     case "start":
  //       setStateIsStartmove(false);
  //       break;
  //     default:
  //   }
  // }

  /**
   * Generic move handleclick,
   */
  function moveHandleClick(date, type, title, content, hideConfirm = false) {
    if (hideConfirm) {
      onPressOk(type, date, stateData, props);
    } else {
      setTimeout(() => {
        showAlert(
          () => onPressOk(type, date, stateData, props),
          undefined,
          title,
          content
        );
      }, 1000);
    }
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
    const hide = true;

    switch (actionName) {
      case "min_total_time":
        alertTitle = "Update Minimum time for this move?";
        alertContent =
          "The value of the minimum time is used to estimate the cost of the move";
        moveHandleClick(time, "min_total_time", alertTitle, alertContent, hide);
        break;
      case "estimated_work_time":
        alertTitle = "Update Estimated Work time for this move?";
        alertContent =
          "The value of the estimation time is used to estimate the cost of the move";
        moveHandleClick(
          time,
          "estimated_work_time",
          alertTitle,
          alertContent,
          hide
        );
        break;
      case "start":
        alertTitle = "Start this move?";
        alertContent = "A start time will be recorded on the move contract.";
        moveHandleClick(time, "start", alertTitle, alertContent, hide);
        break;
      case "stop":
        alertTitle = "Stop this move?";
        alertContent = "A stop time will be recorded on the move contract.";
        moveHandleClick(time, "stop", alertTitle, alertContent, hide);
        break;
      case "break":
        alertTitle = "Update break time for this move?";
        alertContent = "A break time will be recorded on the move contract.";
        moveHandleClick(time, "break", alertTitle, alertContent, hide);
        break;
      case "travel":
        alertTitle = "Update travel time for this move?";
        alertContent = "A Travel time will be recorded on the move contract.";
        moveHandleClick(time, "travel", alertTitle, alertContent, hide);
        break;
      case "Send Invoice":
        alertTitle = "Send Invoice";
        alertContent = "Pay now mail will be sent to customer";
        moveHandleClick(time, "Send Invoice", alertTitle, alertContent);
        break;
      case "Payment":
        // Get move record to check if move is completed or not
        const moveId = route?.params?.id;
        try {
          const token = await AsyncStorage.getItem("access_token");
          const companyNameLocal = await AsyncStorage.getItem("company");

          const response = await movedetails(token, companyNameLocal, moveId);

          if (response.status === "ok") {
            const { stage } = response.data;

            if (stage === "Complete") {
              // Toast.show({
              //   text: "Move is already paid",
              //   duration: 3000,
              //   type: "error"
              // });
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
    setCardType(card);
    setShowSave(show);
    if (card === "who") {
      setStateData({ ...stateData, who: item });
    }
    if (card === "when") {
      setStateData({ ...stateData, when: item });
    }
    if (card === "where") {
      setStateData({ ...stateData, where: item });
    }
    if (card === "how") {
      setStateData({ ...stateData, how: item });
    }
    if (card === "what") {
      setStateData({ ...stateData, what: item });
    }
    if (card === "Review") {
      setStateData({ ...stateData, move: item });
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

  function setLoadingfun(val) {
    setLoading(val);
  }

  function setCardTypefun(val) {
    setCardType(val);
  }

  function setShowSavefun(val) {
    setShowSave(val);
  }

  function setStateDatafun(data) {
    setStateData(data);
  }

  const isComplete = !!(stateData && stateData.stage === "Complete");
  return (
    <>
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

      <StatusBar barStyle="dark-content" backgroundColor="#fff" translucent />

      <KeyboardAvoidingView
        style={styles.container}
        keyboardVerticalOffset={80}
      >
        {selectedIndex === 0 ? (
          <Container style={{ marginTop: 30 }}>
            {!move.updating && loading === true ? (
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
                <Text numberOfLines = { 1 } style={styles.cardConfirmationText}>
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
                  <View
                    style={{
                      flexDirection: "row",
                      justifyContent: "space-between"
                    }}
                  >
                    <View style={{ flexDirection: "row" }}>
                      <View style={{ justifyContent: "center", margin: 3 }}>
                        <Text
                          style={{
                            fontFamily: "OpenSans-bold",
                            textAlign: "left",
                            fontWeight: "600",
                            color: "#666666",
                            fontSize: 14
                          }}
                        >
                          {stateData.move.id}
                        </Text>
                      </View>
                      <View style={{ justifyContent: "center", margin: 3 }}>
                        <FontAwesome5
                          solid
                          name="circle"
                          size={3}
                          color="#666666"
                        />
                      </View>
                      <View
                        style={{
                          justifyContent: "center",
                          alignItems: "center",
                          margin: 3
                        }}
                      >
                        <Text
                          style={{
                            fontFamily: "OpenSans-bold",
                            textAlign: "left",
                            fontWeight: "600",
                            color: "#666666",
                            fontSize: 14,
                            marginBottom: 3,
                            textTransform: "uppercase"
                          }}
                        >
                          {companyName}
                        </Text>
                      </View>
                    </View>
                    {route.params.isOoMove && (
                      <View style={{ justifyContent: "center" }}>
                        <FontAwesome name="heart" size={22} color="#e74c3c" />
                      </View>
                    )}
                  </View>
                </View>
              ) : null}

              {stateData && stateData.who ? (
                <ExpandableCard
                  cardType={cardType}
                  clearData={() => setShowContentWho("")}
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
                  setLoadingfun={setLoadingfun}
                  setCardTypefun={setCardTypefun}
                  setShowSavefun={setShowSavefun}
                  stateData={stateData}
                  setStateDatafun={setStateDatafun}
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

              {stateData && stateData.what ? (
                <ExpandableCard
                  cardType={cardType}
                  clearData={() => setShowContentWhat("")}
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
                  setLoadingfun={setLoadingfun}
                  setCardTypefun={setCardTypefun}
                  setShowSavefun={setShowSavefun}
                  stateData={stateData}
                  setStateDatafun={setStateDatafun}
                  title="What"
                  // expandable={whoExpandable}
                  // changecard={changeExpanstion}
                >
                  <WhatSection
                    money={stateData.money}
                    what={stateData.what}
                    who={stateData.who}
                    whatRoomslist={whatRooms}
                    allRoomsList={whatRoomsList}
                    updateRoom={updateRooms}
                    loadingDetailsFunction={submitLoadingDetails}
                    stateData={stateData}
                    setLoadingfun={setLoadingfun}
                    specialCargosList={specialCargosList}
                    editShowSave={editShowSave}
                    setStateDatafun={setStateDatafun}
                    whatRoomsDetails={whatRoomsDetails}
                    onChangeTextHandler={onChangeTextHandler}
                    actionsProps={props}
                    timeout={timeout}
                    set_timeout={set_timeout}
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
                  clearData={() => setShowContentWhere("")}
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
                  setLoadingfun={setLoadingfun}
                  setCardTypefun={setCardTypefun}
                  setShowSavefun={setShowSavefun}
                  stateData={stateData}
                  setStateDatafun={setStateDatafun}
                  title="Where"
                >
                  <WhereSection
                    where={stateData.where}
                    permissions={stateData.permissions}
                    loadingDetailsFunction={submitLoadingDetails}
                    stateData={stateData}
                    setLoadingfun={setLoadingfun}
                    editShowSave={editShowSave}
                    setStateDatafun={setStateDatafun}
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
                  clearData={() => setShowContentWhen("")}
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
                  setLoadingfun={setLoadingfun}
                  setCardTypefun={setCardTypefun}
                  setShowSavefun={setShowSavefun}
                  stateData={stateData}
                  setStateDatafun={setStateDatafun}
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
                  clearData={() => setShowContentHow("")}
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
                  setLoadingfun={setLoadingfun}
                  setCardTypefun={setCardTypefun}
                  setShowSavefun={setShowSavefun}
                  stateData={stateData}
                  setStateDatafun={setStateDatafun}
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
                    stateData.how.truck.equipment_alert_importance
                  )}
                </ExpandableCard>
              )}

              {stateData.money && stateData?.permissions?.can_view_money && (
                <ExpandableCard
                  clearData={() => setShowContentMoney("money")}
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
                    what={stateData.what}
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
                    pianoSurchargeAmountList={pianoSurchargeAmountList}
                    pianoSurchargeDescriptionList={
                      pianoSurchargeDescriptionList
                    }
                  />
                </ExpandableCard>
              )}

              {stateData.move ? (
                <ExpandableCard
                  cardType={cardType}
                  clearData={() => setShowContentReview("")}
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
                  setLoadingfun={setLoadingfun}
                  setCardTypefun={setCardTypefun}
                  setShowSavefun={setShowSavefun}
                  stateData={stateData}
                  setStateDatafun={setStateDatafun}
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
            <ChatScreen chatroomId={stateData.chatroom_id} />
          </View>
        )}

        {selectedIndex === 0 ? (
          <Fragment>
            {!move.isFetching &&
              stateData.permissions &&
              stateData.permissions.can_edit_my_moves &&
              (stateActionName === "start" || stateActionName === "stop") && (
                <FabTimePicker
                  type={stateActionName}
                  backgroundColor={stateActionColor}
                  icon={stateActionIcon}
                  handleActionButton={handleActionButton}
                  ActionName={stateActionName}
                />
              )}

            {/** @type {stateData?.unconfirmed &&
              typeof stateData?.unconfirmed === "string" &&
              stateData?.unconfirmed?.toLowerCase().indexOf("company")}
            */}

            {route?.params?.unconfirmed &&
            route?.params?.unconfirmed.toLowerCase().indexOf("company") >= 0 ? (
              <View>
                <Fab
                  active
                  direction="up"
                  containerStyle={{
                    width: "100%",
                    flexDirection: "row",
                    justifyContent: "flex-end"
                  }}
                  style={{ minWidth: 200, backgroundColor: "#4285f4" }}
                  position="bottomRight"
                  onPress={() => confirmLocale(stateData.move.id)}
                >
                  <View
                    style={{
                      flexDirection: "row",
                      justifyContent: "center",
                      alignItems: "center",
                      backgroundColor: "#4285f4"
                    }}
                  >
                    <FontAwesome5 color="white" name="check" size={15} />
                    <Text
                      style={{
                        marginLeft: 10,
                        color: "white",
                        fontSize: 15,
                        fontWeight: "700",
                        textTransform: "capitalize"
                      }}
                    >
                      Confirm Company
                    </Text>
                  </View>
                </Fab>
              </View>
            ) : stateData.current_user_assigned_to_move &&
              !move.isFetching &&
              !isComplete &&
              (stateActionName === "confirm" ||
                (stateData?.permissions?.can_edit_my_moves &&
                  stateData.sub_stage !== "Payment" &&
                  stateData.sub_stage !== "Post" &&
                  stateActionName &&
                  stateActionName !== "start" &&
                  stateActionName !== "stop")) ? (
              <View>
                <Fab
                  active={false}
                  direction="up"
                  containerStyle={{
                    width: "100%",
                    flexDirection: "row",
                    justifyContent: "flex-end"
                  }}
                  style={{ minWidth: 150, backgroundColor: stateActionColor }}
                  position="bottomRight"
                  onPress={() => handleActionButton(stateActionName)}
                >
                  <View
                    style={{
                      flexDirection: "row",
                      justifyContent: "center",
                      alignItems: "center"
                    }}
                  >
                    <FontAwesome5
                      color="white"
                      name={stateActionIcon || "spinner"}
                      size={15}
                    />
                    <Text
                      style={{
                        marginLeft: 10,
                        color: "white",
                        fontSize: 15,
                        fontWeight: "700",
                        textTransform: "capitalize"
                      }}
                    >
                      {stateActionName}
                    </Text>
                  </View>
                </Fab>
              </View>
            ) : null}
          </Fragment>
        ) : null}

        {/* {!move.isFetching &&
        !isComplete &&
        (stateActionName === "confirm" ||
          (stateData?.permissions?.can_edit_my_moves &&
            stateData.sub_stage !== "Payment" &&
            stateData.sub_stage !== "Post" &&
            stateActionName &&
            stateActionName !== "start" &&
            stateActionName !== "stop")) ? (
          <View>
            <Fab
              active={false}
              direction="up"
              containerStyle={{
                width: "100%",
                flexDirection: "row",
                justifyContent: "flex-end"
              }}
              style={{ minWidth: 150, backgroundColor: stateActionColor }}
              position="bottomRight"
              onPress={() => handleActionButton(stateActionName)}
            >
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "center",
                  alignItems: "center"
                }}
              >
                <FontAwesome5
                  color="white"
                  name={stateActionIcon || "spinner"}
                  size={15}
                />
                <Text
                  style={{
                    marginLeft: 10,
                    color: "white",
                    fontSize: 15,
                    fontWeight: "700",
                    textTransform: "capitalize"
                  }}
                >
                  {stateActionName}
                </Text>
              </View>
            </Fab>
          </View>
        ) : null} */}
      </KeyboardAvoidingView>
    </>
  );
}

export default MoveDetailScreen;
