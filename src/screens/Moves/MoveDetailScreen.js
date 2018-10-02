import React from "react";
import { Ionicons } from "@expo/vector-icons";
import {
  StyleSheet,
  ScrollView,
  Dimensions,
  KeyboardAvoidingView,
  ActivityIndicator
} from "react-native";
import { Text, Fab, Icon, Container } from "native-base";
import MoneySection from "../../components/MoneySection";
import ExpandableCard from "../../components/ExpandableCard";

export default class MoveDetailScreen extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      unconfirmed: null
    };
  }

  componentDidMount() {
    const move_record_id = this.props.navigation.getParam("id");
    const unconfirmed = this.props.navigation.getParam("unconfirmed");
    const moveTime = this.props.navigation.getParam("moveTime");
    const received = this.props.navigation.getParam("received");
    const stageId = this.props.navigation.getParam("stageId");
    const color = this.props.navigation.getParam("color");
    this.setState({
      unconfirmed: unconfirmed,
      moveTime: moveTime,
      received: received,
      stageId: stageId,
      color: color
    });
    if (stageId === 1 && received === 0) {
      console.log("this is confirm");
      // move is book stage(1) and need confirm
      this.setState({ actionColor: "#fbbc05" });
    } else if (stageId === 1 && received === 1) {
      console.log("this is start");
      // move is book stage(1) and confirmed
      this.setState({ actionColor: "#34a853" });
    } else if (stageId === 2) {
      // move is complete stage(2)
      console.log("this is complete");
      this.setState({ isComplete: true, actionColor: "#4285f4" });
    } else {
      alert("server error!");
      return null;
    }
    this.props.getMoveDetails(move_record_id);
  }

  isGreaterThan24Hours(moveTime) {
    let now = new Date();
    let mtime = new Date(moveTime);
    let diff = (now - mtime) / 100 / 60 / 60;
    if (diff >= 24) {
      return "for over 24 hours";
    }
    return null;
  }

  render() {
    const { move } = this.props;
    return (
      <Container>
        <KeyboardAvoidingView behavior="position" style={styles.container}>
          {this.props.move.isFetching ? (
            <ActivityIndicator
              animation={true}
              color={this.props.navigation.getParam("color")}
              style={{ padding: 20 }}
              size="large"
            />
          ) : (
            <ScrollView>
              {this.state.unconfirmed && this.state.unconfirmed != "" ? (
                <Text style={styles.cardConfirmationText}>
                  <Ionicons name="md-warning" size={15} color="#F44336" />
                  {" Unconfirmed by " + this.state.unconfirmed}{" "}
                  {this.isGreaterThan24Hours(this.state.moveTime)}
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
              {move.data.how_much ? (
                <ExpandableCard
                  title={"Balance Due: $" + move.data.move.balance_due}
                  icon="dollar"
                >
                  <MoneySection
                    money={move.data.how_much}
                    balanceDue={move.data.move.balance_due}
                  />
                </ExpandableCard>
              ) : null}
            </ScrollView>
          )}
        </KeyboardAvoidingView>
        <Fab
          active={false}
          direction="up"
          containerStyle={{}}
          style={{ backgroundColor: this.state.actionColor }}
          position="bottomRight"
          onPress={() => this.setState({ active: !this.state.active })}
        >
          <Icon name="share" />
        </Fab>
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
