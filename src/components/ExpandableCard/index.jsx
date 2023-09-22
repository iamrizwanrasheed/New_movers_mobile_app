/* eslint-disable consistent-return */
/* eslint-disable camelcase */
/* eslint-disable no-underscore-dangle */
import React, { useEffect, useState } from "react";
import { Card, CardItem, View, Icon } from "native-base";
import { Text, TouchableOpacity, Animated, ActivityIndicator } from "react-native";
import { FontAwesome5 } from "@expo/vector-icons";
import {Colors} from "../../constants/colors";
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

import styles from "./stylesNatives";

const blueBookamove = "#4285f4";
function ExpandableCard({
  // news
  cardType,
  children,
  clearData,
  currentConteShow,
  icon,
  info,
  move,
  saveData,
  showContent,
  showCardExpand,
  showExpandHow,
  showExpandMoney,
  showExpandWhat,
  showExpandWhen,
  showExpandWhere,
  showExpandWho,
  showSaveHow,
  showSaveWhat,
  showSaveWhen,
  showSaveWhere,
  showSaveWho,
  showSaveReview,
  showExpandReview,
  submitData,
  title,
  setLoadingfun,
  setCardTypefun,
  setStateDatafun,
  setShowSavefun,
  stateData,
  visible
}) {
  const [stateTitle, setStateTitle] = useState("");
  const [stateIcon, setStateIcon] = useState("");
  const [stateInfo, setStateInfo] = useState("");
  const [expanded, setExpanded] = useState(false);
  const [animation, setAnimation] = useState(new Animated.Value(64));
  const [maxHeight, setMaxHeight] = useState(0);
  const [minHeight, setMinHeight] = useState(64);
  const [stateMove, setStateMove] = useState({});

  if (showContent === "who" && currentConteShow === "who") {
    const initialValue = showExpandWho ? maxHeight + minHeight : minHeight;
    const finalValue = showExpandWho ? minHeight : maxHeight + minHeight;

    animation.setValue(initialValue);
    Animated.spring(animation, {
      toValue: finalValue,
      friction: 10,
      useNativeDriver: false,
    }).start();

    clearData("who");
  }

  if (showContent === "what" && currentConteShow === "what") {
    const initialValue = showExpandWhat ? maxHeight + minHeight : minHeight;
    const finalValue = showExpandWhat ? minHeight : maxHeight + minHeight;

    animation.setValue(initialValue);
    Animated.spring(animation, {
      toValue: finalValue,
      friction: 10,
      useNativeDriver: false,
    }).start();

    clearData("what");
  }

  if (showContent === "where" && currentConteShow === "where") {
    const initialValue = showExpandWhere ? maxHeight + minHeight : minHeight;
    const finalValue = showExpandWhere ? minHeight : maxHeight + minHeight;

    animation.setValue(initialValue);
    Animated.spring(animation, {
      toValue: finalValue,
      useNativeDriver: false,
      friction: 10
    }).start();

    clearData("where");
  }

  if (showContent === "when" && currentConteShow === "when") {
    const initialValue = showExpandWhen ? maxHeight + minHeight : minHeight;
    const finalValue = showExpandWhen ? minHeight : maxHeight + minHeight;

    animation.setValue(initialValue);
    Animated.spring(animation, {
      toValue: finalValue,
      useNativeDriver: false,
      friction: 10
    }).start();

    clearData("when");
  }

  if (showContent === "how" && currentConteShow === "how") {
    const initialValue = showExpandHow ? maxHeight + minHeight : minHeight;
    const finalValue = showExpandHow ? minHeight : maxHeight + minHeight;

    animation.setValue(initialValue);
    Animated.spring(animation, {
      toValue: finalValue,
      useNativeDriver: false,
      friction: 10
    }).start();

    clearData("how");
  }

  if (showContent === "money" && currentConteShow === "money") {
    const initialValue = showExpandMoney ? maxHeight + minHeight : minHeight;
    const finalValue = showExpandMoney ? minHeight : maxHeight + minHeight;

    animation.setValue(initialValue);
    Animated.spring(animation, {
      toValue: finalValue,
      useNativeDriver: false,
      friction: 10
    }).start();

    clearData("money");
  }

  if (showContent === "review" && currentConteShow === "review") {
    const initialValue = showExpandReview ? maxHeight + minHeight : minHeight;
    const finalValue = showExpandReview ? minHeight : maxHeight + minHeight;

    animation.setValue(initialValue);
    Animated.spring(animation, {
      toValue: finalValue,
      useNativeDriver: false,
      friction: 10
    }).start();

    clearData("review");
  }

  function toggle() {
    const initialValue = expanded ? maxHeight + minHeight : minHeight;
    const finalValue = expanded ? minHeight : maxHeight + minHeight;

    setExpanded(!expanded);
    animation.setValue(initialValue);
    Animated.spring(animation, {
      toValue: finalValue,
      useNativeDriver: false,
      friction: 10
    }).start();
  }

  useEffect(() => {
    setStateMove(move);
    setStateTitle(title);
    setStateIcon(icon);
    setStateInfo(info);
  }, []);

  useEffect(() => {
    if (info !== stateInfo) {
      setStateInfo(info);
    }

    if (
      (move?.packing_selected !== stateMove?.packing_selected ||
        move?.other_cost_selected !== stateMove?.other_cost_selected ||
        move?.surchage_selected !== stateMove?.surchage_selected ||
        move?.tip_selected !== stateMove?.tip_selected ||
        move?.fuel_cost_selected !== stateMove?.fuel_cost_selected ||
        move?.ferries_selected !== stateMove?.ferries_selected ||
        move?.settlement_selected !== stateMove?.settlement_selected ||
        move?.insurance_selected !== stateMove?.insurance_selected ||
        move?.stair_charge_selected !== stateMove?.stair_charge_selected ||
        move?.discount_selected !== stateMove?.discount_selected ||
        move?.discount2_selected !== stateMove?.discount2_selected ||
        move?.discount3_selected !== stateMove?.discount3_selected ||
        move?.three_p_cash_discount_selected !==
          stateMove?.three_p_cash_discount_selected ||
        move?.amountthree_p_cash_discount !==
          stateMove?.amountthree_p_cash_discount ||
        move?.five_p_seniors_discount_selected !==
          stateMove?.five_p_seniors_discount_selected) &&
      title === "Money"
    ) {
      setStateMove(move);
      toggle();
    }
  }, [title, icon, info, move]);

  function _setMaxHeight(event) {
    setMaxHeight(event.nativeEvent.layout.height);
  }

  function _setMin_height(event) {
    setMinHeight(event.nativeEvent.layout.height);
    setAnimation(new Animated.Value(event.nativeEvent.layout.height));
  }
  return (
    <Animated.View
      style={[
        styles.container,
        { height: animation, transform: [{ translateX: 0 }] }
      ]}
    >
      <View style={styles.cardWrapper}>
        <Card style={styles.modifiedCard}>
          {/* Card Header container */}
          <TouchableOpacity
            onPress={() => {
              showCardExpand(showContent);
            }}
          >
            <View
              style={styles.cardHeaderContainer}
              onLayout={_setMin_height}
            >
              {/* Title container */}
              <View style={styles.titleContainer}>
                <View style={styles.cardIcon}>

                  <MaterialCommunityIcons 
                    name={stateIcon || "question"}
                    size={24}
                    color= {Colors.blue4}
                  />
                </View>
                <Text style={styles.title}>{stateTitle}</Text>
                {/* {stateInfo && !expanded ? (
                  <Text style={{ fontWeight: "bold" }}>{stateInfo}</Text>
                ) : null} */}
                {stateInfo && showContent === "who" && showSaveWho === false ? (
                  <View style={styles.infoWrapper}>
                    <Text style={styles.textBold}>{stateInfo}</Text>
                  </View>
                ) : null}

                {stateInfo &&
                showContent === "where" &&
                showSaveWhere === false ? (
                  <View style={styles.infoWrapper}>
                    <Text style={styles.textBold}>{stateInfo}</Text>
                  </View>
                ) : null}

                {stateInfo &&
                showContent === "when" &&
                showSaveWhen === false ? (
                  <View style={styles.infoWrapper}>
                    <Text style={styles.textBold}>{stateInfo}</Text>
                  </View>
                ) : null}

                {stateInfo &&
                showContent === "what" &&
                showSaveWhat === false ? (
                  <View style={styles.infoWrapper}>
                    <Text style={styles.textBold}>{stateInfo}</Text>
                  </View>
                ) : null}

                {stateInfo && showContent === "how" && showSaveHow === false ? (
                  <View style={styles.infoWrapper}>
                    <Text style={styles.textBold}>{stateInfo}</Text>
                  </View>
                ) : null}

                {stateInfo && showContent === "money" ? (
                  !visible ? <View style={styles.infoWrapper}>
                    <Text style={styles.textBold}>{stateInfo}</Text>
                  </View> : <ActivityIndicator size={26} color={Colors.blue4}></ActivityIndicator>
                ) : null}

                {stateInfo &&
                showContent === "review" &&
                showSaveReview === false ? (
                  <View style={styles.infoWrapper}>
                    <Text style={styles.textBold}>{stateInfo}</Text>
                  </View>
                ) : null}

                {cardType === "who" && showSaveWho === true ? (
                  <TouchableOpacity
                    style={{ position: "absolute", right: 10 }}
                    onPress={() => {
                      submitData(
                        setLoadingfun,
                        setCardTypefun,
                        setShowSavefun,
                        setStateDatafun,
                        stateData,
                        saveData
                      );
                    }}
                  >
                    <Text style={{ color: blueBookamove, fontWeight: "700" }}>
                      <Icon
                        style={{
                          fontSize: 16,
                          textAlign: "right",
                          color: blueBookamove
                        }}
                        type="FontAwesome5"
                        name="check"
                      />
                      {`  SAVE`}
                    </Text>
                  </TouchableOpacity>
                ) : null}

                {cardType === "where" && showSaveWhere === true ? (
                  <TouchableOpacity
                    style={{ position: "absolute", right: 10 }}
                    onPress={() => {
                      submitData(
                        setLoadingfun,
                        setCardTypefun,
                        setShowSavefun,
                        setStateDatafun,
                        stateData,
                        saveData
                      );
                    }}
                  >
                    <Text style={{ color: blueBookamove, fontWeight: "700" }}>
                      <Icon
                        style={{
                          fontSize: 16,
                          textAlign: "right",
                          color: blueBookamove
                        }}
                        type="FontAwesome5"
                        name="check"
                      />
                      {`  SAVE`}
                    </Text>
                  </TouchableOpacity>
                ) : null}

                {cardType === "when" && showSaveWhen === true ? (
                  <TouchableOpacity
                    style={{ position: "absolute", right: 10 }}
                    onPress={() => {
                      submitData(
                        setLoadingfun,
                        setCardTypefun,
                        setShowSavefun,
                        setStateDatafun,
                        stateData,
                        saveData
                      );
                    }}
                  >
                    <Text style={{ color: blueBookamove, fontWeight: "700" }}>
                      <Icon
                        style={{
                          fontSize: 16,
                          textAlign: "right",
                          color: blueBookamove
                        }}
                        type="FontAwesome5"
                        name="check"
                      />
                      {`  SAVE`}
                    </Text>
                  </TouchableOpacity>
                ) : null}

                {cardType === "what" && showSaveWhat === true ? (
                  <TouchableOpacity
                    style={{ position: "absolute", right: 10 }}
                    onPress={() => {
                      submitData(
                        setLoadingfun,
                        setCardTypefun,
                        setShowSavefun,
                        setStateDatafun,
                        stateData,
                        saveData
                      );
                    }}
                  >
                    <Text style={{ color: blueBookamove, fontWeight: "700" }}>
                      <Icon
                        style={{
                          fontSize: 16,
                          textAlign: "right",
                          color: blueBookamove
                        }}
                        type="FontAwesome5"
                        name="check"
                      />
                      {`  SAVE`}
                    </Text>
                  </TouchableOpacity>
                ) : null}

                {cardType === "how" && showSaveHow === true ? (
                  <TouchableOpacity
                    style={{ position: "absolute", right: 10 }}
                    onPress={() => {
                      submitData(
                        setLoadingfun,
                        setCardTypefun,
                        setShowSavefun,
                        setStateDatafun,
                        stateData,
                        saveData
                      );
                    }}
                  >
                    <Text style={{ color: blueBookamove, fontWeight: "700" }}>
                      <Icon
                        style={{
                          fontSize: 16,
                          textAlign: "right",
                          color: blueBookamove
                        }}
                        type="FontAwesome5"
                        name="check"
                      />
                      {`  SAVE`}
                    </Text>
                  </TouchableOpacity>
                ) : null}

                {cardType === "review" && showSaveReview === true ? (
                  <TouchableOpacity
                    style={{ position: "absolute", right: 10 }}
                    onPress={() => {
                      submitData(
                        setLoadingfun,
                        setCardTypefun,
                        setShowSavefun,
                        setStateDatafun,
                        stateData,
                        saveData
                      );
                    }}
                  >
                    <Text style={{ color: blueBookamove, fontWeight: "700" }}>
                      <Icon
                        style={{
                          fontSize: 16,
                          textAlign: "right",
                          color: blueBookamove
                        }}
                        type="FontAwesome5"
                        name="check"
                      />
                      {`  SAVE`}
                    </Text>
                  </TouchableOpacity>
                ) : null}
              </View>
            </View>
          </TouchableOpacity>

          {/* Card Body */}
          <CardItem style={styles.body} onLayout={_setMaxHeight}>
            {React.Children.map(children, (child, i) => {
              // Ignore the second child
              if (i > 0) return;
              return child;
            })}
          </CardItem>
        </Card>
      </View>
      {/* Alerts container */}
      <View
        style={styles.alertContainer}
        onPress={() => {
          showCardExpand(showContent);
        }}
      >
        {React.Children.map(children, (child, i) => {
          // Ignore the second child
          if (i === 0) return;
          return child;
        })}
        <Text style={{ flex: 1 }} />
      </View>
    </Animated.View>
  );
}

export default ExpandableCard;
