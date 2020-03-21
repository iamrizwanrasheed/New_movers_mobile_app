/* eslint-disable no-case-declarations */
/* eslint-disable camelcase */
import React, { useEffect, useState } from "react";
import { FontAwesome, Ionicons } from "@expo/vector-icons";
import * as Font from "expo-font";
import Spinner from "react-native-loading-spinner-overlay";
import Modal from "react-native-modal";

import {
  // ScrollView,
  KeyboardAvoidingView,
  AsyncStorage,
  RefreshControl
  // TouchableOpacity
} from "react-native";

import {
  Root,
  Text,
  View,
  Fab,
  Container,
  Content,
  // Badge,
  Button,
  // Input,
  // Item,
  // ListItem,
  // Left,
  // Right,
  Toast,
  Icon
} from "native-base";

import {
  // getTimeDiff,
  // tConv24,
  showAlert,
  // singleAlert,
  getFormattedDate,
  round
} from "../../../utils/helperFunction";
// import { calculateTaxes } from "../../../utils/screens/Moves/MoveDetailHelper";
// import { getFormattedDate } from "../../../utils/helperFunction";
// import { showAlert, singleAlert } from "../../../utils/helperFunction";
// import { recalculateAllCosts } from "../../../utils/screens/Moves/MoveDetailHelper";
import MoneySection from "../../../components/Money/MoneySection/index";
import WhoSection from "../../../components/Who/WhoSection";
import WhatSection from "../../../components/What/WhatSection";
import WhereSection from "../../../components/Where/WhereSection";
import WhenSection from "../../../components/When/WhenSection";
import HowSection from "../../../components/How/HowSection";
// import ExpandableCard from "../../../components/OldExpandableCard";
import ExpandableCard from "../../../components/ExpandableCard";
import FabTimePicker from "../../../components/FabTimePicker";
import { movedetails } from "../../../api";

import onChangeTextHandler from "./ChangeTextHandler";
import onPressOk from "./OnPressOk";

import styles from "./stylesNative";
// import { round } from "../../../utils/helperFunction";
// let app = require('../../../app.json');

import RenderBadge from "./Badge";
import RenderCompleteMoveModal from "./CompleteMoveModal";

const robotoRegular = require("../../../assets/fonts/Roboto-Regular.ttf");
const robotoBold = require("../../../assets/fonts/Roboto-Bold.ttf");

