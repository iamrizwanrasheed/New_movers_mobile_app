/* eslint-disable react/jsx-indent */
/* eslint-disable react/destructuring-assignment */
import React, { useEffect, useState } from "react";
import * as Font from "expo-font";
import { Container, Content, View } from "native-base";
import { useDispatch } from "react-redux";
import { RefreshControl, StatusBar } from "react-native";
import { FlashList } from "@shopify/flash-list";

import BookedFilter from "./Filters/booked";
import CompleteFilter from "./Filters/complete";
import LeadFilter from "./Filters/lead";

import { scheduleAvailableAction } from "../../../actions/Schedule/scheduleActions";

import NoMoves from "./NoMoves";
import Cards from "./cards";
import reactotron from "reactotron-react-native";
import {Colors} from '../../../constants/colors.js';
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
  route,
  screen
}) {
  const [fontLoaded, setFontLoaded] = useState(false);
  const { navigate } = navigation;
  reactotron.log("isFetchingStatus", moves.isFetching);
  const dispatch = useDispatch();
  let onEndReachedCalledDuringMomentum = true;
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
        refreshing={statusRefresh}
        onRefresh={() => fetchMyMoves(navigate)}
      />
    );
  }

  function handleLoadMore(headerTypeLocale) {
    if (headerTypeLocale === "" && !moves.notCall) {
      reactotron.log(
        "ftch more in " + screen + " tab called:" + headerTypeLocale
      );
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

  function FlashListRender(routeName) {
    if (routeName === "BOOKED") {
      return (
        <FlashList
          data={moves.data.sort(
            (a, b) => new Date(b.move_time) - new Date(a.move_time)
          )}
          
          renderItem={({ item }) => (
            <View>
              <Cards
                move={item}
                navigation={navigation}
                navigate={navigate}
                route={route}
                headerType={headerType}
                headerOpen={headerOpen}
                staffAndMovers={moves.staffAndMovers}
              />
            </View>
          )}
          refreshControl={
            headerSearchStatus
              ? refreshControl(headerSearchStatus, "headerRefresh")
              : refreshControl(moves.isFetching, "movesRefresh")
          }
          onMomentumScrollBegin={() => {
            onEndReachedCalledDuringMomentum = false;
          }}
          onEndReached={() => {
            if (!onEndReachedCalledDuringMomentum) {
              {
                moves.isFetching
                  ? reactotron.log("*************already fetching**********")
                  : handleLoadMore(headerType);
                onEndReachedCalledDuringMomentum = true;
              }
            }
          }}
          onEndReachedThreshold={0.5}
          initialNumToRender={20}
          keyExtractor={item => String(item?.move_id || "")}
        />
      );
    }

    return (
      <FlashList
        data={moves.data}
        // contentContainerStyle={{borderWidth:2, borderColor: Colors.blue2}}
        refreshControl={
          headerSearchStatus
            ? refreshControl(headerSearchStatus, "headerRefresh")
            : refreshControl(moves.isFetching, "movesRefresh")
        }
        renderItem={({ item }) => (
          <View>
            <Cards
              move={item}
              navigation={navigation}
              navigate={navigate}
              route={route}
              headerType={headerType}
              headerOpen={headerOpen}
              staffAndMovers={moves.staffAndMovers}
            />
          </View>
        )}
        onMomentumScrollBegin={() => {
          onEndReachedCalledDuringMomentum = false;
        }}
        onEndReached={() => {
          if (!onEndReachedCalledDuringMomentum) {
            {
              moves.isFetching
                ? reactotron.log("*************already fetching**********")
                : handleLoadMore(headerType);
              onEndReachedCalledDuringMomentum = true;
            }
          }
        }}
        onEndReachedThreshold={0.5}
        initialNumToRender={20}
        keyExtractor={item => String(item?.move_id || "")}
      />
    );
  }
  return (
    <Container style={{ backgroundColor: Colors.white }}>
      <StatusBar barStyle="light-content" backgroundColor= {Colors.blue6} translucent />

      {headerOpen ? returnHeader(headerType) : null}

      {/* <Content
        padder
        refreshControl={
          headerSearchStatus
            ? refreshControl(headerSearchStatus, "headerRefresh")
            : refreshControl(moves.isFetching, "movesRefresh")
        }
      > */}
      {moves.data && !moves.isFetching && moves.data.length === 0 && (
        <NoMoves />
      )}
      <View style={{ padding: 8, flex: 1 }}>
        {fontLoaded && moves?.data ? FlashListRender(route?.name) : null}
      </View>
      {/* </Content> */}
    </Container>
  );
}

MovesScreen.navigationOptions = () => ({
  headerShown: false
});

export default MovesScreen;
