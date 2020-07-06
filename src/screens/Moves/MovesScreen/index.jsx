/* eslint-disable react/jsx-indent */
/* eslint-disable react/destructuring-assignment */
import React, { useEffect, useState } from "react";
import * as Font from "expo-font";
import { Container, Content, View } from "native-base";
import { useDispatch } from "react-redux";
import { RefreshControl, StatusBar } from "react-native";

import BookedFilter from "./Filters/booked";
import CompleteFilter from "./Filters/complete";
import LeadFilter from "./Filters/lead";

import { scheduleAvailableAction } from "../../../actions/Schedule/scheduleActions";

import NoMoves from "./NoMoves";
import Cards from "./cards";

const robotoRegular = require("../../../assets/fonts/Roboto-Regular.ttf");
const robotoBold = require("../../../assets/fonts/Roboto-Bold.ttf");

function MovesScreen({
  fetchMyMoves,
  headerOpen,
  headerSearchStatus,
  headerType,
  isFocused,
  moves,
  navigation,
  route
}) {
  const [fontLoaded, setFontLoaded] = useState(false);
  const { navigate } = navigation;

  const dispatch = useDispatch();

  async function loadFont() {
    await Font.loadAsync({
      "roboto-regular": robotoRegular,
      "roboto-bold": robotoBold
    });
    // Set fontLoaded to true when Fonts is loaded
    setFontLoaded(true);
  }

  useEffect(() => {
    loadFont();
    // Fetch moves from action, dispatching Actions
    fetchMyMoves(navigate);
    dispatch(scheduleAvailableAction());
  }, []);

  useEffect(() => {
    if (isFocused) {
      fetchMyMoves(navigate);
    }
  }, [isFocused]);

  /**
   * This function return 'for over 24 hours' if the diff between Today and moveTime
   * is greater than 24 hour
   * @param {*} moveTime
   */
  // function isGreaterThan24Hours(moveTime) {
  //   const now = new Date();
  //   const mtime = new Date(moveTime);
  //   const diff = (now - mtime) / 1000 / 60 / 60;
  //   if (diff >= 24) {
  //     return "for over 24 hours";
  //   }
  //   return null;
  // }

  function refreshControl(statusRefresh, typeRefresh) {
    if (typeRefresh === "headerRefresh") {
      return (
        <RefreshControl
          refreshing={statusRefresh}
          // onRefresh={() => fetchMyMoves(navigate)}
        />
      );
    }

    return (
      <RefreshControl
        refreshing={moves.isFetching}
        onRefresh={() => fetchMyMoves(navigate)}
      />
    );
  }

  function returnHeader(headerTypeLocal) {
    if (headerTypeLocal === "lead") {
      return <LeadFilter moves={moves.data} />;
    }
    if (headerTypeLocal === "booked") {
      return <BookedFilter />;
    }

    if (headerTypeLocal === "complete") {
      return <CompleteFilter />;
    }

    return null;
  }

  return (
    <Container style={{ backgroundColor: "#fff" }}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" translucent />

      {headerOpen ? returnHeader(headerType) : null}

      <Content
        padder
        refreshControl={
          headerSearchStatus
            ? refreshControl(headerSearchStatus, "headerRefresh")
            : refreshControl(moves.isFetching, "movesRefresh")
        }
      >
        {moves.data && !moves.isFetching && moves.data.length === 0 && (
          <NoMoves />
        )}

        {moves.data &&
        !moves.isFetching &&
        moves.data.length > 0 &&
        fontLoaded &&
        route?.name === "BOOKED" &&
        moves?.data
          ? moves.data
              .sort((a, b) => new Date(b.move_time) - new Date(a.move_time))
              .map(move => (
                <View key={move.move_id}>
                  <Cards
                    move={move}
                    navigation={navigation}
                    navigate={navigate}
                    route={route}
                    headerType={headerType}
                    headerOpen={headerOpen}
                  />
                </View>
              ))
          : moves?.data &&
            moves.data.map(move => (
              <View key={move.move_id}>
                <Cards
                  key={move.move_id}
                  move={move}
                  navigation={navigation}
                  navigate={navigate}
                  route={route}
                  headerType={headerType}
                  headerOpen={headerOpen}
                />
              </View>
            ))}
      </Content>
    </Container>
  );
}

MovesScreen.navigationOptions = () => ({
  headerShown: false
});

export default MovesScreen;
