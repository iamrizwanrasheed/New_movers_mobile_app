/* eslint-disable react/jsx-indent */
/* eslint-disable react/destructuring-assignment */
import React, { useEffect, useState } from "react";
import * as Font from "expo-font";

import { Container, Content, View } from "native-base";
import { FlatList, RefreshControl, StatusBar } from "react-native";
import { useDispatch } from "react-redux";

import { getDataSuccess } from "../../../actions/Moves/movesAction";

import NoMoves from "./NoMoves";
import Cards from "./cards";

const robotoRegular = require("../../../assets/fonts/Roboto-Regular.ttf");
const robotoBold = require("../../../assets/fonts/Roboto-Bold.ttf");

function MovesScreen({ navigation, route, fetchMyMoves, isFocused, moves }) {
  const [fontLoaded, setFontLoaded] = useState(false);
  const [itemPosition, setItemPosition] = useState(20);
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

  function fetchAllBeers() {
    // const { page } = this.state;
    // const URL = `/beers?page=${page}&per_page=10`;
    if (route?.name === "Past Moves") {
      dispatch(
        getDataSuccess("PAST_MOVES", [...moves.data, ...moves.data], -1)
      );
    } else {
      dispatch(getDataSuccess("MOVES", [...moves.data, ...moves.data], -1));
    }
    setFontLoaded(false);
  }

  function handleLoadMore() {
    setFontLoaded(true);
    setItemPosition(itemPosition + 10);
    fetchAllBeers();
  }

  return (
    <Container style={{ backgroundColor: "#fff" }}>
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
              <View key={item.id}>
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
            initialNumToRender={10}
          />
        ) : (
          <FlatList
            data={moves.data}
            renderItem={({ item }) => (
              <View key={item.id}>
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
            initialNumToRender={10}
          />
          // first
          // moves.data
          //     .sort((a, b) => new Date(b.move_time) - new Date(a.move_time))
          //     .map(move => (
          //       <View key={move.id}>
          //         <Cards
          //           move={move}
          //           navigation={navigation}
          //           navigate={navigate}
          //           route={route}
          //         />
          //       </View>
          //     ))

          // second
          //   moves.data.map(move => (
          //     <View key={move.id}>
          //       <Cards
          //         key={move.id}
          //         move={move}
          //         navigation={navigation}
          //         navigate={navigate}
          //         route={route}
          //       />
          //     </View>
          //   ))
        )}
      </Content>
    </Container>
  );
}

MovesScreen.navigationOptions = () => ({
  headerShown: false
});

export default MovesScreen;
