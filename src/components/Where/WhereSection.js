import React from "react";
import { StyleSheet } from "react-native";
import { View, Text, Body, Button } from "native-base";
import getDirections from "react-native-google-maps-directions";
import Geocoder from "react-native-geocoding";
import openMap from "react-native-open-maps";
import { GOOGLE_API_KEY } from "../../constants/Api";

export default class WhereSection extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      where: props.where,
      fromLocation: null,
      toLocation: null
    };
  }

  async componentDidMount() {
    Geocoder.init(GOOGLE_API_KEY);
    let fromFullAddress = `${this.state.where.location_from.street}, 
      ${this.state.where.location_from.city}, 
      ${this.state.where.location_from.province}`;

    let toFullAddress = `${this.state.where.location_to.street}, 
      ${this.state.where.location_to.city}, 
      ${this.state.where.location_to.province}`;

    let fromLocation = await this.getLocation(fromFullAddress);
    console.log("from location", fromLocation);
    this.setState({ fromFullAddress, fromLocation });
    let toLocation = await this.getLocation(toFullAddress);
    console.log("to location", toLocation);
    this.setState({ toFullAddress, toLocation });
  }

  getLocation(address) {
    return Geocoder.from(address)
      .then(json => json.results[0].geometry.location)
      .catch(error => console.warn(error));
  }

  componentWillReceiveProps(nextProps) {
    if (nextProps.where != this.props.where) {
      this.setState({
        where: nextProps.where
      });
    }
  }

  handleGetDirections = () => {
    let fromLocation = this.state.fromLocation;
    let toLocation = this.state.toLocation;
    if (fromLocation && toLocation) {
      let source = { latitude: fromLocation.lat, longitude: fromLocation.lng };
      let destination = { latitude: toLocation.lat, longitude: toLocation.lng };
      const data = {
        source: source,
        destination: destination,
        params: [
          {
            key: "travelmode",
            value: "driving" // may be "walking", "bicycling" or "transit" as well
          },
          {
            key: "dir_action",
            value: "navigate" // this instantly initializes navigation using the given travel mode
          }
        ]
      };
      getDirections(data);
    }
  };

  handleStartAddress() {
    let fromLocation = this.state.fromLocation;
    if (fromLocation) {
      openMap({ latitude: fromLocation.lat, longitude: fromLocation.lng });
    }
  }

  handleStopAddress() {
    let toLocation = this.state.toLocation;
    if (toLocation) {
      openMap({ latitude: toLocation.lat, longitude: toLocation.lng });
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
            onPress={this.handleStartAddress.bind(this)}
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
            onPress={this.handleStopAddress.bind(this)}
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
            onPress={this.handleGetDirections.bind(this)}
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
