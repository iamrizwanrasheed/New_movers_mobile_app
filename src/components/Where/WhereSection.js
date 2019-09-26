import React from "react";
import { StyleSheet, Linking } from "react-native";
import { View, Text, Button } from "native-base";

export default class WhereSection extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      where: props.where,
      permissions: props.permissions
    };
  }

  componentWillReceiveProps(nextProps) {
    if (nextProps.where != this.props.where ||
      nextProps.permissions != this.props.permissions) {
      this.setState({
        where: nextProps.where,
        permissions: nextProps.permissions
      });
    }
  }

  openMaps = type => {
    let srcNo;
    let srcProvince;
    let srcStreetNumber;
    let srcCity;
    let destNo;
    let destStreetNumber;
    let destCity;
    let destProvince;

    switch (type) {
      // case "from_to":
      //   console.log("from_to");
      //   srcNo = this.state.where.location_from.length > 0 && this.state.where.location_from[0].no;
      //   srcStreetNumber = this.state.where.location_from.length > 0 && this.state.where.location_from[0].street;
      //   srcCity = this.state.where.location_from.length > 0 && this.state.where.location_from[0].city;

      //   destNo = this.state.where.location_to.length > 0 && this.state.where.location_to[0].no;
      //   destStreetNumber = this.state.where.location_to.length > 0 && this.state.where.location_to[0].street;
      //   destCity = this.state.where.location_to.length > 0 && this.state.where.location_to[0].city;
      //   if (
      //     srcStreetNumber &&
      //     srcCity &&
      //     srcNo &&
      //     destStreetNumber &&
      //     destCity &&
      //     destNo
      //   ) {
      //     console.log(`https://www.google.com/maps/dir/?api=1&origin=${srcNo}%2c+${srcStreetNumber}%2c+${srcCity}&destination=${destNo}%2c+${destStreetNumber}%2c+${destCity}`)
      //     Linking.openURL(
      //       `https://www.google.com/maps/dir/?api=1&origin=${srcNo}%2c+${srcStreetNumber}%2c+${srcCity}&destination=${destNo}%2c+${destStreetNumber}%2c+${destCity}`
      //     );
      //   }
      //   break;
      case "start":
        srcNo = this.state.where.location_from.length > 0 && this.state.where.location_from[0].no;
        srcStreetNumber = this.state.where.location_from.length > 0 && this.state.where.location_from[0].street;
        srcCity = this.state.where.location_from.length > 0 && this.state.where.location_from[0].city;
        if ((srcStreetNumber && srcCity && srcNo)) {
          Linking.openURL(
            `https://www.google.com/maps/dir/?api=1&destination=${srcNo}%2c+${srcStreetNumber}%2c+${srcCity}`
          );
        }
        break;
      case "stop":
        destNo = this.state.where.location_to.length > 0 && this.state.where.location_to[0].no;
        destStreetNumber = this.state.where.location_to.length > 0 && this.state.where.location_to[0].street;
        destCity = this.state.where.location_to.length > 0 && this.state.where.location_to[0].city;
        if (destStreetNumber && destCity && destNo) {
          Linking.openURL(
            `https://www.google.com/maps/dir/?api=1&destination=${destNo}%2c+${destStreetNumber}%2c+${destCity}`
          );
        }
        break;
      default:
        break;
    }
  };

  render() {
    const { where, permissions } = this.state;
    return (
      <View style={{ flex: 1, flexDirection: "column", paddingBottom: 8 }}>
        {/*Location from*/}
        {where && where.location_from.length > 0 && where.location_from.map((where, index) => (
          <View>
            <Text style={{ fontWeight: "bold" }}>Start {index + 1}</Text>
            <View
              style={{
                flexDirection: "row",
                marginTop: 5
              }}
            >
              <Text style={styles.label}>Address</Text>
              <Text style={styles.text}>
                {permissions.can_view_name_street_no && `#${where.no}`}
                {!permissions.can_view_name_street_no && where.street.length > 20 ? `${where.street.substring(4)}` : `${where.street}`}{" "}
                {where.apartment} {where.building}
              </Text>
            </View>
            <View
              style={{
                flexDirection: "row",
                marginTop: 5
              }}
            >
              <Text style={styles.label}>Location</Text>
              <Text style={styles.text}>
                {where.city} {where.locale}{" "}
                {where.province}
              </Text>
            </View>

            <View
              style={{
                flexDirection: "row",
                marginTop: 5
              }}
            >
              <Text style={styles.label}>Entry Code</Text>
              <Text style={styles.text}>{where.entry_number}</Text>
            </View>

            <View
              style={{
                flexDirection: "row",
                marginTop: 5
              }}
            >
              <Text style={styles.label}>Access Details</Text>
              <Text style={styles.text}>
                {where.access_details}
              </Text>
            </View>
          </View>
        ))}

        {/*Location to*/}
        {where && where.location_to.length > 0 && where.location_to.map((where, index) => (
          <View>
            <Text style={{ fontWeight: "bold", marginTop: 5 }}>Stop {index + 1}</Text>
            <View
              style={{
                flexDirection: "row",
                marginTop: 5
              }}
            >
              <Text style={styles.label}>Address</Text>
              <Text style={styles.text}>
                #{where.no} {where.street}{" "}
                {where.apartment} {where.building}
              </Text>
            </View>

            <View
              style={{
                flexDirection: "row",
                marginTop: 5
              }}
            >
              <Text style={styles.label}>Location</Text>
              <Text style={styles.text}>
                {where.city} {where.locale}{" "}
                {where.province}
              </Text>
            </View>

            <View
              style={{
                flexDirection: "row",
                marginTop: 5
              }}
            >
              <Text style={styles.label}>Entry Code</Text>
              <Text style={styles.text}>{where.entry_number}</Text>
            </View>

            <View
              style={{
                flexDirection: "row",
                marginTop: 5
              }}
            >
              <Text style={styles.label}>Access Details</Text>
              <Text style={styles.text}>{where.access_details}</Text>
            </View>
          </View>
        ))}

        {where && where.location_notes ? (
          <View
            style={{
              flexDirection: "row",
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
            style={[styles.modalBtn, styles.modalBtnSecondary]}
            onPress={this.openMaps.bind(this, "start")}
            disabled={!permissions.can_view_name_street_no}
          >
            <Text style={{ fontSize: 14, color: '#444' }} uppercase={false}>Address 1</Text>
          </Button>
          <Button
            style={[styles.modalBtn, styles.modalBtnSecondary]}
            onPress={this.openMaps.bind(this, "stop")}
            disabled={!permissions.can_view_name_street_no}
          >
            <Text style={{ fontSize: 14, color: '#444' }} uppercase={false}>Address 2</Text>
          </Button>
          {/* <Button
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
          </Button> */}
        </View>
      </View>
    );
  }
}

var styles = StyleSheet.create({
  label: {
    color: 'gray',
    fontSize: 14,
    width: 80,
  },
  text: {
    flex: 1,
    textAlign: 'left',
    marginLeft: 8,
    fontSize: 14,
  },
  modalBtn: {
    height: 48,
    width: 170,
    justifyContent: 'center',
    borderRadius: 200,
    marginLeft: 16,
    marginRight: 16,
    backgroundColor: '#4285f4',
    elevation: 0
  },
  modalBtnSecondary: {
    backgroundColor: "#eeeeee",
  },
});
