/* eslint-disable react/jsx-indent */
/* eslint-disable react/destructuring-assignment */
import React, { useEffect, useState } from "react";
import * as Font from "expo-font";

import { Container, Content, View } from "native-base";
import { FlatList, RefreshControl, StatusBar } from "react-native";
// import { useDispatch } from "react-redux";

// import { getDataSuccess } from "../../../actions/Moves/movesAction";

import NoMoves from "./NoMoves";
import Cards from "./cards";

const robotoRegular = require("../../../assets/fonts/Roboto-Regular.ttf");
const robotoBold = require("../../../assets/fonts/Roboto-Bold.ttf");

function MovesScreen({
  navigation,
  route,
  fetchMyMoves,
  fetchMyMovesForScroll,
  isFocused,
  moves
}) {
  const [fontLoaded, setFontLoaded] = useState(false);
  const { navigate } = navigation;

  // const dispatch = useDispatch();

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
    // dispatch(scheduleAvailableAction());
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

  function refreshControl() {
    return (
      <RefreshControl
        refreshing={moves.isFetching}
        onRefresh={() => fetchMyMoves(navigate)}
      />
    );
  }

  function handleLoadMore() {
    console.log("entre");
    fetchMyMovesForScroll(navigate, moves.pageNumber, [...moves.data]);
  }

  return (
    <Container
      style={{ backgroundColor: "#fff", flex: 1 }}
      contentContainerStyle={{ flex: 1 }}
    >
      <StatusBar barStyle="dark-content" backgroundColor="#fff" translucent />

      <Content padder refreshControl={refreshControl()}>
        {moves.data && !moves.isFetching && moves.data.length === 0 && (
          <NoMoves />
        )}

        {moves.data &&
        !moves.isFetching &&
        moves.data.length > 0 &&
        fontLoaded &&
        route?.name === "Past Moves" ? (
          <FlatList
            data={moves.data.sort(
              (a, b) => new Date(b.move_time) - new Date(a.move_time)
            )}
            renderItem={({ item }) => (
              <View key={`${item.id}-${new Date(item.move_time)}`}>
                <Cards
                  move={item}
                  navigation={navigation}
                  navigate={navigate}
                  route={route}
                />
              </View>
            )}
            onEndReached={handleLoadMore}
            onEndReachedThreshold={0.5}
            initialNumToRender={20}
          />
        ) : (
          <FlatList
            data={moves.data}
            renderItem={({ item }) => (
              <View key={`${item.id}-${new Date(item.move_time)}`}>
                <Cards
                  key={item.id}
                  move={item}
                  navigation={navigation}
                  navigate={navigate}
                  route={route}
                />
              </View>
            )}
            onEndReached={handleLoadMore}
            onEndReachedThreshold={0.5}
            initialNumToRender={20}
          />
        )}
      </Content>
    </Container>
  );
}

MovesScreen.navigationOptions = () => ({
  headerShown: false
});

export default MovesScreen;
