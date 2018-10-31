import React from "react";
import { Ionicons, FontAwesome } from "@expo/vector-icons";
import { getTimeDiff, tConv24 } from "../../utils/helperFunction";
import {
  StyleSheet,
  ScrollView,
  Dimensions,
  KeyboardAvoidingView,
  ActivityIndicator
} from "react-native";
import { Text, Fab, Container, View } from "native-base";
import { showAlert, singleAlert } from "../../utils/helperFunction";
import MoneySection from "../../components/Money/MoneySection";
import ExpandableCard from "../../components/ExpandableCard";
import FabTimePicker from "../../components/FabTimePicker";
import Spinner from "react-native-loading-spinner-overlay";

export default class MoveDetailScreen extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      alert: null
    };
    //Timeout to wait N seconds after each onChangeText to submit to API
    this.timeout = 0;
  }

  componentDidMount() {
    const moveRecordId = this.props.navigation.getParam("id");
    this.props.getMoveDetails(moveRecordId);
  }

  componentWillReceiveProps(nextProps) {
    if (
      !nextProps.move.isFetching &&
      nextProps.move.data != this.props.move.data
    ) {
      const { stage, sub_stage, color } = nextProps.move.data;
      const {
        invoice_accepted,
        invoice_sent,
        received
      } = nextProps.move.data.move;
      let message;

      console.log(
        "componenwillreceive props, settting navigations params",
        color
      );
      this.props.navigation.setParams({
        color: color
      });

      //Show Unconfirmed by message if "unconfirmed" property has values
      if (
        nextProps.move.data.unconfirmed &&
        nextProps.move.data.unconfirmed != ""
      ) {
        message = " Unconfirmed by " + nextProps.move.data.unconfirmed;
      }

      //Conditions checking stage, substage, received, invoice sent and invoice accepted
      if ((stage === "Book" || stage == null) && sub_stage == "Start") {
        // move is book stage(1) and is started
        console.log("move started");
        this.setState({
          actionColor: "#ea4335",
          actionName: "stop",
          actionIcon: "stop"
        });
      } else if ((stage === "Book" || stage == null) && sub_stage == "Stop") {
        // move is book stage(1) and is stopped
        console.log("move stopped");

        let isInvoiceSent = invoice_sent
          ? "Invoice has not been accepted"
          : null;
        let isInvoiceAccepted = invoice_accepted ? "Invoice accepted" : "";
        if (invoice_accepted) {
          message = message ? message + ", " : null;
          message = (message || "") + isInvoiceAccepted + ", Payment required";
        } else if (invoice_sent) {
          message = message ? message + ", " : null;
          message = (message || "") + isInvoiceSent + ", Payment required";
        }
        this.setState({
          actionColor: "#4285f4",
          actionName: "submit",
          actionIcon: "share"
        });
      } else if ((stage === "Book" || stage == null) && !received) {
        // move is book stage(1) and need confirm
        console.log("move not confirm");
        this.setState({
          actionColor: "#34a853",
          actionName: "confirm",
          actionIcon: "check"
        });
      } else if ((stage === "Book" || stage == null) && received) {
        // move is book stage(1) and is confirmed
        console.log("move is confirmed");
        this.setState({
          actionColor: "#34a853",
          actionName: "start",
          actionIcon: "play"
        });
      } else if (stage === "Complete") {
        // move is complete stage(2)
        this.setState({ isComplete: true });
      } else {
        console.log(
          "conditions not match! stilll remain to check substage payment and post"
        );
      }

      if (sub_stage == "Payment") {
        message = "Unposted";
      }
      if (sub_stage === "Post") {
        message = "";
      }
      this.setState({
        alert: message
      });
    }
  }

  handleActionButton(actionName, time) {
    console.log("action name", actionName);
    switch (actionName) {
      case "start":
        this.startmoveHandleClick(time);
        break;
      case "stop":
        this.stopHandleClick(time);
        break;
      case "break":
        this.breakHandleClick(time);
        break;
      case "submit":
        this.completeHandleClick();
        break;
      case "confirm":
        this.confirmHandleClick();
        break;
      default:
        break;
    }
  }

  // Confirm button click event
  confirmHandleClick = () => {
    const alertTitle = "Confirm this move?";
    const alertContent = "This will confirm that you have received this move.";
    showAlert(
      () => this.onPressOk("confirm"),
      this.onPressCancel("confirm"),
      alertTitle,
      alertContent
    );
  };

  // Start Move button click event
  startmoveHandleClick = date => {
    const alertTitle = "Start this move?";
    const alertContent = "A start time will be recorded on the move contract.";
    showAlert(
      () => this.onPressOk("start", date),
      this.onPressCancel("start"),
      alertTitle,
      alertContent
    );
  };

  // Start Move button click event
  breakHandleClick = date => {
    const alertTitle = "Break this move?";
    const alertContent = "A break time will be recorded on the move contract.";
    showAlert(
      () => this.onPressOk("break", date),
      this.onPressCancel("break"),
      alertTitle,
      alertContent
    );
  };

  // Stop button click event
  stopHandleClick = date => {
    const alertTitle = "Stop this move?";
    const alertContent = "A stop time will be recorded on the move contract.";
    showAlert(
      () => this.onPressOk("stop", date),
      this.onPressCancel("stop"),
      alertTitle,
      alertContent
    );
  };

  completeHandleClick = () => {
    const { payment } = this.props.move.data;
    if (payment.status === "incomplete") {
      // when payment is incomplete
      const alertTitle = "Payment incomplete.";
      const alertContent = "Balance due must be $0.00 to complete this move";
      singleAlert(() => this.onPressOK("payment"), alertTitle, alertContent);
    } else {
      // when payment is complete
      const alertTitle = "Complete this move?";
      const alertContent =
        "You will no longer be able to edit the move contract.";
      showAlert(
        () => this.onPressOk("complete"),
        this.onPressCancel("complete"),
        alertTitle,
        alertContent
      );
    }
  };

  onChangeTextHandler(value, type) {
    console.log("onchangetexthandler", value, type);
    /** Packing */
    if (type == "packing_description") {
      let fieldsToUpdate = [
        {
          fieldId: `packing[${
            this.props.move.data.money.move_cost.id
          }][packing_details]`,
          value: value
        }
      ];
      if (this.timeout) clearTimeout(this.timeout);
      this.timeout = setTimeout(() => {
        this.props.updateCharges(this.props.move.data.move.id, fieldsToUpdate);
      }, 1000);
    }

    if (type == "packing_amount") {
      value = value.replace("$", "");
      value = value ? value : 0;
      console.log("value", value);

      let fieldsToUpdate = [
        {
          fieldId: `packing[${this.props.move.data.money.move_cost.id}][other]`,
          value: value
        },
        {
          fieldId: `packing[${
            this.props.move.data.money.move_cost.id
          }][total_packing]`,
          value: value
        }
      ];
      console.log("previosu total cost", this.props.move.data.move.total_cost);
      let newTotalCost =
        parseFloat(this.props.move.data.move.total_cost) -
        parseFloat(
          this.props.move.data.money.packing_supplies.total_packing
            ? this.props.move.data.money.packing_supplies.total_packing
            : 0
        ) +
        parseFloat(value);
      let newBalanceDue =
        parseFloat(this.props.move.data.move.balance_due) -
        parseFloat(this.props.move.data.move.total_cost) +
        parseFloat(newTotalCost);

      if (this.timeout) clearTimeout(this.timeout);
      this.timeout = setTimeout(() => {
        this.props.updatePackingAmount(
          this.props.move.data.move.id,
          fieldsToUpdate,
          value,
          newTotalCost.toFixed(2),
          newBalanceDue.toFixed(2)
        );
      }, 1000);
    }

    /** Other Cost */
    if (type == "other_cost_description") {
      let fieldsToUpdate = [
        {
          fieldId: `other_cost[${
            this.props.move.data.money.move_cost.id
          }][description]`,
          value: value
        }
      ];

      if (this.timeout) clearTimeout(this.timeout);
      this.timeout = setTimeout(() => {
        this.props.updateCharges(this.props.move.data.move.id, fieldsToUpdate);
      }, 1000);
    }

    if (type == "other_cost_amount") {
      value = value.replace("$", "");
      value = value ? value : 0;
      console.log("other cost amount", value);
      let fieldsToUpdate = [
        {
          fieldId: `other_cost[${
            this.props.move.data.money.move_cost.id
          }][other_cost]`,
          value: value
        }
      ];

      let newTotalCost =
        parseFloat(this.props.move.data.move.total_cost) -
        parseFloat(
          this.props.move.data.money.other_cost.other_cost
            ? this.props.move.data.money.other_cost.other_cost
            : 0
        ) +
        parseFloat(value);
      let newBalanceDue =
        parseFloat(this.props.move.data.move.balance_due) -
        parseFloat(this.props.move.data.move.total_cost) +
        parseFloat(newTotalCost);
      console.log("New total cost", newTotalCost);

      if (this.timeout) clearTimeout(this.timeout);
      this.timeout = setTimeout(() => {
        this.props.updateOtherCostAmount(
          this.props.move.data.move.id,
          fieldsToUpdate,
          value,
          newTotalCost.toFixed(2),
          newBalanceDue.toFixed(2)
        );
      }, 1000);
    }

    /** Surcharge */
    if (type == "surcharge_description") {
      let fieldsToUpdate = [
        {
          fieldId: `surcharge[${
            this.props.move.data.money.move_cost.id
          }][description]`,
          value: value
        }
      ];
      if (this.timeout) clearTimeout(this.timeout);
      this.timeout = setTimeout(() => {
        this.props.updateCharges(this.props.move.data.move.id, fieldsToUpdate);
      }, 1000);
    }

    if (type == "surcharge_amount") {
      value = value.replace("$", "");
      value = value ? value : 0;

      let fieldsToUpdate = [
        {
          fieldId: `surcharge[${
            this.props.move.data.money.move_cost.id
          }][surcharge]`,
          value: value
        }
      ];

      let newTotalCost =
        parseFloat(this.props.move.data.move.total_cost) -
        parseFloat(
          this.props.move.data.money.surcharge.surcharge
            ? this.props.move.data.money.surcharge.surcharge
            : 0
        ) +
        parseFloat(value);
      let newBalanceDue =
        parseFloat(this.props.move.data.move.balance_due) -
        parseFloat(this.props.move.data.move.total_cost) +
        parseFloat(newTotalCost);

      console.log("New total cost", newTotalCost);

      if (this.timeout) clearTimeout(this.timeout);
      this.timeout = setTimeout(() => {
        this.props.updateSurchargeCostAmount(
          this.props.move.data.move.id,
          fieldsToUpdate,
          value,
          newTotalCost.toFixed(2),
          newBalanceDue.toFixed(2)
        );
      }, 1000);
    }

    /** Fuel */
    if (type == "fuel_kilometers") {
      value = value.replace("km", "");
      value = value ? value : 0;
      let fieldsToUpdate = [
        {
          fieldId: `fuel_cost[${
            this.props.move.data.money.move_cost.id
          }][kilometers]`,
          value: value
        }
      ];

      let newFuelcost = parseFloat(this.props.move.data.money.fuel.fuel_cost);

      //Fuel cost recalculation only when the type is $/Km
      if (this.props.move.data.money.fuel.fuel_type === "$/Km") {
        newFuelcosmayorest =
          parseFloat(value) * this.props.move.data.money.fuel.amount;
      }

      let newTotalCost =
        parseFloat(this.props.move.data.move.total_cost) -
        parseFloat(
          this.props.move.data.money.fuel.fuel_cost
            ? this.props.move.data.money.fuel.fuel_cost
            : 0
        ) +
        parseFloat(newFuelcost);
      let newBalanceDue =
        parseFloat(this.props.move.data.move.balance_due) -
        parseFloat(this.props.move.data.move.total_cost) +
        parseFloat(newTotalCost);

      if (this.timeout) clearTimeout(this.timeout);
      this.timeout = setTimeout(() => {
        this.props.updateFuelCostAmount(
          this.props.move.data.move.id,
          fieldsToUpdate,
          newFuelcost.toFixed(2),
          newTotalCost.toFixed(2),
          newBalanceDue.toFixed(2)
        );
      }, 1000);
    }
  }

  // alert OK click event
  onPressOk = (action, date) => {
    console.log("onPressok", action, date);
    let time;
    let timeConverted;
    let timeStart;
    let timeStop;
    let timeBreak;
    let timeDiff;
    let newMoveCost;
    let newTotalCost;
    let newBalanceDue;
    switch (action) {
      //When confirm, start action and update the response, with received_pending=true
      case "confirm":
        this.props.setConfirmAction(this.props.move.data.move.id);
        break;
      //When confirm, update_move action and update the sub_state manually because the API not return that value CHECK AGAIN
      case "start":
        time = `${(date.getHours() < 10 ? "0" : "") +
          date.getHours()}:${(date.getMinutes() < 10 ? "0" : "") +
          date.getMinutes()} hs`;
        console.log("time", time);
        timeConverted = tConv24(time);
        console.log("timeCopnverted", timeConverted);
        timeStart = 0;
        timeStop = 0;
        timeBreak = this.props.move.data.money.move_cost.breaks
          ? this.props.move.data.money.move_cost.breaks
          : 0;

        timeStart = timeConverted;
        timeStop = this.props.move.data.money.stop_time;
        timeBreak = this.props.move.data.money.move_cost.breaks;

        timeDiff = timeStop ? getTimeDiff(timeStart, timeStop) : 0;
        newMoveCost = this.props.move.data.money.move_cost.move_cost;
        if (
          this.props.move.data.money.move_cost.cost_type &&
          this.props.move.data.money.move_cost.cost_type != "" &&
          this.props.move.data.money.move_cost.cost_type === "Hourly"
        ) {
          newMoveCost = this.recalculateMoveCost(
            this.props.move.data.money.move_cost.hourly_rate,
            timeDiff,
            this.props.move.data.money.move_cost.travel,
            timeBreak
          );
        }
        newTotalCost =
          parseFloat(this.props.move.data.move.total_cost) -
          parseFloat(
            this.props.move.data.money.move_cost.move_cost
              ? this.props.move.data.money.move_cost.move_cost
              : 0
          ) +
          parseFloat(newMoveCost);
        newBalanceDue =
          parseFloat(this.props.move.data.move.balance_due) -
          parseFloat(this.props.move.data.move.total_cost) +
          parseFloat(newTotalCost);

        console.log("new move cost", newMoveCost);
        console.log("new total cost", newTotalCost);
        console.log("new balance cost", newBalanceDue);
        console.log("timeStart", timeStart);
        this.props.setCostHourlyStartAction(
          this.props.move.data.move.id,
          this.props.move.data.money.move_cost.id,
          newMoveCost,
          newTotalCost.toFixed(2),
          newBalanceDue.toFixed(2),
          timeStart
        );
        break;
      case "break":
        console.log("INSIDE BREAK ON PRESS", date);
        time = `${(date.getHours() < 10 ? "0" : "") +
          date.getHours()}:${(date.getMinutes() < 10 ? "0" : "") +
          date.getMinutes()}`;
        console.log("time", time);

        timeStart = this.props.move.data.money.move_cost.start;
        timeStop = this.props.move.data.money.move_cost.stop;
        timeBreak = time;

        timeDiff = timeStop ? getTimeDiff(timeStart, timeStop) : 0;
        newMoveCost = this.props.move.data.money.move_cost.move_cost;
        if (
          this.props.move.data.money.move_cost.cost_type &&
          this.props.move.data.money.move_cost.cost_type != "" &&
          this.props.move.data.money.move_cost.cost_type === "Hourly"
        ) {
          newMoveCost = this.recalculateMoveCost(
            this.props.move.data.money.move_cost.hourly_rate,
            timeDiff,
            this.props.move.data.money.move_cost.travel,
            timeBreak
          );
        }
        newTotalCost =
          parseFloat(this.props.move.data.move.total_cost) -
          parseFloat(
            this.props.move.data.money.move_cost.move_cost
              ? this.props.move.data.money.move_cost.move_cost
              : 0
          ) +
          parseFloat(newMoveCost);
        newBalanceDue =
          parseFloat(this.props.move.data.move.balance_due) -
          parseFloat(this.props.move.data.move.total_cost) +
          parseFloat(newTotalCost);

        console.log("newMoveCost inside break", newMoveCost);
        console.log("newTotalCost inside break", newTotalCost);
        console.log("newbalanceDue inside break", newBalanceDue);
        this.props.setCostHourlyBreakAction(
          this.props.move.data.move.id,
          this.props.move.data.money.move_cost.id,
          newMoveCost,
          newTotalCost.toFixed(2),
          newBalanceDue.toFixed(2),
          timeBreak
        );
        break;
      case "stop":
        time = `${(date.getHours() < 10 ? "0" : "") +
          date.getHours()}:${(date.getMinutes() < 10 ? "0" : "") +
          date.getMinutes()} hs`;
        timeConverted = tConv24(time);
        timeStart = 0;
        timeStop = 0;
        timeBreak = this.props.move.data.money.move_cost.breaks
          ? this.props.move.data.money.move_cost.breaks
          : 0;

        timeStart = this.props.move.data.money.start_time;
        timeStop = timeConverted;
        timeBreak = this.props.move.data.money.move_cost.breaks;

        timeDiff = timeStop ? getTimeDiff(timeStart, timeStop) : 0;
        newMoveCost = this.props.move.data.money.move_cost.move_cost;
        if (
          this.props.move.data.money.move_cost.cost_type &&
          this.props.move.data.money.move_cost.cost_type != "" &&
          this.props.move.data.money.move_cost.cost_type === "Hourly"
        ) {
          newMoveCost = this.recalculateMoveCost(
            this.props.move.data.money.move_cost.hourly_rate,
            timeDiff,
            this.props.move.data.money.move_cost.travel,
            timeBreak
          );
        }

        newTotalCost =
          parseFloat(this.props.move.data.move.total_cost) -
          parseFloat(
            this.props.move.data.money.move_cost.move_cost
              ? this.props.move.data.money.move_cost.move_cost
              : 0
          ) +
          parseFloat(newMoveCost);
        newBalanceDue =
          parseFloat(this.props.move.data.move.balance_due) -
          parseFloat(this.props.move.data.move.total_cost) +
          parseFloat(newTotalCost);

        console.log(newMoveCost, newTotalCost, newBalanceDue);
        this.props.setCostHourlyStopAction(
          this.props.move.data.move.id,
          this.props.move.data.money.move_cost.id,
          newMoveCost,
          newTotalCost.toFixed(2),
          newBalanceDue.toFixed(2),
          timeStop
        );
      case "complete":
        this.props.setCompleteStage(this.props.move.data.move.id);
      default:
        return;
    }
  };

  // alert Cancel click event
  onPressCancel = action => {
    switch (action) {
      case "confirm":
        this.setState({ isConfirm: false });
      case "start":
        this.setState({ isStartmove: false });
      default:
        return;
    }
  };

  isGreaterThan24Hours = moveTime => {
    let now = new Date();
    let mtime = new Date(moveTime);
    let diff = (now - mtime) / 100 / 60 / 60;
    if (diff >= 24) {
      return "for over 24 hours";
    }
    return "";
  };

  recalculateMoveCost = (
    hourlyRate,
    startStopDiffTime,
    travelTime,
    breakTime
  ) => {
    let breakTimeHours = breakTime.split(":")[0];
    let breakTimeMinutes = (breakTime.split(":")[1] * 100) / 60;
    breakTime = parseFloat(breakTimeHours + "." + breakTimeMinutes);
    console.log("break time inside recalculate move cost", breakTime);

    let travelTimeHours = travelTime.split(":")[0];
    let travelTimeMinutes = (travelTime.split(":")[1] * 100) / 60;
    travelTime = parseFloat(travelTimeHours + "." + travelTimeMinutes);
    console.log("travel time inside recalculate move cost", travelTime);
    return (
      Math.round(
        hourlyRate * (startStopDiffTime - breakTime + travelTime) * 100
      ) / 100
    );
  };

  render = () => {
    console.log("this.props move detail screen", this.props);
    console.log("this state movedetail screen", this.state);
    const { move, updateCostsSelected } = this.props;
    const {
      alert,
      isComplete,
      actionColor,
      actionIcon,
      actionName
    } = this.state;
    return (
      <Container>
        <KeyboardAvoidingView
          behavior="padding"
          style={styles.container}
          keyboardVerticalOffset={80}
        >
          {move.isFetching ? (
            <ActivityIndicator
              animation={true}
              color={this.props.navigation.getParam("color")}
              style={{ padding: 20 }}
              size="large"
            />
          ) : (
            <ScrollView>
              {alert ? (
                <Text style={styles.cardConfirmationText}>
                  <Ionicons name="md-warning" size={15} color="#F44336" />
                  {alert}
                </Text>
              ) : null}
              <ExpandableCard title="Customer Name" icon="user">
                <Text>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                </Text>
              </ExpandableCard>
              <ExpandableCard title="Cargo Type | Descriptor" icon="suitcase">
                <Text>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed
                  do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                  Ut enim ad minim veniam, quis nostrud exercitation ullamco
                  laboris nisi ut aliquip ex ea commodo consequat. Duis aute
                  irure dolor in reprehenderit in voluptate velit esse cillum
                  dolore eu fugiat nulla pariatur. Excepteur sint occaecat
                  cupidatat non proident, sunt in culpa qui officia deserunt
                  mollit anim id est laborum.
                </Text>
              </ExpandableCard>
              <ExpandableCard
                title="Neighbourhood | Neighbourhood"
                icon="location-arrow"
              >
                <Text>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed
                  do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                  Ut enim ad minim veniam, quis nostrud exercitation ullamco
                  laboris nisi ut aliquip ex ea commodo consequat. Duis aute
                  irure dolor in reprehenderit in voluptate velit esse cillum
                  dolore eu fugiat nulla pariatur. Excepteur sint occaecat
                  cupidatat non proident.
                </Text>
              </ExpandableCard>
              <ExpandableCard title="Date | time" icon="clock-o">
                <Text>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed
                  do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                  Ut enim ad minim veniam, quis nostrud exercitation ullamco
                  laboris nisi ut aliquip ex ea commodo consequat. Duis aute
                  irure dolor in reprehenderit in voluptate velit esse cillum
                  dolore eu fugiat nulla pariatur. Excepteur sint occaecat
                  cupidatat non proident.
                </Text>
              </ExpandableCard>
              <ExpandableCard title="Truck | Driver" icon="truck">
                <Text>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed
                  do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                  Ut enim ad minim veniam, quis nostrud exercitation ullamco
                  laboris nisi ut aliquip ex ea commodo consequat. Duis aute
                  irure dolor in reprehenderit in voluptate velit esse cillum
                  dolore eu fugiat nulla pariatur. Excepteur sint occaecat
                  cupidatat non proident.
                </Text>
              </ExpandableCard>
              {move.data.money ? (
                <ExpandableCard
                  title={"Balance Due: $" + move.data.move.balance_due}
                  icon="dollar"
                >
                  <MoneySection
                    money={move.data.money}
                    move={move.data.move}
                    handleActionButton={this.handleActionButton.bind(this)}
                    onChangeTextHandler={this.onChangeTextHandler.bind(this)}
                    updateCostsSelected={updateCostsSelected}
                  />
                </ExpandableCard>
              ) : null}
            </ScrollView>
          )}
        </KeyboardAvoidingView>

        {!move.isFetching &&
        (actionName === "start" || actionName === "stop") ? (
          <FabTimePicker
            type={actionName}
            backgroundColor={actionColor}
            icon={actionIcon}
            handleActionButton={this.handleActionButton.bind(this)}
          />
        ) : null}

        {!move.isFetching &&
        (!isComplete &&
          (move.data.sub_stage !== "Payment" &&
            move.data.sub_stage !== "Post" &&
            actionName !== "start" &&
            actionName !== "stop")) ? (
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
        ) : null}

        <Spinner
          visible={move.updating}
          textContent={"Updating costs..."}
          textStyle={styles.spinnerTextStyle}
        />
      </Container>
    );
  };
}

var styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f4f7f9",
    padding: 5
  },
  row: {
    // flex: 1,
    flexDirection: "row",
    justifyContent: "space-around",
    marginTop: 40
  },
  cell: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "flex-start"
  },
  cardConfirmationText: {
    fontFamily: "roboto-bold",
    fontSize: 13,
    color: "#7a7a7a",
    fontWeight: "bold",
    marginBottom: 2,
    alignSelf: "center"
  },
  rowContainer: {
    flexDirection: "column",
    justifyContent: "flex-start",
    paddingLeft: 16,
    paddingRight: 16
  },
  label: {
    fontSize: 13,
    fontWeight: "100",
    color: "#7a7a7a"
  },
  value: {
    fontSize: 13,
    marginRight: 5,
    marginTop: 1
  },
  divider: {
    marginBottom: 5
  },
  summaryContent: {
    flexDirection: "row",
    alignItems: "center"
  },
  buttonGroup: {
    flex: 1,
    position: "absolute",
    bottom: 0,
    right: 0,
    left: 0,
    padding: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: "#21416e"
  },
  smallButton: {
    backgroundColor: "#7cbcff",
    borderRadius: 4,
    padding: 12,
    elevation: 4, //Android Shadow
    shadowOpacity: 0.3, //IOS Shadow
    shadowRadius: 3,
    shadowOffset: {
      height: 0,
      width: 0
    }
  },
  smallButtonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "500"
  },
  textInput: {
    color: "#50514c",
    backgroundColor: "white",
    fontSize: 16,
    fontWeight: "300",
    flex: 1,
    paddingLeft: 10
  },
  textContainer: {
    color: "white",
    backgroundColor: "red"
  },
  slideView: {
    backgroundColor: "white",
    opacity: 0,
    position: "absolute",
    flexDirection: "row"
  },
  slideBox: {
    flexDirection: "row",
    flexWrap: "wrap"
  },
  slideText: {
    backgroundColor: "#f3f3f3",
    borderRadius: 4,
    padding: 4,
    margin: 2,
    color: "#404040"
  },
  goButton: {
    height: 20
  },
  box: {
    flexDirection: "column",
    flex: 1
  },
  sectionBody: {
    flexDirection: "row"
  },
  sectionHeading: {
    padding: 3,
    backgroundColor: "#e9e9e9",
    borderRadius: 4
  },
  heading: {
    fontSize: 12
  },
  sectionFieldBox: {
    flex: 4,
    flexDirection: "column"
  },
  sectionFieldRow: {
    flexDirection: "row"
  },
  sectionRow: {
    flexDirection: "column",
    marginVertical: 3
  },
  total: {
    flexDirection: "column"
  },
  totalText: {
    fontSize: 10
  },
  sectionTotal: {
    flex: 1,
    marginLeft: 5,
    borderLeftWidth: 1,
    borderLeftColor: "#d0d0d0",
    borderStyle: "dashed",
    justifyContent: "center",
    alignItems: "center"
  },
  totalVal: {
    borderBottomWidth: 1
  },
  wrapVal: {
    borderBottomWidth: 1,
    padding: 1
  },
  actionButton: {
    flex: 1,
    position: "absolute",
    bottom: 0,
    right: 0,
    padding: 0,
    height: 45,
    flexDirection: "row"
  },
  confirmButton: {
    width: Dimensions.get("window").width,
    height: 45,
    borderColor: "transparent",
    borderWidth: 0
  },
  confirmName: {
    fontSize: 12,
    color: "#ffffff",
    marginLeft: -7
  },
  startmoveButton: {
    width: Dimensions.get("window").width,
    height: 45,
    borderColor: "transparent",
    borderWidth: 0,
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center"
  },
  timerView: {
    width: Dimensions.get("window").width * 0.4,
    height: 45,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row"
  },
  pauseORresumeButton: {
    width: Dimensions.get("window").width * 0.3,
    height: 45,
    borderColor: "transparent",
    borderWidth: 0,
    justifyContent: "center",
    borderRadius: 0,
    flexDirection: "column"
  },
  stopButton: {
    width: Dimensions.get("window").width * 0.3,
    height: 45,
    borderColor: "transparent",
    borderWidth: 0,
    justifyContent: "center",
    borderRadius: 0,
    flexDirection: "column"
  },
  completeButton: {
    backgroundColor: "#4285f4",
    width: Dimensions.get("window").width,
    height: 45,
    borderColor: "transparent",
    borderWidth: 0
  },
  dollarIcon: {
    flexDirection: "row"
  },
  spinnerTextStyle: {
    color: "#FFF"
  }
});

MoveDetailScreen.navigationOptions = ({ navigation }) => {
  return {
    title:
      navigation.getParam("clientName") + " - " + navigation.getParam("id"),
    headerTintColor: "#fff",
    headerStyle: {
      backgroundColor: navigation.getParam("color")
    }
  };
};
