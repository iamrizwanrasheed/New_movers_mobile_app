/* eslint-disable react/jsx-indent */
/* eslint-disable react/destructuring-assignment */
import React, { useEffect, useState } from "react";
import * as Font from "expo-font";
import { Container, Content, View } from "native-base";
import { useDispatch } from "react-redux";
import { FlatList, RefreshControl, StatusBar } from "react-native";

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
  fetchMyMovesForScroll,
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
    if (headerType === "") {
      fetchMyMoves(navigate);
    }
    dispatch(scheduleAvailableAction());
  }, []);

  useEffect(() => {
    const unsubscribe = navigation.addListener("focus", () => {
      if (headerType === "") {
        fetchMyMoves(navigate);
      }
    });

    return unsubscribe;
  }, [navigation]);

  useEffect(() => {
    if (isFocused) {
      if (headerType === "") {
        fetchMyMoves(navigate);
      }
    }
  }, [isFocused]);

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

  function handleLoadMore(headerTypeLocale) {
    if (headerTypeLocale === "" && !moves.notCall) {
      fetchMyMovesForScroll(navigate, moves.pageNumber + 1, [...moves.data]);
    }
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
        moves?.data ? (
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
                  headerType={headerType}
                  headerOpen={headerOpen}
                />
              </View>
            )}
            onEndReached={() => handleLoadMore(headerType)}
            onEndReachedThreshold={0.5}
            initialNumToRender={20}
            keyExtractor={(item, index) => {
              return `${item.id}-${index}-${route?.name}`;
            }}
          />
        ) : (
          <FlatList
            data={moves.data}
            renderItem={({ item }) => (
              <View key={`${item.id}-`}>
                <Cards
                  key={item.id}
                  move={item}
                  navigation={navigation}
                  navigate={navigate}
                  route={route}
                  headerType={headerType}
                  headerOpen={headerOpen}
                />
              </View>
            )}
            onEndReached={() => handleLoadMore(headerType)}
            onEndReachedThreshold={0.5}
            initialNumToRender={20}
            keyExtractor={(item, index) => {
              return `${item.id}-${index}-${route?.name}`;
            }}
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