// class MoveDetailScreen extends React.Component {
function MoveDetailScreen(props) {
  // console.log(props.move.data);
  const [stateData, setStateData] = useState(
    (props.move && props.move.data) || {}
  );
  const [timeout, set_timeout] = useState(0);
  // Message to show on app
  const [stateAlert, setStateAlert] = useState("");
  // Total cost and total taxes amount
  // const [totalCost, setTotalCost] = useState(0);
  // const [totalTaxes, setTotalTaxes] = useState(0);
  // Complete modal values
  const [stateReceiverSelected, setStateReceiverSelected] = useState(null);
  const [statePaymentTypeSelected, setStatePaymentTypeSelected] = useState(
    null
  );
  const [statePaymentAmount, setStatePaymentAmount] = useState(0);
  const [stateIsCompleteMoveModal, setStateIsCompleteMoveModal] = useState(
    false
  );
  const [stateIsConfirm, setStateIsConfirm] = useState(false);
  const [stateIsStartmove, setStateIsStartmove] = useState(false);
  const [stateActionColor, setStateActionColor] = useState("");
  const [stateActionIcon, setStateActionIcon] = useState("");
  const [stateActionName, setStateActionName] = useState("");

  async function loadFont() {
    await Font.loadAsync({
      "roboto-regular": robotoRegular,
      "roboto-bold": robotoBold
    });
    // Set fontLoaded to true when Fonts is loaded
    // setFontLoaded(true);
  }

  // constructor(props) {
  //   super(props);
  //   this.state = {
  //     data: (props.move && props.move.data) || {},
  //     // Message to show on app
  //     alert: "",
  //     // Total cost and total taxes amount
  //     totalCost: 0,
  //     totalTaxes: 0,
  //     // Complete modal values
  //     receiverSelected: null,
  //     paymentTypeSelected: null,
  //     paymentAmount: 0
  //   };
  //   // Timeout to wait N seconds after each onChangeText to submit to API
  //   this.timeout = 0;
  // }

  useEffect(() => {
    const moveRecordId = props.navigation.getParam("id");
    props.navigation.setParams({
      getMoveDetails: props.getMoveDetails
    });

    loadFont();

    props.getMoveDetails(moveRecordId);
  }, []);

  // async componentDidMount() {
  //   const moveRecordId = this.props.navigation.getParam("id");
  //   this.props.navigation.setParams({
  //     getMoveDetails: this.props.getMoveDetails
  //   });
  //   this.props.getMoveDetails(moveRecordId);
  // }

  useEffect(() => {
    if (!props.move.isFetching && stateData !== props.move.data) {
      // console.log(props.move.data); err here

      const { stage, sub_stage, color } = props.move.data;
      const { received } = props.move.data.move;

      let message;
      let actionColor;
      let actionName;
      let actionIcon;
      // Set the header bar color param to the current color returned from API
      props.navigation.setParams({ color });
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
      } else {
        // console.log(stage, sub_stage);
        // console.log(
        //   "conditions not match! stilll remain to check substage payment and post"
        // );
      }
      // Show Unconfirmed by message if "unconfirmed" property has values
      if (props.move.data.unconfirmed) {
        message = ` Unconfirmed by ${props.move.data.unconfirmed}`;
      }
      // Check for substage Payment and Post and overwrite all message built with the following
      if (sub_stage === "Payment") {
        message = "Unposted";
      }
      if (sub_stage === "Post") {
        message = "";
      }
      /* END Total cost and taxes calulation */
      setStateData(props.move.data || {});
      setStateAlert(message);
      setStateActionColor(actionColor);
      setStateActionIcon(actionIcon);
      setStateActionName(actionName);
      // return {
      //   data: props.move.data || {},
      //   actionName,
      //   actionColor,
      //   actionIcon,
      //   alert: message
      // };
    }
    // return null;
  }, [props.move]);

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
        () => onPressCancel(type),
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
      onPressCancel("confirm"),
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
          const company = await AsyncStorage.getItem("company");

          const response = await movedetails(token, company, moveId);

          if (response.status === "ok") {
            const { stage } = response.data;

            if (stage === "Complete") {
              Toast.show({
                text: "Move is already paid",
                duration: 3000,
                type: "error"
              });
              props.getMoveDetails(moveId);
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

  /**
   * Show complete handle click
   */
  // completeHandleClick = () => {
  //   const { data } = this.state;
  //   const { balanceDue } = data.move.balance_due;
  //   if (balanceDue > 0.0) {
  //     // when payment is incomplete
  //     const alertTitle = "Payment incomplete.";
  //     const alertContent = "Balance due must be $0.00 to complete this move";
  //     singleAlert(
  //       () => this.onPressCancel("payment"),
  //       alertTitle,
  //       alertContent
  //     );
  //   } else {
  //     // when payment is complete
  //     const alertTitle = "Complete this move?";
  //     const alertContent =
  //       "You will no longer be able to edit the move contract.";
  //     showAlert(
  //       () => onPressOk("complete"),
  //       undefined,
  //       this.onPressCancel("complete"),
  //       alertTitle,
  //       alertContent
  //     );
  //   }
  // };

  function renderAlerts(item, importance) {
    if (item !== "") {
      return RenderBadge(item, importance);
    }
    return null;
  }

  // render() {
  const { getMoveDetails, updateCostsSelected, move } = props;
  // const { data, alert, actionColor, actionIcon, actionName } = this.state;
  const isComplete = !!(stateData && stateData.stage === "Complete");

  return (
    <Root>
      <KeyboardAvoidingView
        behavior="padding"
        style={styles.container}
        keyboardVerticalOffset={80}
      >
        <Container>
          <Content
            padder
            refreshControl={
              // eslint-disable-next-line react/jsx-wrap-multilines
              <RefreshControl
                refreshing={move.isFetching}
                onRefresh={() => getMoveDetails(stateData.move.id)}
              />
            }
          >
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
                  who={stateData.who}
                  permissions={stateData.permissions}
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
                info={`Balance Due: $ ${round(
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
                  isFetching={props.isFetching}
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
// }

MoveDetailScreen.navigationOptions = ({ navigation }) => ({
  title: `${navigation.getParam("clientName")} · ${getFormattedDate(
    navigation.getParam("moveTime")
  )} `,
  headerTintColor: "#fff",
  headerStyle: {
    backgroundColor: navigation.getParam("color")
  },
  headerLeft: () => (
    <View>
      <Button transparent onPress={() => navigation.navigate("Moves")}>
        <Text style={{ color: "white", fontSize: 20 }}>
          <Ionicons name="ios-arrow-round-back" size={30} color="#fff" />
        </Text>
      </Button>
    </View>
  ),
  headerRight: () => (
    <View>
      <Button
        transparent
        onPress={() =>
          navigation.state.params.getMoveDetails(navigation.getParam("id"))
        }
      >
        <Icon name="ios-refresh" style={{ color: "white", fontSize: 20 }} />
      </Button>
    </View>
  )
});

export default MoveDetailScreen;
