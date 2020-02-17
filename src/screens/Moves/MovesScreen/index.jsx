import React, { useEffect, useState } from "react";
// import Expo from "expo";
import { Ionicons, FontAwesome } from "@expo/vector-icons";
import * as Font from "expo-font";
import {
  Container,
  // Icon,
  // Button,
  Body,
  Content,
  Text,
  Card,
  View,
  CardItem
} from "native-base";
import {
  // Image,
  TouchableOpacity,
  RefreshControl,
  Platform,
  StatusBar
} from "react-native";
import { withNavigationFocus } from "react-navigation";
import {
  getFormattedDate,
  getCommaSeparatedValues
} from "../../../utils/helperFunction";

import NoMoves from "./NoMoves";
import styles from "./stylesNative";

function MovesScreen(props) {
  const [fontLoaded, setFontLoaded] = useState(false);

  async function loadFont() {
    await Font.loadAsync({
      "roboto-regular": require("../../../assets/fonts/Roboto-Regular.ttf"),
      "roboto-bold": require("../../../assets/fonts/Roboto-Bold.ttf")
    });
    // Set fontLoaded to true when Fonts is loaded
    setFontLoaded(true);
  }

  useEffect(() => {
    loadFont();
    const { navigate } = props.navigation;
    // Fetch moves from action, dispatching Actions
    props.fetchMyMoves(navigate);
  }, []);

  useEffect(() => {
    if (props.isFocused) {
      props.fetchMyMoves(props.navigation.navigate);
    }
  }, [props.isFocused]);

  /**
   * This function returns the Today: Date() divider if
   * it index is 0
   * @param {*} idx
   */
  function renderTodayDivider(idx) {
    const { firstTodayIndex } = props.moves;
    if (idx === firstTodayIndex) {
      return (
        <View>
          <Text style={styles.todayDividerText}>
            {/* TODO: Find a best way to solve this */}
            Today:
            {`${new Date().getDate()} ${new Date().toLocaleString("en-us", {
              month: "long"
            })}`}
          </Text>
          {/* Set styles into styles.borderLineSeparator */}
          <View
            style={{
              borderBottomColor: "gray",
              borderBottomWidth: 1
            }}
          />
        </View>
      );
    }
  }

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

  const { navigate } = props.navigation;
  return (
    <Container style={{ backgroundColor: "#fff" }}>
      <StatusBar barStyle="default" />

      <Content
        padder
        refreshControl={
          <RefreshControl
            refreshing={props.moves.isFetching}
            onRefresh={() => props.fetchMyMoves(navigate)}
          />
        }
      >
        {/* TODO: Create a new component: Empty row to receive a string props */}
        {props.moves.data &&
          !props.moves.isFetching &&
          props.moves.data.length === 0 && <NoMoves />}

        {props.moves.data &&
          !props.moves.isFetching &&
          props.moves.data.length > 0 &&
          fontLoaded &&
          props.moves.data.map((move, idx) => (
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
              {/** {this.renderTodayDivider(idx)} */}

              <TouchableOpacity
                onPress={() =>
                  props.navigation.navigate("MoveDetail", {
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
                {/* TODO: Set styles inside styles.cardList */}
                <Card
                  pointerEvents="none"
                  button
                  style={{
                    backgroundColor: "transparent",
                    borderWidth: 0,
                    marginTop: 0,
                    marginBottom: 0,
                    marginLeft: 0,
                    marginRight: 0,
                    borderColor: "transparent",
                    shadowColor: null,
                    shadowOffset: null,
                    shadowOpacity: null,
                    shadowRadius: null,
                    elevation: null
                  }}
                >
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
                      {getFormattedDate(move.move_time)}
                      {move.client_name}
                    </Text>
                  </CardItem>

                  {/* TODO: Set styles inside styles.cardList */}
                  <CardItem
                    style={{
                      paddingTop: 5,
                      borderBottomLeftRadius: 8,
                      borderBottomRightRadius: 8
                    }}
                  >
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
                        {move.truck_name}
                        {move.minimum_time !== ""
                          ? `${move.minimum_time} hours`
                          : " "}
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

// import React from "react";
// // import Expo from "expo";
// import { Ionicons, FontAwesome } from "@expo/vector-icons";
// import * as Font from "expo-font";
// import {
//   Container,
//   // Icon,
//   // Button,
//   Body,
//   Content,
//   Text,
//   Card,
//   View,
//   CardItem
// } from "native-base";
// import {
//   // Image,
//   TouchableOpacity,
//   RefreshControl,
//   Platform,
//   StatusBar
// } from "react-native";
// import { withNavigationFocus } from "react-navigation";
// import {
//   getFormattedDate,
//   getCommaSeparatedValues
// } from "../../../utils/helperFunction";

// import NoMoves from "./NoMoves";
// import styles from "./stylesNative";

// class MovesScreen extends React.Component {
//   constructor() {
//     super();
//     this.state = {
//       fontLoaded: false
//     };
//   }

//   async componentDidMount() {
//     const { navigate } = this.props.navigation;
//     // Fetch moves from action, dispatching Actions
//     this.props.fetchMyMoves(navigate);
//   }

//   componentDidUpdate(prevProps) {
//     if (prevProps.isFocused !== this.props.isFocused) {
//       if (this.props.isFocused) {
//         this.props.fetchMyMoves(this.props.navigation.navigate);
//       }
//     }
//   }

//   /**
//    * Load async Fonts
//    */
//   async UNSAFE_componentWillMount() {
//     await Font.loadAsync({
//       "roboto-regular": require("../../../assets/fonts/Roboto-Regular.ttf"),
//       "roboto-bold": require("../../../assets/fonts/Roboto-Bold.ttf")
//     });
//     // Set fontLoaded to true when Fonts is loaded
//     this.setState({ fontLoaded: true });
//   }

//   /**
//    * This function returns the Today: Date() divider if
//    * it index is 0
//    * @param {*} idx
//    */
//   renderTodayDivider(idx) {
//     const { firstTodayIndex } = this.props.moves;
//     if (idx === firstTodayIndex) {
//       return (
//         <View>
//           <Text style={styles.todayDividerText}>
//             {/* TODO: Find a best way to solve this */}
//             Today:
//             {`${new Date().getDate()} ${new Date().toLocaleString("en-us", {
//               month: "long"
//             })}`}
//           </Text>
//           {/* Set styles into styles.borderLineSeparator */}
//           <View
//             style={{
//               borderBottomColor: "gray",
//               borderBottomWidth: 1
//             }}
//           />
//         </View>
//       );
//     }
//   }

//   /**
//    * This function return 'for over 24 hours' if the diff between Today and moveTime
//    * is greater than 24 hour
//    * @param {*} moveTime
//    */
//   isGreaterThan24Hours(moveTime) {
//     const now = new Date();
//     const mtime = new Date(moveTime);
//     const diff = (now - mtime) / 1000 / 60 / 60;
//     if (diff >= 24) {
//       return "for over 24 hours";
//     }
//     return null;
//   }

//   render() {
//     const { navigate } = this.props.navigation;
//     return (
//       <Container style={{ backgroundColor: "#fff" }}>
//         <StatusBar barStyle="default" />

//         <Content
//           padder
//           refreshControl={
//             <RefreshControl
//               refreshing={this.props.moves.isFetching}
//               onRefresh={() => this.props.fetchMyMoves(navigate)}
//             />
//           }
//         >
//           {/* TODO: Create a new component: Empty row to receive a string props */}
//           {this.props.moves.data &&
//             !this.props.moves.isFetching &&
//             this.props.moves.data.length === 0 && <NoMoves />}

//           {this.props.moves.data &&
//             !this.props.moves.isFetching &&
//             this.props.moves.data.length > 0 &&
//             this.state.fontLoaded &&
//             this.props.moves.data.map((move, idx) => (
//               <View
//                 key={move.id}
//                 style={{
//                   borderColor: "#ccc",
//                   borderRadius: 8,
//                   borderWidth: 1,
//                   marginBottom: 16,
//                   overflow: "hidden"
//                 }}
//               >
//                 {/** {this.renderTodayDivider(idx)} */}

//                 <TouchableOpacity
//                   onPress={() =>
//                     this.props.navigation.navigate("MoveDetail", {
//                       id: move.id,
//                       contractName: move.contract_name,
//                       color: move.color,
//                       clientName: move.client_name,
//                       unconfirmed: move.unconfirmed,
//                       moveTime: move.move_time,
//                       received: move.received,
//                       stage: move.stage,
//                       subStage: move.sub_stage,
//                       isStart: move.is_start_app,
//                       isStop: move.is_stop_app,
//                       invoiceSent: move.invoice_sent,
//                       invoiceAccepted: move.invoice_accepted,
//                       payment: move.payment
//                     })
//                   }
//                 >
//                   {/* TODO: Set styles inside styles.cardList */}
//                   <Card
//                     pointerEvents="none"
//                     button
//                     style={{
//                       backgroundColor: "transparent",
//                       borderWidth: 0,
//                       marginTop: 0,
//                       marginBottom: 0,
//                       marginLeft: 0,
//                       marginRight: 0,
//                       borderColor: "transparent",
//                       shadowColor: null,
//                       shadowOffset: null,
//                       shadowOpacity: null,
//                       shadowRadius: null,
//                       elevation: null
//                     }}
//                   >
//                     <CardItem
//                       header
//                       style={[
//                         Platform.OS === "ios"
//                           ? styles.cardItemIOS
//                           : styles.cardItemAndroid,
//                         { backgroundColor: move.color }
//                       ]}
//                     >
//                       <Text style={styles.cardHeaderText}>
//                         {getFormattedDate(move.move_time)}
//                         {move.client_name}
//                       </Text>
//                     </CardItem>

//                     {/* TODO: Set styles inside styles.cardList */}
//                     <CardItem
//                       style={{
//                         paddingTop: 5,
//                         borderBottomLeftRadius: 8,
//                         borderBottomRightRadius: 8
//                       }}
//                     >
//                       <Body>
//                         {move.unconfirmed ? (
//                           <Text style={styles.cardConfirmationText}>
//                             <FontAwesome
//                               name="exclamation-triangle"
//                               size={12}
//                               color="#e74c3c"
//                             />
//                             {` Unconfirmed by ${move.unconfirmed}`}
//                             {this.isGreaterThan24Hours(move.book_date)}
//                           </Text>
//                         ) : null}

//                         <Text style={styles.cardBasicInfo}>
//                           {move.truck_name}
//                           {move.minimum_time !== ""
//                             ? `${move.minimum_time} hours`
//                             : " "}
//                         </Text>
//                         {move.driver ||
//                         move.mover_2_name ||
//                         move.mover_3_name ? (
//                           <Text style={styles.cardCollaborators}>
//                             {getCommaSeparatedValues(
//                               move.lead_name,
//                               move.mover_2_name,
//                               move.mover_3_name
//                             )}
//                           </Text>
//                         ) : null}

//                         {move.move_type_alert_id ||
//                         move.move_source_alert_id ||
//                         move.cargo_alert_id ||
//                         move.contract_stage_alert_id ||
//                         move.start_access_alert_id ||
//                         move.stop_access_alert_id ||
//                         move.equipment_alert_id ||
//                         move.time_alert_id ||
//                         move.payment_alert_id ? (
//                           <Text style={styles.cardFooterText}>
//                             <Ionicons
//                               name="md-alert"
//                               size={15}
//                               color="#F44336"
//                             />
//                             {getCommaSeparatedValues(
//                               move.move_type_alert_id,
//                               move.move_source_alert_id,
//                               move.cargo_alert_id,
//                               move.contract_stage_alert_id,
//                               move.start_access_alert_id,
//                               move.stop_access_alert_id,
//                               move.equipment_alert_id,
//                               move.time_alert_id,
//                               move.payment_alert_id
//                             )}
//                           </Text>
//                         ) : null}
//                       </Body>
//                     </CardItem>
//                   </Card>
//                 </TouchableOpacity>
//               </View>
//             ))}
//         </Content>
//       </Container>
//     );
//   }
// }

// MovesScreen.navigationOptions = () => ({
//   headerShown: false
// });

// export default withNavigationFocus(MovesScreen);
