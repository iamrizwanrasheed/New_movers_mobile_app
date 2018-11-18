import React from "react";
import { StyleSheet, Linking } from "react-native";
import { View, Text, Button } from "native-base";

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

  openMaps = type => {
    let srcStreetNumber;
    let srcCity;
    let srcProvince;
    let destStreetNumber;
    let destCity;
    let destProvince;

    switch (type) {
      case "from_to":
        srcStreetNumber = this.state.where.location_from.street;
        srcCity = this.state.where.location_from.city;
        srcProvince = this.state.where.location_from.province;

        destStreetNumber = this.state.where.location_to.street;
        destCity = this.state.where.location_to.city;
        destProvince = this.state.where.location_to.province;
        if (
          srcStreetNumber &&
          srcCity &&
          srcProvince &&
          destStreetNumber &&
          destCity &&
          destProvince
        ) {
          Linking.openURL(
            `https://www.google.com/maps/dir/?api=1&origin=${srcStreetNumber}+${srcCity}%2c+${srcProvince}&destination=${destStreetNumber}+${destCity}%2c+${destProvince}`
          );
        }
        break;
      case "start":
        srcStreetNumber = this.state.where.location_from.street;
        srcCity = this.state.where.location_from.city;
        srcProvince = this.state.where.location_from.province;
        if (srcStreetNumber && srcCity && srcProvince) {
          Linking.openURL(
            `https://www.google.com/maps/dir/?api=1&origin=&destination=${srcStreetNumber}+${srcCity}%2c+${srcProvince}`
          );
        }
        break;
      case "stop":
        destStreetNumber = this.state.where.location_to.street;
        destCity = this.state.where.location_to.city;
        destProvince = this.state.where.location_to.province;
        if (destStreetNumber && destCity && destProvince) {
          Linking.openURL(
            `https://www.google.com/maps/dir/?api=1&origin=&destination=${destStreetNumber}+${destCity}%2c+${destProvince}`
          );
        }
        break;
      default:
        break;
    }
  };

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
            <Text style={styles.text}>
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
            <Text style={styles.text}>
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
            <Text style={styles.text}>{where.location_from.entry_number}</Text>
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
            <Text style={styles.text}>
              {where.location_from.access_details}
            </Text>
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
            <Text style={styles.text}>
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
            <Text style={styles.text}>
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
            <Text style={styles.text}>{where.location_to.entry_number}</Text>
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
            <Text style={styles.text}>{where.location_to.access_details}</Text>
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
            <Text style={styles.text}>{where.location_notes}</Text>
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
            onPress={this.openMaps.bind(this, "start")}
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
            onPress={this.openMaps.bind(this, "stop")}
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
            onPress={this.openMaps.bind(this, "from_to")}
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
    flex: 1,
    color: "gray"
  },
  text: {
    flex: 2,
    textAlign: "right"
  }
});
