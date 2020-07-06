/* eslint-disable camelcase */
/* eslint-disable radix */
import React from "react";
import { View, Button } from "native-base";
import { FontAwesome5 } from "@expo/vector-icons";
import { Dimensions, TextInput } from "react-native";
import { useSelector, useDispatch } from "react-redux";
import {
  cleanLead,
  cleanBooked,
  cleanComplete,
  searchInput,
  searchBooked,
  searchComplete,
  searchLead
} from "../../../actions/Moves/headerAction";

import {
  bookedMovesAction,
  completeMovesAction,
  leadsMovesAction
} from "../../../actions/Moves/movesAction";

function MovesSearchHeader({ navigation }) {
  const screenWidth = Math.round(Dimensions.get("window").width);
  const {
    accoutingflag,
    booked,
    booker,
    cancelledMoves,
    complete,
    crewMember,
    estimator,
    flag,
    headerInput,
    headerType,
    lead,
    operationsFlag,
    quote,
    review,
    salesFlag,
    supportflag,
    truck,
    unconfirmeBy,
    unpaid
  } = useSelector(state => state.headerReducer);

  const dispatch = useDispatch();

  function onChangeText(text) {
    dispatch(searchInput(text, headerType));
  }

  function closedSearch() {
    if (headerType === "lead") {
      dispatch(leadsMovesAction(navigation));
    } else if (headerType === "booked") {
      dispatch(bookedMovesAction(navigation));
    } else if (headerType === "complete") {
      dispatch(completeMovesAction(navigation));
    }

    dispatch(cleanLead());
    dispatch(cleanBooked());
    dispatch(cleanComplete());
    navigation.goBack();
  }

  function search() {
    if (headerType === "lead") {
      dispatch(searchLead({ lead, estimator, quote, salesFlag }));
    } else if (headerType === "booked") {
      dispatch(
        searchBooked({
          booked,
          booker,
          crewMember,
          unconfirmeBy,
          truck,
          cancelledMoves,
          operationsFlag
        })
      );
    } else if (headerType === "complete") {
      dispatch(
        searchComplete({
          complete,
          flag,
          review,
          unpaid,
          accoutingflag,
          supportflag
        })
      );
    }
  }

  return (
    <View
      style={{
        height: 30,
        marginLeft: -16,
        width: screenWidth,
        flexWrap: "nowrap",
        flexDirection: "row"
      }}
    >
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center"
        }}
      >
        <Button transparent onPress={() => closedSearch()}>
          <FontAwesome5 name="arrow-left" size={20} color="#aaaaaa" />
        </Button>
      </View>

      <View style={{ flex: 5, justifyContent: "center", alignItems: "center" }}>
        <TextInput
          style={{
            width: "100%",
            height: 40,
            borderColor: "#ccc",
            borderWidth: 1,
            borderRadius: 100,
            paddingLeft: 15
          }}
          placeholderTextColor="#444"
          onChangeText={text => onChangeText(text)}
          value={headerInput}
          placeholder="Search by name, ID, email, phone"
        />
      </View>

      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center"
        }}
      >
        <Button
          transparent
          style={{
            width: 40,
            height: 40,
            justifyContent: "center",
            alignItems: "center",
            backgroundColor: "#4285f4",
            borderRadius: 20
          }}
          onPress={search}
        >
          <FontAwesome5 name="search" size={20} color="#fff" />
        </Button>
      </View>
    </View>
  );
}

export default MovesSearchHeader;
