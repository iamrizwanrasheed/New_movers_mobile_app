/* eslint-disable consistent-return */
/* eslint-disable camelcase */
/* eslint-disable no-underscore-dangle */
import React, { useEffect, useState } from "react";
import { Card, CardItem, View } from "native-base";
import { Text, TouchableOpacity, Animated } from "react-native";
import { FontAwesome } from "@expo/vector-icons";

import styles from "./stylesNatives";

function ExpandableCard({ title, icon, info, move, children }) {
  const [state_title, set_state_title] = useState("");
  const [state_icon, set_state_icon] = useState("");
  const [state_info, set_state_info] = useState("");
  const [expanded, set_expanded] = useState(false);
  const [animation, set_animation] = useState(new Animated.Value(50));
  const [max_height, set_max_height] = useState(0);
  const [min_height, set_min_height] = useState(0);
  const [state_move, set_state_move] = useState({});

  function toggle() {
    const initialValue = expanded ? max_height + min_height : min_height;

    const finalValue = expanded ? min_height : max_height + min_height;

    set_expanded(!expanded);

    animation.setValue(initialValue);
    Animated.spring(animation, {
      toValue: finalValue,
      friction: 10
    }).start();
  }

  useEffect(() => {
    set_state_move(move);
    set_state_title(title);
    set_state_icon(icon);
    set_state_info(info);
  }, []);

  useEffect(() => {
    if (info !== state_info) {
      set_state_info(info);
    }

    if (
      (move.packing_selected !== state_move.packing_selected ||
        move.other_cost_selected !== state_move.other_cost_selected ||
        move.surchage_selected !== state_move.surchage_selected ||
        move.tip_selected !== state_move.tip_selected ||
        move.fuel_cost_selected !== state_move.fuel_cost_selected ||
        move.ferries_selected !== state_move.ferries_selected ||
        move.settlement_selected !== state_move.settlement_selected ||
        move.insurance_selected !== state_move.insurance_selected ||
        move.stair_charge_selected !== state_move.stair_charge_selected ||
        move.discount_selected !== state_move.discount_selected ||
        move.discount2_selected !== state_move.discount2_selected ||
        move.discount3_selected !== state_move.discount3_selected ||
        move.three_p_cash_discount_selected !==
          state_move.three_p_cash_discount_selected ||
        move.amountthree_p_cash_discount !==
          state_move.amountthree_p_cash_discount ||
        move.five_p_seniors_discount_selected !==
          state_move.five_p_seniors_discount_selected) &&
      title === "Money"
    ) {
      set_state_move(move);
      toggle();
    }
  }, [title, icon, info, move]);

  function _setMax_height(event) {
    set_max_height(event.nativeEvent.layout.height);
  }

  function _setMin_height(event) {
    set_min_height(event.nativeEvent.layout.height);
    set_animation(new Animated.Value(event.nativeEvent.layout.height));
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
          <TouchableOpacity onPress={toggle}>
            <CardItem
              style={styles.cardHeaderContainer}
              onLayout={_setMin_height}
            >
              {/* Title container */}
              <View style={styles.titleContainer}>
                <FontAwesome
                  name={state_icon || "support"}
                  size={16}
                  color="#7a7a7a"
                />
                <Text style={styles.title}>{state_title}</Text>
                {state_info && !expanded ? (
                  <Text style={{ fontWeight: "bold" }}>{state_info}</Text>
                ) : null}
              </View>
            </CardItem>
          </TouchableOpacity>

          {/* Card Body */}
          <CardItem style={styles.body} onLayout={_setMax_height}>
            {React.Children.map(children, (child, i) => {
              // Ignore the second child
              if (i > 0) return;
              return child;
            })}
          </CardItem>
        </Card>
      </View>
      {/* Alerts container */}
      <View style={styles.alertContainer} onPress={toggle}>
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
