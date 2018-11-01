import React from "react";
import { StyleSheet } from "react-native";
import { View, Text, Body, Button } from "native-base";

export default class WhereSection extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      where: props.where
    };
  }

  componentWillReceiveProps(nextProps) {
    if (nextProps.where != this.props.where) {
      this.setState({
        where: nextProps.where
      });
    }
  }

  render() {
    const { where } = this.state;
    return (
      <View style={{ flex: 1, flexDirection: "column" }}>
        {/*Location from*/}
        <Text style={{ fontWeight: "bold" }}>Start</Text>
        {where && where.location_from ? (
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              marginTop: 5
            }}
          >
            <Text style={styles.label}>Address</Text>
            <Text>
              #{where.location_from.no} {where.location_from.street}{" "}
              {where.location_from.apartment} {where.location_from.building}
            </Text>
          </View>
        ) : null}

        {where && where.location_from ? (
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              marginTop: 5
            }}
          >
            <Text style={styles.label}>Location</Text>
            <Text>
              {where.location_from.city} {where.location_from.locale}{" "}
              {where.location_from.province}
            </Text>
          </View>
        ) : null}

        {where && where.location_from && where.location_from.entry_number ? (
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              marginTop: 5
            }}
          >
            <Text style={styles.label}>Entry Code</Text>
            <Text>{where.location_from.entry_number}</Text>
          </View>
        ) : null}

        {where && where.location_from && where.location_from.access_details ? (
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              marginTop: 5
            }}
          >
            <Text style={styles.label}>Access Details</Text>
            <Text>{where.location_from.access_details}</Text>
          </View>
        ) : null}

        {/*Location to*/}
        <Text style={{ fontWeight: "bold", marginTop: 5 }}>Stop</Text>
        {where && where.location_to ? (
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              marginTop: 5
            }}
          >
            <Text style={styles.label}>Address</Text>
            <Text>
              #{where.location_to.no} {where.location_to.street}{" "}
              {where.location_to.apartment} {where.location_to.building}
            </Text>
          </View>
        ) : null}

        {where && where.location_to ? (
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              marginTop: 5
            }}
          >
            <Text style={styles.label}>Location</Text>
            <Text>
              {where.location_to.city} {where.location_to.locale}{" "}
              {where.location_to.province}
            </Text>
          </View>
        ) : null}

        {where && where.location_to && where.location_to.entry_number ? (
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              marginTop: 5
            }}
          >
            <Text style={styles.label}>Entry Code</Text>
            <Text>{where.location_to.entry_number}</Text>
          </View>
        ) : null}

        {where && where.location_to && where.location_to.access_details ? (
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              marginTop: 5
            }}
          >
            <Text style={styles.label}>Access Details</Text>
            <Text>{where.location_to.access_details}</Text>
          </View>
        ) : null}

        {where && where.location_notes ? (
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              marginTop: 5
            }}
          >
            <Text style={styles.label}>Notes</Text>
            <Text>{where.location_notes}</Text>
          </View>
        ) : null}

        {/*Google maps*/}
        <Text style={{ fontWeight: "bold", marginTop: 5 }}>Google maps</Text>
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-around",
            marginTop: 5
          }}
        >
          <Button
            style={{
              width: 95,
              alignItems: "center",
              justifyContent: "center",
              borderRadius: 100,
              backgroundColor: "#4285f4"
            }}
          >
            <Text style={{ fontSize: 8 }}>Start Address</Text>
          </Button>
          <Button
            style={{
              width: 95,
              alignItems: "center",
              justifyContent: "center",
              borderRadius: 100,
              backgroundColor: "#4285f4"
            }}
          >
            <Text style={{ fontSize: 8 }}>Stop Address</Text>
          </Button>
          <Button
            style={{
              width: 95,
              alignItems: "center",
              justifyContent: "center",
              borderRadius: 100,
              backgroundColor: "#4285f4"
            }}
          >
            <Text style={{ fontSize: 8 }}>Trip</Text>
          </Button>
        </View>
      </View>
    );
  }
}

var styles = StyleSheet.create({
  label: {
    color: "gray"
  }
});
