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
import { Text, Fab, Container } from "native-base";
import MoneySection from "../../components/Money/MoneySection";
import ExpandableCard from "../../components/ExpandableCard";
import { showAlert, singleAlert } from "../../utils/helperFunction";
import FabTimePicker from "../../components/FabTimePicker";

export default class MoveDetailScreen extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      alert: null
    };
  }

  componentDidMount() {
    let message;
    const move_record_id = this.props.navigation.getParam("id");
    const unconfirmed = this.props.navigation.getParam("unconfirmed");
    const moveTime = this.props.navigation.getParam("moveTime");
    const received = this.props.navigation.getParam("received");
    const stage = this.props.navigation.getParam("stage");
    const subStage = this.props.navigation.getParam("subStage");
    const color = this.props.navigation.getParam("color");
    const invoiceSent = this.props.navigation.getParam("invoiceSent");
    const invoiceAccepted = this.props.navigation.getParam("invoiceAccepted");
    const payment = this.props.navigation.getParam("payment");
    this.setState({
      moveTime: moveTime,
      received: received,
      stage: stage,
      subStage: subStage,
      payment: payment,
      invoiceSent: invoiceSent,
      invoiceAccepted: invoiceAccepted,
      color: color,
      isConfirm: false,
      isStart: false,
      isStop: false,
      isComplete: false
    });
    //Show which alert
    if (unconfirmed && unconfirmed != "") {
      message =
        " Unconfirmed by " +
        unconfirmed +
        " " +
        this.isGreaterThan24Hours(moveTime);
    }

    if ((stage === "Book" || stage == null) && subStage == "Start") {
      console.log("move started");
      // move is book stage(1) and is started
      this.setState({
        actionColor: "#ea4335",
        actionName: "stop",
        actionIcon: "stop"
      });
    } else if ((stage === "Book" || stage == null) && subStage == "Stop") {
      console.log("move stopped");
      let isInvoiceSent =
        invoiceSent === 1 ? "Invoice has not been accepted" : null;
      let isInvoiceAccepted = invoiceAccepted === 1 ? "Invoice accepted" : "";
      if (invoiceAccepted === 1) {
        message = message ? message + ", " : null;
        message = (message || "") + isInvoiceAccepted + ", Payment required";
      } else if (invoiceSent === 1) {
        message = message ? message + ", " : null;
        message = (message || "") + isInvoiceSent + ", Payment required";
      }
      // move is book stage(1) and is stopped
      this.setState({
        actionColor: "#4285f4",
        actionName: "submit",
        actionIcon: "share"
      });
    } else if ((stage === "Book" || stage == null) && received === 0) {
      console.log("move not confirm");
      // move is book stage(1) and need confirm
      this.setState({
        actionColor: "#34a853",
        actionName: "confirm",
        actionIcon: "check"
      });
    } else if ((stage === "Book" || stage == null) && received === 1) {
      console.log("move is confirmed");
      // move is book stage(1) and is confirmed
      this.setState({
        actionColor: "#34a853",
        actionName: "start",
        actionIcon: "play"
      });
    } else if (stage === "Complete") {
      // move is complete stage(2)
      this.setState({ isComplete: true });
    } else {
      alert("server error!");
      return null;
    }
    this.props.getMoveDetails(move_record_id);

    if (subStage == "Payment") {
      message = "Unposted";
    }
    if (subStage === "Post") {
      message = "";
    }
    this.setState({ alert: message });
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
    switch (action) {
      case "confirm":
        console.log("confirm onpressok");
        this.setState({
          actionColor: "#34a853",
          actionIcon: "play",
          actionName: "start"
        });
        this.props.navigation.setParams({ color: "#34a853" });
        this.props.setConfirmAction(this.state.move.move.id);
        break;
      case "start":
        console.log(
          "change ac  tionname, actionicon and action color for stop"
        );
        const start_time = time;
        this.setState({
          actionColor: "#ea4335",
          actionIcon: "stop",
          actionName: "stop"
        });
        this.props.navigation.setParams({
          color: "#ea4335"
        });
        time = `${date.getHours()}:${(date.getMinutes() < 10 ? "0" : "") +
          date.getMinutes()} hs`;
        timeConverted = tConv24(time);
        console.log("date picked after", timeConverted);
        timeStart = 0;
        timeStop = 0;
        console.log("move", this.props.move.data);
        timeBreak = this.props.move.data.money.move_cost.breaks
          ? this.props.move.data.money.move_cost.breaks
          : 0;
        console.log("time break", timeBreak);

        timeStart = timeConverted;
        timeStop = this.props.move.data.money.stop_time;
        timeBreak = this.props.move.data.money.move_cost.breaks;

        console.log("timeStart", timeStart);
        console.log("timeStop", timeStop);
        timeDiff = timeStop ? getTimeDiff(timeStart, timeStop) : 0;
        console.log("timediff", timeDiff);
        console.log(
          "cost type",
          this.props.move.data.money.move_cost.cost_type
        );
        newMoveCost = this.props.move.data.money.move_cost.move_cost;
        console.log("previous move");
        if (
          this.props.move.data.money.move_cost.cost_type &&
          this.props.move.data.money.move_cost.cost_type != "" &&
          this.props.move.data.money.move_cost.cost_type === "Hourly"
        ) {
          console.log(
            "inside new move cost recalculation",
            this.props.move.data.money.move_cost.hourly_rate
          );
          console.log(this.props.move.data.money);
          newMoveCost = this.recalculateMoveCost(
            this.props.move.data.money.move_cost.hourly_rate,
            timeDiff,
            this.props.move.data.money.move_cost.travel,
            timeBreak
          );
          // ;
          console.log("new move cost", newMoveCost);
        }
        this.props.setCostHourlyStartAction(
          this.props.move,
          newMoveCost,
          timeStart
        );
        break;
      case "stop":
        this.setState({
          actionColor: "#4285f4",
          actionIcon: "share",
          actionName: "submit"
        });
        this.props.navigation.setParams({ color: "#4285f4" });
        time = `${date.getHours()}:${(date.getMinutes() < 10 ? "0" : "") +
          date.getMinutes()} hs`;
        timeConverted = tConv24(time);
        console.log("date picked after", timeConverted);
        timeStart = 0;
        timeStop = 0;
        console.log("move", this.props.move.data);
        timeBreak = this.props.move.data.money.move_cost.breaks
          ? this.props.move.data.money.move_cost.breaks
          : 0;
        console.log("time break", timeBreak);

        timeStart = this.props.move.data.money.stop_time;
        timeStop = timeConverted;
        timeBreak = this.props.move.data.money.move_cost.breaks;

        console.log("timeStart", timeStart);
        console.log("timeStop", timeStop);
        timeDiff = timeStop ? getTimeDiff(timeStart, timeStop) : 0;
        console.log("timediff", timeDiff);
        console.log(
          "cost type",
          this.props.move.data.money.move_cost.cost_type
        );
        newMoveCost = this.props.move.data.money.move_cost.move_cost;
        console.log("previous move");
        if (
          this.props.move.data.money.move_cost.cost_type &&
          this.props.move.data.money.move_cost.cost_type != "" &&
          this.props.move.data.money.move_cost.cost_type === "Hourly"
        ) {
          console.log(
            "inside new move cost recalculation",
            this.props.move.data.money.move_cost.hourly_rate
          );
          console.log(this.props.move.data.money);
          newMoveCost = this.recalculateMoveCost(
            this.props.move.data.money.move_cost.hourly_rate,
            timeDiff,
            this.props.move.data.money.move_cost.travel,
            timeBreak
          );
          // ;
          console.log("new move cost", newMoveCost);
        }
        this.props.setCostHourlyStopAction(
          this.props.move,
          newMoveCost,
          timeStop
        );
      case "complete":
        this.setState({ actionColor: "#4285f4" });
        this.props.navigation.setParams({ actionColor: "#4285f4" });
        this.props.setCompleteStage(this.state.moveRecordId);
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
    }
  };

  isGreaterThan24Hours(moveTime) {
    let now = new Date();
    let mtime = new Date(moveTime);
    let diff = (now - mtime) / 100 / 60 / 60;
    if (diff >= 24) {
      return "for over 24 hours";
    }
    return "";
  }

  recalculateMoveCost(hourlyRate, startStopDiffTime, travelTime, breakTime) {
    breakTimeHours = breakTime.split(":")[0];
    breakTimeMinutes = (breakTime.split(":")[1] * 100) / 60;
    breakTime = parseFloat(breakTimeHours + "." + breakTimeMinutes);

    travelTimeHours = travelTime.split(":")[0];
    travelTimeMinutes = (travelTime.split(":")[1] * 100) / 60;
    travelTime = parseFloat(travelTimeHours + "." + travelTimeMinutes);
    return (
      Math.round(
        hourlyRate * (startStopDiffTime - breakTime + travelTime) * 100
      ) / 100
    );
  }

  render() {
    const { move } = this.props;
    const {
      alert,
      subStage,
      isComplete,
      actionColor,
      actionIcon,
      actionName
    } = this.state;
    console.log("action name", actionName);
    return (
      <Container>
        <KeyboardAvoidingView
          behavior="padding"
          style={styles.container}
          keyboardVerticalOffset={80}
        >
          {this.props.move.isFetching ? (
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
                  />
                </ExpandableCard>
              ) : null}
            </ScrollView>
          )}
        </KeyboardAvoidingView>

        {actionName === "start" || actionName === "stop" ? (
          <FabTimePicker
            type={actionName}
            backgroundColor={actionColor}
            icon={actionIcon}
            handleActionButton={this.handleActionButton.bind(this)}
          />
        ) : null}

        {!isComplete &&
        (subStage !== "Payment" &&
          subStage !== "Post" &&
          actionName !== "start" &&
          actionName !== "stop") ? (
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
      </Container>
    );
  }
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
  }
});

MoveDetailScreen.navigationOptions = ({ navigation }) => {
  return {
    title: navigation.getParam("clientName") + " " + navigation.getParam("id"),
    headerTintColor: "#fff",
    headerStyle: {
      backgroundColor: navigation.getParam("color")
    }
  };
};
