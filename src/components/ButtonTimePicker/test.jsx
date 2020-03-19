/* eslint-disable camelcase */
import React, { useState } from "react";
import { Modal, TouchableHighlight, View, Text, Platform } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import {
  ContentModal,
  ChildModal,
  ContentButton,
  ContentHour,
  ContentTextNumber,
  TextNumber,
  ButtonCancel,
  TextCancel,
  ButtonOk,
  TextOk,
  ContentButtonsOptions
} from "./styles";

export default function ButtonTimePickerTest() {
  const [state_modal, set_state_modal] = useState(false);
  const [hour, set_hour] = useState(0);
  const [minutes, set_minutes] = useState(0);

  function changeHour(option) {
    if (option === "sum") {
      if (hour > 22) {
        set_hour(0);
      } else {
        set_hour(hour + 1);
      }
    } else if (hour < 1) {
      set_hour(23);
    } else {
      set_hour(hour - 1);
    }
  }

  function changeMinutes(option) {
    if (option === "sum") {
      if (minutes > 22) {
        set_minutes(0);
      } else {
        set_minutes(minutes + 1);
      }
    } else if (minutes < 1) {
      set_minutes(23);
    } else {
      set_minutes(minutes - 1);
    }
  }

  function Accept() {
    set_state_modal(false);
  }

  function Cancel() {
    set_state_modal(false);
  }

  return (
    <View>
      <TouchableHighlight onPress={() => set_state_modal(true)}>
        <Text>Open modal</Text>
      </TouchableHighlight>

      <Modal animationType="fade" transparent visible={state_modal}>
        <ContentModal>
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
                  onPress={() => console.log("op")}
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

              <View style={{ width: 100, alignItems: "center" }}>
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
                  onPress={() => console.log("op")}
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
        </ContentModal>
      </Modal>
    </View>
  );
}
