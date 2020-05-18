/* eslint-disable react/forbid-prop-types */
/* eslint-disable react/require-default-props */
import React from "react";
import PropTypes from "prop-types";
import { Text, TouchableOpacity } from "react-native";
import styles from "./stylesNative";

const Event = ({ event, onPress, style }) => (
  <TouchableOpacity
    onPress={() => onPress(event)}
    style={[
      style,
      styles.item,
      {
        backgroundColor: event.color
      }
    ]}
  >
    <Text style={styles.description}>{event.description}</Text>
  </TouchableOpacity>
);

const eventPropTypes = PropTypes.shape({
  color: PropTypes.string,
  id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
  description: PropTypes.string,
  startDate: PropTypes.instanceOf(Date).isRequired,
  endDate: PropTypes.instanceOf(Date).isRequired
});

Event.propTypes = {
  event: eventPropTypes.isRequired,
  onPress: PropTypes.func.isRequired,
  style: PropTypes.object
};

export default Event;
