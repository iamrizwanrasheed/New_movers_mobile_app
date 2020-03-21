/* eslint-disable no-unneeded-ternary */
/* eslint-disable operator-assignment */
/* eslint-disable no-plusplus */
/* eslint-disable radix */
/* eslint-disable camelcase */
import React, { useEffect, useState } from "react";
import { Modal, View, Text, Platform } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import {
  ContentPMAM,
  ContentModal,
  ChildModalNumber,
  ChildModal,
  ContentButton,
  ContentHour,
  ContentTextNumber,
  TextNumber,
  ButtonCancel,
  TextCancel,
  ButtonOk,
  TextOk,
  ContentButtonsOptions,
  TextPicker,
  ContentButtonPicker,
  ContentNumbers
} from "./styles";

export default function ButtonTimePickerTest({
  isEditable,
  value,
  is24Hour,
  title,
  type,
  handleActionButton
}) {
  const [state_modal, set_state_modal] = useState(false);
  const [hour, set_hour] = useState(0);
  const [minutes, set_minutes] = useState(0);
  const [hour_type, set_hour_type] = useState("AM");
  const [hours_options, set_hours_options] = useState(false);
  const [type_hour_selection, set_type_hour_selection] = useState("hour");
  const [number_options, set_number_options] = useState([]);

  useEffect(() => {
    if ((type === "start" || type === "stop") && value === "") {
      const d = new Date();

      let hour_for_state = d.getHours();
      const AMPM = hour_for_state >= 12 ? "PM" : "AM";
      hour_for_state = hour_for_state % 12;
      hour_for_state = hour_for_state ? hour_for_state : 12; // the hour '0' should be '12'
      set_hour(hour_for_state);
      set_minutes(d.getMinutes());
      set_hour_type(AMPM);
    }

    if (value.indexOf(":") !== -1) {
      const [hour_sub, minutes_sub] = value.split(":");
      set_hour(parseInt(hour_sub));

      if (minutes_sub.length > 2) {
        const [new_minutes_fix, new_type_hour] = minutes_sub.split(" ");
        set_minutes(parseInt(new_minutes_fix));
        set_hour_type(new_type_hour);
      } else {
        set_minutes(parseInt(minutes_sub));
      }
    }
  }, [value]);

  function changeHour(option) {
    const result = type === "start" || type === "stop";
    const limit_up = result ? 11 : 22;
    const limit_down = result ? 2 : 1;

    if (option === "sum") {
      if (hour > limit_up) {
        set_hour(result ? 1 : 0);
        set_hour_type(hour_type === "AM" ? "PM" : "AM");
      } else {
        set_hour(hour + 1);
      }
    } else if (hour < limit_down) {
      set_hour(limit_up + 1);
      set_hour_type(hour_type === "AM" ? "PM" : "AM");
    } else {
      set_hour(hour - 1);
    }
  }

  function changeMinutes(option) {
    if (option === "sum") {
      if (minutes > 58) {
        set_minutes(0);
      } else {
        set_minutes(minutes + 1);
      }
    } else if (minutes < 1) {
      set_minutes(59);
    } else {
      set_minutes(minutes - 1);
    }
  }

  function Accept() {
    set_state_modal(false);

    const today = new Date();
    const dd = String(today.getDate()).padStart(2, "0");
    const mm = String(today.getMonth() + 1).padStart(2, "0"); // January is 0!
    const yyyy = today.getFullYear();

    const hourFix = hour < 10 ? `0${hour}` : hour;

    const minuteFix = minutes < 10 ? `0${minutes}` : minutes;

    const date = new Date(
      type === "start" || type === "stop"
        ? `${yyyy}/${mm}/${dd} ${hourFix}:${minuteFix} ${hour_type}`
        : `${yyyy}/${mm}/${dd} ${hourFix}:${minuteFix}`
    );

    handleActionButton(type, date);
  }

  function Cancel() {
    set_state_modal(false);
  }

  function openModal() {
    if (isEditable) {
      set_state_modal(true);
    }
  }

  function changeHourType() {
    if (hour_type === "AM") {
      set_hour_type("PM");
    } else {
      set_hour_type("AM");
    }
  }

  function openOptionsHour(options) {
    set_hours_options(!hours_options);

    const array_numbers = [];
    if (options === "hour") {
      const limit = type === "start" || type === "stop" ? 12 : 24;
      for (let i = 0; i < limit; i++) {
        if (limit === 12 && i === 0) {
          array_numbers.push(`${limit}`);
        } else if (i < 10) {
          array_numbers.push(`0${i}`);
        } else {
          array_numbers.push(`${i}`);
        }
      }
    } else {
      let i = 0;
      array_numbers.push(`00`);
      while (i < 55) {
        i += 5;
        if (i < 10) {
          array_numbers.push(`0${i}`);
        } else {
          array_numbers.push(`${i}`);
        }
      }
    }
    set_number_options(array_numbers);
    set_type_hour_selection(options);
  }

  function selectNumberOptions(selected_number) {
    if (type_hour_selection === "hour") {
      set_hour(parseInt(selected_number));
    } else {
      set_minutes(parseInt(selected_number));
    }
    set_hours_options(!hours_options);
  }

  return (
    <View>
      <ContentButtonPicker
        activeOpacity={0.5}
        underlayColor="#c2c2c2"
        onPress={openModal}
      >
        <TextPicker style={{ fontSize: 16, marginLeft: 5 }}>
          {value || title}
        </TextPicker>
      </ContentButtonPicker>

      <Modal animationType="fade" transparent visible={state_modal}>
        <ContentModal>
          {hours_options ? (
            <ChildModalNumber isIOs={Platform.ios}>
              {number_options.map(item => (
                <ContentNumbers
                  key={item}
                  onPress={() => selectNumberOptions(item)}
                >
                  <TextPicker>{item}</TextPicker>
                </ContentNumbers>
              ))}
            </ChildModalNumber>
          ) : (
            <ChildModal>
              <ContentHour>
                <View>
                  <ContentButton
                    activeOpacity={0.5}
                    underlayColor="#c2c2c2"
                    onPress={() => changeHour("sum")}
                  >
                    <Ionicons name="ios-arrow-up" size={30} color="gray" />
                  </ContentButton>

                  <ContentTextNumber
                    activeOpacity={0.5}
                    underlayColor="#c2c2c2"
                    onPress={() => openOptionsHour("hour")}
                  >
                    <TextNumber>{hour < 10 ? `0${hour}` : hour}</TextNumber>
                  </ContentTextNumber>

                  <ContentButton
                    activeOpacity={0.5}
                    underlayColor="#c2c2c2"
                    onPress={() => changeHour("subtraction")}
                  >
                    <Ionicons name="ios-arrow-down" size={30} color="gray" />
                  </ContentButton>
                </View>

                <View
                  style={{ width: !is24Hour ? 50 : 100, alignItems: "center" }}
                >
                  <Text style={{ fontSize: 20 }}>:</Text>
                </View>

                <View>
                  <ContentButton
                    activeOpacity={0.5}
                    underlayColor="#c2c2c2"
                    onPress={() => changeMinutes("sum")}
                  >
                    <Ionicons name="ios-arrow-up" size={30} color="gray" />
                  </ContentButton>

                  <ContentTextNumber
                    activeOpacity={0.5}
                    underlayColor="#c2c2c2"
                    onPress={() => openOptionsHour("minutes")}
                  >
                    <TextNumber>
                      {minutes < 10 ? `0${minutes}` : minutes}
                    </TextNumber>
                  </ContentTextNumber>

                  <ContentButton
                    activeOpacity={0.5}
                    underlayColor="#c2c2c2"
                    onPress={() => changeMinutes("subtraction")}
                  >
                    <Ionicons name="ios-arrow-down" size={30} color="gray" />
                  </ContentButton>
                </View>

                {!is24Hour ? (
                  <View>
                    <ContentPMAM
                      activeOpacity={0.5}
                      underlayColor="#c2c2c2"
                      onPress={changeHourType}
                    >
                      <TextOk>{hour_type}</TextOk>
                    </ContentPMAM>
                  </View>
                ) : null}
              </ContentHour>
              <ContentButtonsOptions>
                <ButtonCancel
                  style={
                    Platform.OS === "ios"
                      ? {
                          shadowOpacity: 0.3,
                          shadowRadius: 3,
                          shadowOffset: {
                            height: 0,
                            width: 0
                          }
                        }
                      : { elevation: 5 }
                  }
                  onPress={() => Cancel()}
                >
                  <TextCancel>Cancel</TextCancel>
                </ButtonCancel>

                <ButtonOk
                  style={
                    Platform.OS === "ios"
                      ? {
                          shadowOpacity: 0.3,
                          shadowRadius: 3,
                          shadowOffset: {
                            height: 0,
                            width: 0
                          }
                        }
                      : { elevation: 5 }
                  }
                  onPress={() => Accept()}
                >
                  <TextOk>Accept</TextOk>
                </ButtonOk>
              </ContentButtonsOptions>
            </ChildModal>
          )}
        </ContentModal>
      </Modal>
    </View>
  );
}
