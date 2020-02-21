import React from "react";
import { FontAwesome, Ionicons } from "@expo/vector-icons";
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
  singleAlert,
  getFormattedDate,
  round
} from "../../../utils/helperFunction";
// import { calculateTaxes } from "../../../utils/screens/Moves/MoveDetailHelper";
// import { getFormattedDate } from "../../../utils/helperFunction";
// import { showAlert, singleAlert } from "../../../utils/helperFunction";
// import { recalculateAllCosts } from "../../../utils/screens/Moves/MoveDetailHelper";
import MoneySection from "../../../components/Money/MoneySection";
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

class MoveDetailScreen extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      data: (props.move && props.move.data) || {},
      // Message to show on app
      alert: "",
      // Total cost and total taxes amount
      totalCost: 0,
      totalTaxes: 0,
      // Complete modal values
      receiverSelected: null,
      paymentTypeSelected: null,
      paymentAmount: 0
    };
    // Timeout to wait N seconds after each onChangeText to submit to API
    this.timeout = 0;
  }

  async componentDidMount() {
    const moveRecordId = this.props.navigation.getParam("id");
    this.props.navigation.setParams({
      getMoveDetails: this.props.getMoveDetails
    });
    this.props.getMoveDetails(moveRecordId);
  }

  static getDerivedStateFromProps(props, state) {
    if (!props.move.isFetching && state.data !== props.move.data) {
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
        console.log(stage, sub_stage);
        console.log(
          "conditions not match! stilll remain to check substage payment and post"
        );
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
      return {
        data: props.move.data || {},
        actionName,
        actionColor,
        actionIcon,
        alert: message
      };
    }
    return null;
  }

  toggleCompleteModal() {
    this.setState({ isCompleteMoveModal: !this.state.isCompleteMoveModal });
  }

  acceptCompleteModal() {
    setTimeout(() => {
      onPressOk("complete");
      this.toggleCompleteModal();
    }, 1000);
  }

  /**
   * Handle start, stop, break complete and confirm buttons
   * @param {*} actionName (start, stop, break, submit, confirm)
   * @param {*} time (hh:mm:ss format)
   */
  handleActionButton(actionName, time) {
    const { data } = this.state;
    let alertTitle;
    let alertContent;
    switch (actionName) {
      case "min_total_time":
        alertTitle = "Update Minimum time for this move?";
        alertContent =
          "The value of the minimum time is used to estimate the cost of the move";
        this.moveHandleClick(time, "min_total_time", alertTitle, alertContent);
        break;
      case "estimated_work_time":
        alertTitle = "Update Estimated Work time for this move?";
        alertContent =
          "The value of the estimation time is used to estimate the cost of the move";
        this.moveHandleClick(
          time,
          "estimated_work_time",
          alertTitle,
          alertContent
        );
        break;
      case "start":
        alertTitle = "Start this move?";
        alertContent = "A start time will be recorded on the move contract.";
        this.moveHandleClick(time, "start", alertTitle, alertContent);
        break;
      case "stop":
        alertTitle = "Stop this move?";
        alertContent = "A stop time will be recorded on the move contract.";
        this.moveHandleClick(time, "stop", alertTitle, alertContent);
        break;
      case "break":
        alertTitle = "Update break time for this move?";
        alertContent = "A break time will be recorded on the move contract.";
        this.moveHandleClick(time, "break", alertTitle, alertContent);
        break;
      case "travel":
        alertTitle = "Update travel time for this move?";
        alertContent = "A Travel time will be recorded on the move contract.";
        this.moveHandleClick(time, "travel", alertTitle, alertContent);
        break;
      case "sendInvoice":
        alertTitle = "Send Invoice";
        alertContent = "Pay now mail will be sent to customer";
        this.moveHandleClick(time, "sendInvoice", alertTitle, alertContent);
        break;
      case "submit":
        // Get move record to check if move is completed or not
        const moveId = data.move.id;
        AsyncStorage.getItem("access_token", (err, token) => {
          AsyncStorage.getItem("company", (err, company) => {
            movedetails(token, company, moveId)
              .then(response => {
                if (response.status === "ok") {
                  const stage = response.data.stage;
                  if (stage === "Complete") {
                    Toast.show({
                      text: "Move is already paid",
                      duration: 3000,
                      type: "error"
                    });
                    this.props.getMoveDetails(moveId);
                  } else {
                    this.toggleCompleteModal();
                  }
                }
              })
              .catch(err => {});
          });
        });
        break;
      case "confirm":
        this.confirmHandleClick();
        break;
      default:
        break;
    }
  }

  /**
   * Generic move handleclick,
   */
  moveHandleClick = (date, type, title, content) => {
    setTimeout(() => {
      showAlert(
        () => onPressOk(type, date),
        undefined,
        () => this.onPressCancel(type),
        title,
        content
      );
    }, 1000);
  };

  /**
   * Show confirm dialog for each action buttons
   */
  confirmHandleClick = () => {
    const alertTitle = "Confirm this move?";
    const alertContent = "This will confirm that you have received this move.";
    showAlert(
      () => onPressOk("confirm"),
      undefined,
      this.onPressCancel("confirm"),
      alertTitle,
      alertContent
    );
  };

  /**
   * Show complete handle click
   */
  completeHandleClick = () => {
    const { data } = this.state;
    const { balanceDue } = data.move.balance_due;
    if (balanceDue > 0.0) {
      // when payment is incomplete
      const alertTitle = "Payment incomplete.";
      const alertContent = "Balance due must be $0.00 to complete this move";
      singleAlert(
        () => this.onPressCancel("payment"),
        alertTitle,
        alertContent
      );
    } else {
      // when payment is complete
      const alertTitle = "Complete this move?";
      const alertContent =
        "You will no longer be able to edit the move contract.";
      showAlert(
        () => onPressOk("complete"),
        undefined,
        this.onPressCancel("complete"),
        alertTitle,
        alertContent
      );
    }
  };

  renderAlerts = (item, importance) => {
    if (item !== "") {
      return RenderBadge(item, importance);
    }
  };

  // alert Cancel click event
  onPressCancel = action => {
    switch (action) {
      case "confirm":
        this.setState({ isConfirm: false });
        break;
      case "start":
        this.setState({ isStartmove: false });
        break;
      default:
    }
  };

  render() {
    const { getMoveDetails, updateCostsSelected } = this.props;
    const { data, alert, actionColor, actionIcon, actionName } = this.state;
    const isComplete = !!(data && data.stage === "Complete");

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
                <RefreshControl
                  refreshing={this.props.move.isFetching}
                  onRefresh={() => getMoveDetails(data.move.id)}
                />
              }
            >
              {alert ? (
                <Text style={styles.cardConfirmationText}>
                  <FontAwesome
                    name="exclamation-triangle"
                    size={12}
                    color="#e74c3c"
                  />
                  {alert}
                </Text>
              ) : null}

              {data && data.who ? (
                <ExpandableCard
                  title="Who"
                  icon="user"
                  info={
                    data.who.name !== "" &&
                    data.permissions.can_view_customer_contact
                      ? data.who.name
                      : ""
                  }
                  move={data.move}
                >
                  <WhoSection who={data.who} permissions={data.permissions} />
                  {this.renderAlerts(
                    data.who.move_type_alert,
                    data.who.move_type_alert_importance
                  )}
                  {this.renderAlerts(
                    data.who.move_source_alert,
                    data.who.move_source_alert_importance
                  )}
                </ExpandableCard>
              ) : null}

              {data.what ? (
                <ExpandableCard
                  title="What"
                  icon="suitcase"
                  info={
                    (data.what.cargo_type !== "" ? data.what.cargo_type : "") +
                    (data.what.descriptor !== ""
                      ? ` | ${data.what.descriptor}`
                      : "")
                  }
                  move={data.move}
                >
                  <WhatSection what={data.what} />
                  {this.renderAlerts(
                    data.what.cargo_alert_id,
                    data.what.cargo_alert_importance
                  )}
                </ExpandableCard>
              ) : null}

              {data.where ? (
                <ExpandableCard
                  title="Where"
                  icon="location-arrow"
                  info={
                    (data.where.location_from.length > 0 &&
                    data.where.location_from[0].locale !== ""
                      ? data.where.location_from[0].locale
                      : "") +
                    (data.where.location_to.length > 0 &&
                    data.where.location_to[0].locale !== ""
                      ? ` | ${data.where.location_to[0].locale}`
                      : "")
                  }
                  move={data.move}
                >
                  <WhereSection
                    where={data.where}
                    permissions={data.permissions}
                  />
                  {data.where.location_from.map(where =>
                    this.renderAlerts(
                      where.access_alert_id,
                      where.access_alert_importance
                    )
                  )}
                  {data.where.location_to.map(where =>
                    this.renderAlerts(
                      where.access_alert_id,
                      where.access_alert_importance
                    )
                  )}
                </ExpandableCard>
              ) : null}

              {data.when && (
                <ExpandableCard
                  title="When"
                  icon="clock-o"
                  info={
                    data.money.move_cost.minimum_time !== ""
                      ? `Est: ${data.money.move_cost.minimum_time}`
                      : ""
                  }
                  move={data.move}
                >
                  <WhenSection when={data.when} />
                  {this.renderAlerts(
                    data.when.details.time_alert_id,
                    data.when.details.time_alert_importance
                  )}
                </ExpandableCard>
              )}

              {data.how && (
                <ExpandableCard
                  title="How"
                  icon="truck"
                  info={
                    (data.how.truck.truck.description !== ""
                      ? data.how.truck.truck.description
                      : "") +
                    (data.how.truck.user
                      ? ` | ${data.how.truck.user.name}`
                      : "")
                  }
                  move={data.move}
                >
                  <HowSection how={data.how} />
                  {this.renderAlerts(
                    data.how.truck.equipment_alert_id,
                    data.how.equipment_alert_importance
                  )}
                </ExpandableCard>
              )}

              {data.money && data.permissions.can_view_money && (
                <ExpandableCard
                  title="Money"
                  icon="dollar"
                  info={`Balance Due: $${round(
                    parseFloat(data.move.balance_due || 0),
                    2
                  )}`}
                  move={data.move}
                >
                  <MoneySection
                    money={data.money}
                    move={data.move}
                    when={data.when}
                    where={data.where}
                    permissions={data.permissions}
                    provinceTaxes={data.province_taxes}
                    payment={data.payment}
                    actionName={actionName}
                    isComplete={isComplete}
                    handleActionButton={this.handleActionButton.bind(this)}
                    onChangeTextHandler={onChangeTextHandler}
                    updateCostsSelected={updateCostsSelected}
                  />
                </ExpandableCard>
              )}

              {/* Empty space to prevent overlap FAB button with the last card */}
              <View style={{ height: 100 }} />
              <Spinner
                visible={this.props.move.updating}
                textContent="Updating costs..."
                textStyle={styles.spinnerTextStyle}
              />
              {!this.props.move.isFetching && (
                <Modal
                  isVisible={this.state.isCompleteMoveModal}
                  style={styles.modal}
                  onBackButtonPress={() => this.toggleCompleteModal()}
                  propagateSwipe
                >
                  <RenderCompleteMoveModal
                    isFetching={this.props.isFetching}
                    data={this.state.data}
                    receiverSelected={this.state.receiverSelected}
                    paymentTypeSelected={this.state.paymentTypeSelected}
                    setState={this.setState}
                    toggleCompleteModal={this.toggleCompleteModal.bind(this)}
                    acceptCompleteModal={this.acceptCompleteModal.bind(this)}
                  />
                </Modal>
              )}
            </Content>
          </Container>

          {!this.props.move.isFetching &&
            data.permissions &&
            data.permissions.can_edit_my_moves &&
            (actionName === "start" || actionName === "stop") && (
              <FabTimePicker
                type={actionName}
                backgroundColor={actionColor}
                icon={actionIcon}
                handleActionButton={this.handleActionButton.bind(this)}
              />
            )}

          {!this.props.move.isFetching &&
          !isComplete &&
          (actionName === "confirm" ||
            (data.permissions &&
              data.permissions.can_edit_my_moves &&
              data.sub_stage !== "Payment" &&
              data.sub_stage !== "Post" &&
              actionName !== "start" &&
              actionName !== "stop")) ? (
            <View>
              <Fab
                active={false}
                direction="up"
                containerStyle={{}}
                style={{ backgroundColor: actionColor }}
                position="bottomRight"
                onPress={this.handleActionButton.bind(this, actionName)}
              >
                <FontAwesome name={actionIcon} />
              </Fab>
            </View>
          ) : null}
        </KeyboardAvoidingView>
      </Root>
    );
  }
}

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
