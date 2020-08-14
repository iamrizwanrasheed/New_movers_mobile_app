import React from "react";

import { ScrollView } from "react-native"; // TouchableOpacity

import {
  Text,
  View,
  Button,
  Input,
  Item
  // ListItem,
  // Left,
  // Right
} from "native-base";

import { round } from "../../../../utils/helperFunction";

import styles from "../stylesNative";

/**
 * data from state, this.state.data
 * receiverSelected from state, need setReceiverSelected for change state in hook
 * need setPaymentAmount for change state in hook
 * neet setPaymentTypeSelected for change state in hook
 * isFetching from props
 *
 *
 * */

/**
 * Catch all text change for packing_supplies, other_cost and other_costs
 * description and amount
 * @param {*} value
 * @param {*} type
 */

/**
 * Manage onPressOk, start, stop, break
 * @param {*} action
 * @param {*} date
 */

function RenderCompleteMoveModal({
  isFetching,
  data,
  receiverSelected,
  paymentTypeSelected,
  // setStateReceiverSelected,
  // setStatePaymentTypeSelected,
  setStatePaymentAmount,
  toggleCompleteModal,
  acceptCompleteModal,
  paymentAmount
}) {
  return (
    <View style={{ flex: 1, padding: 24 }}>
      <Text style={styles.modalTitle}>Payment</Text>
      <ScrollView
        style={{
          flexDirection: "column",
          marginTop: 10
        }}
      >
        <Text style={styles.title}>Total Cost</Text>
        {data && data.move && data.move.total_cost && (
          <Text style={styles.text}>
            {`$ ${round(parseFloat(data.move.total_cost || 0), 2)}`}
          </Text>
        )}

        <Text style={styles.title}>Deposit</Text>
        {data && data.move && data.move.balance_due && (
          <Text style={styles.text}>
            {`$ ${round(parseFloat(data.money.desposit || 0), 2)}`}
          </Text>
        )}

        <Text style={styles.title}>Payment Received</Text>
        {data && data.money && data.money && (
          <Item regular>
            <Input
              placeholder="Enter payment"
              style={styles.textInput}
              defaultValue={round(parseFloat(data.money.payment || 0), 2)}
              placeholderTextColor="gray"
              onChangeText={text => setStatePaymentAmount(text)}
              keyboardType="decimal-pad"
            />
          </Item>
        )}

        {/* Gray line */}
        {/* <View style={styles.grayLine} />
        <View style={styles.grayLine} /> */}

        <Text style={styles.title}>Balance Due</Text>

        {data && data.move && data.move.balance_due && (
          <Text style={styles.text}>
            {`$ ${round(
              parseFloat(data.move.total_cost || 0) -
                parseFloat(data.money.desposit || 0) -
                parseFloat(paymentAmount || 0),
              2
            )}`}
          </Text>
        )}

        {/* <Text style={styles.title}>Received By</Text>
        <ListItem onPress={() => setStateReceiverSelected("Truck")}>
          <Left>
            <Text>Truck</Text>
          </Left>
          <Right>
            <TouchableOpacity
              style={styles.circle} // we set our value state to key
            >
              {receiverSelected === "Truck" && (
                <View style={styles.checkedCircle} />
              )}
            </TouchableOpacity>
          </Right>
        </ListItem>
        <ListItem onPress={() => setStateReceiverSelected("Company")}>
          <Left>
            <Text>Company</Text>
          </Left>
          <Right>
            <TouchableOpacity
              style={styles.circle} // we set our value state to key
            >
              {receiverSelected === "Company" && (
                <View style={styles.checkedCircle} />
              )}
            </TouchableOpacity>
          </Right>
        </ListItem> */}

        {/* <Text style={styles.title}>Payment Type</Text>
        <ListItem onPress={() => setStatePaymentTypeSelected("Cash")}>
          <Left>
            <Text>Cash</Text>
          </Left>
          <Right>
            <TouchableOpacity
              style={styles.circle} // we set our value state to key
            >
              {paymentTypeSelected === "Cash" && (
                <View style={styles.checkedCircle} />
              )}
            </TouchableOpacity>
          </Right>
        </ListItem>
        <ListItem onPress={() => setStatePaymentTypeSelected("Online")}>
          <Left>
            <Text>Online</Text>
          </Left>
          <Right>
            <TouchableOpacity
              style={styles.circle} // we set our value state to key
            >
              {paymentTypeSelected === "Online" && (
                <View style={styles.checkedCircle} />
              )}
            </TouchableOpacity>
          </Right>
        </ListItem>
        <ListItem onPress={() => setStatePaymentTypeSelected("Debit")}>
          <Left>
            <Text>Debit</Text>
          </Left>
          <Right>
            <TouchableOpacity
              style={styles.circle} // we set our value state to key
            >
              {paymentTypeSelected === "Debit" && (
                <View style={styles.checkedCircle} />
              )}
            </TouchableOpacity>
          </Right>
        </ListItem>
        <ListItem onPress={() => setStatePaymentTypeSelected("Interac")}>
          <Left>
            <Text>Interac</Text>
          </Left>
          <Right>
            <TouchableOpacity
              style={styles.circle} // we set our value state to key
            >
              {paymentTypeSelected === "Interac" && (
                <View style={styles.checkedCircle} />
              )}
            </TouchableOpacity>
          </Right>
        </ListItem> */}
      </ScrollView>

      {!isFetching && data && data.move && (
        <View
          style={{
            flexDirection: "row",
            justifyContent: "center",
            padding: 8,
            left: 0,
            right: 0,
            bottom: 0,
            marginBottom: 16
          }}
        >
          <Button
            style={[styles.modalBtn, styles.modalBtnSecondary]}
            onPress={() => toggleCompleteModal()}
          >
            <Text style={{ fontSize: 14, color: "#444" }}>Cancel</Text>
          </Button>
          <Button
            // style={{ height: 40, width: 150, justifyContent: 'center' }}
            style={
              !paymentTypeSelected || !receiverSelected
                ? styles.modalBtnDisabled
                : styles.modalBtn
            }
            disabled={!paymentTypeSelected || !receiverSelected}
            onPress={() => acceptCompleteModal()}
          >
            <Text
              style={
                !paymentTypeSelected || !receiverSelected
                  ? styles.modalBtnTextDisabled
                  : styles.modalBtnText
              }
            >
              Accept
            </Text>
          </Button>
        </View>
      )}
    </View>
  );
}

export default RenderCompleteMoveModal;
