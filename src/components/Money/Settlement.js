import React from "react";
import { StyleSheet } from "react-native";
import { View, Text, Picker, Input, Item } from "native-base";
import { FontAwesome5 } from "@expo/vector-icons";
import { showAlert } from "../../utils/helperFunction";
import { round } from "../../utils/helperFunction";

export default class Settlement extends React.Component {
  constructor(props) {
    super(props);
    this.timeout = 0;
  }

  openSettlementConfirmationModal(value) {
    if (this.timeout) clearTimeout(this.timeout);
    this.timeout = setTimeout(() => {
      const { onChangeTextHandler } = this.props;
      showAlert(
        () => onChangeTextHandler(`true_${value}`, "settlement_amount"),
        () => onChangeTextHandler(`false_${value}`, "settlement_amount"),
        () => "Settlement",
        "Send Messages?"
      );
    }, 1500);
  }

  render() {
    const { money, permissions, isComplete } = this.props;
    return (
      <View>
        {/** Header - Settlement amount */}
        <View style={styles.sectionHeader}>
          <View style={styles.titleAndIcon}>
            <FontAwesome5 name="clipboard" size={18} style={styles.icon} />
            <Text style={styles.title}>Settlement</Text>
          </View>
          <Text style={styles.amount}>
            -${round(parseFloat(money.settlement.amount || 0), 2)}
          </Text>
        </View>

        {/* Gray line */}
        <View style={styles.grayLine} />

        {/** Amount */}
        <View style={styles.sectionContainer}>
          <View style={{ flex: 1, width: "90%" }}>
            <Text style={styles.label}>AMOUNT</Text>
            <Item regular style={styles.input}>
              <Input
                placeholderTextColor="gray"
                defaultValue={`$${round(
                  parseFloat(money.settlement.amount || 0),
                  2
                )}`}
                editable={!isComplete && permissions.can_edit_my_moves}
                onChange={event =>
                  this.openSettlementConfirmationModal(event.nativeEvent.text)
                }
              />
            </Item>
          </View>
        </View>
      </View>
    );
  }
}

var styles = StyleSheet.create({
  grayLine: {
    borderBottomColor: "#ccc",
    borderBottomWidth: 1,
    marginTop: 5,
    marginBottom: 10
  },
  sectionContainer: {
    marginBottom: 24,
    flexDirection: "row",
    justifyContent: "space-between"
  },
  sectionHeader: {
    marginTop: 8,
    flexDirection: "row",
    justifyContent: "space-between"
  },
  titleAndIcon: {
    flexDirection: "row",
    alignItems: "baseline"
  },
  title: {
    marginLeft: 5,
    fontSize: 15,
    fontWeight: "bold"
  },
  icon: {
    color: "gray",
    paddingBottom: 2
  },
  amount: {
    fontSize: 15,
    fontWeight: "bold"
  },
  input: {
    width: "99%",
    height: 55,
    borderRadius: 5,
    backgroundColor: "#ffffff"
  },
  label: {
    fontSize: 12,
    fontWeight: "bold",
    color: "gray"
  }
});
