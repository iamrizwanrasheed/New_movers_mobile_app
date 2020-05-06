/* eslint-disable camelcase */
/* eslint-disable react/destructuring-assignment */
/* eslint-disable react/no-unused-state */
import React, { useEffect, useState } from "react";
import { Linking } from "react-native";
import { View, Text, Button } from "native-base";
import Modal from "react-native-modal";

import ModalWhere from "./ModalWhere";
import {
  ContainerWhereSection,
  ContentValuesWhereLocation,
  TextAddress,
  ContentLoadingData,
  LoadingDataTouchableOpacity,
  // TextLoadingData,
  TextForButtonBlue
} from "./styles";
import styles from "./stylesNatives";

export default function WhereSection({ where, permissions }) {
  const [state_where, set_state_where] = useState(where);
  const [state_permissions, set_state_permissions] = useState(permissions);
  const [state_modal_location, set_state_modal_location] = useState(false);
  const [state_modal_location_to, set_state_modal_location_to] = useState(
    false
  );
  const [state_index_open, set_state_index_open] = useState(-1);
  const [state_index_open_to, set_state_index_open_to] = useState(-1);

  useEffect(() => {
    set_state_where(where);
    set_state_permissions(permissions);
  }, [where, permissions]);

  function toggleModalLocation(index) {
    set_state_modal_location(!state_modal_location);
    set_state_index_open(index);
  }

  function toggleModalLocationTo(index) {
    set_state_modal_location_to(!state_modal_location_to);
    set_state_index_open_to(index);
  }

  function openMaps(type) {
    switch (type) {
      case "start":
        if (
          state_where.location_from.length > 0 &&
          state_where.location_from[0].start_address
        ) {
          Linking.openURL(
            `https://www.google.com/maps/dir/?api=1&destination=${state_where.location_from[0].start_address}&travelmode=driving`
          );
        }

        // this is for test only
        // Linking.openURL(
        //   `https://www.google.com/maps/dir/?api=1&origin=${state_where.location_from[0].start_address}&destination=${state_where.location_to[0].stop_address}`
        // );

        break;
      case "stop":
        if (
          state_where.location_to.length > 0 &&
          state_where.location_to[0].stop_address
        ) {
          Linking.openURL(
            `https://www.google.com/maps/dir/?api=1&destination=${state_where.location_to[0].stop_address}&travelmode=driving`
          );
        }
        break;
      default:
        break;
    }
  }

  return (
    <ContainerWhereSection>
      {/* Location from */}

      {state_where &&
        state_where.location_from.length > 0 &&
        state_where.location_from.map((whereLocation, index) => (
          <View key={`where-location-${whereLocation.start_address}`}>
            <Text style={styles.textBold}>
              Start
              {index + 1}
            </Text>
            <ContentValuesWhereLocation>
              <Text style={styles.label}>Address</Text>
              <Text style={styles.text}>
                {!state_permissions.can_view_name_street_no
                  ? `${whereLocation.start_address.substring(4)}`
                  : `${whereLocation.start_address}`}
              </Text>
            </ContentValuesWhereLocation>

            <ContentValuesWhereLocation>
              <Text style={styles.label}>Start City</Text>
              <Text style={styles.text}>
                {!state_permissions.can_view_name_street_no
                  ? `${whereLocation.start_address.substring(4)}`
                  : `${whereLocation.city}`}
              </Text>
            </ContentValuesWhereLocation>

            <ContentValuesWhereLocation>
              <Text style={styles.label}>Access Details</Text>
              <Text style={styles.text}>{whereLocation.access_details}</Text>
            </ContentValuesWhereLocation>

            <ContentLoadingData>
              <LoadingDataTouchableOpacity
                onPress={() => toggleModalLocation(index)}
              >
                <TextForButtonBlue>Loading Details</TextForButtonBlue>
              </LoadingDataTouchableOpacity>

              <Modal
                isVisible={state_index_open === index && state_modal_location}
              >
                <ModalWhere
                  whereLocation={whereLocation}
                  toggleCloseModal={toggleModalLocation}
                />
              </Modal>
            </ContentLoadingData>
          </View>
        ))}

      {/* Location to */}
      {state_where &&
        state_where.location_to.length > 0 &&
        state_where.location_to.map((whereLocationTo, index) => (
          <View key={whereLocationTo.id}>
            <Text style={{ ...styles.textBold, marginTop: 5 }}>
              Stop
              {index + 1}
            </Text>
            <ContentValuesWhereLocation>
              <Text style={styles.label}>Address</Text>
              <Text style={styles.text}>{whereLocationTo.stop_address}</Text>
            </ContentValuesWhereLocation>

            <ContentValuesWhereLocation>
              <Text style={styles.label}>Stop City</Text>
              <Text style={styles.text}>{whereLocationTo.city}</Text>
            </ContentValuesWhereLocation>

            <ContentValuesWhereLocation>
              <Text style={styles.label}>Access Details</Text>
              <Text style={styles.text}>{whereLocationTo.access_details}</Text>
            </ContentValuesWhereLocation>

            <ContentLoadingData>
              <LoadingDataTouchableOpacity
                onPress={() => toggleModalLocationTo(index)}
              >
                <TextForButtonBlue>Loading Details</TextForButtonBlue>
              </LoadingDataTouchableOpacity>

              <Modal
                isVisible={
                  state_index_open_to === index && state_modal_location_to
                }
              >
                <ModalWhere
                  whereLocation={whereLocationTo}
                  toggleCloseModal={toggleModalLocationTo}
                />
              </Modal>
            </ContentLoadingData>
          </View>
        ))}

      {/* Note */}

      {state_where && state_where.location_notes ? (
        <>
          <Text style={{ ...styles.textBold, marginTop: 5, fontSize: 16 }}>
            Note
          </Text>
          <ContentValuesWhereLocation>
            <Text style={{ color: "gray", fontSize: 14 }}>
              {state_where.location_notes}
            </Text>
          </ContentValuesWhereLocation>
        </>
      ) : null}

      {/* Google maps */}
      <Text style={{ ...styles.textBold, marginTop: 5 }}>Google maps</Text>

      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-around",
          marginTop: 5
        }}
      >
        <Button
          style={[styles.modalBtn, styles.modalBtnSecondary]}
          onPress={() => openMaps("start")}
          disabled={!state_permissions.can_view_name_street_no}
        >
          <TextAddress uppercase={false}>Address 1</TextAddress>
        </Button>
        {/* <TouchableOpacity > */}
        {/* </TouchableOpacity> */}
        <Button
          style={[styles.modalBtn, styles.modalBtnSecondary]}
          onPress={() => openMaps("stop")}
          disabled={!state_permissions.can_view_name_street_no}
        >
          <TextAddress uppercase={false}>Address 2</TextAddress>
        </Button>
      </View>
    </ContainerWhereSection>
  );
}
