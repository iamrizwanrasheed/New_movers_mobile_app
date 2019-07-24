import React from "react";
import { StyleSheet } from "react-native";
import {
  View,
  Button,
  Text,
  ListItem,
  CheckBox,
  Radio,
  Body,
  Left,
  Right,
  Item,
  Input
} from "native-base";
import MoveCost from "./MoveCost";
import Ferries from "./Ferries";
import Discount from "./Discount";
import Insurance from "./Insurance";
import Taxes from "./Taxes";
import Payment from "./Payment";
import Packing from "./Packing";
import OtherCost from "./OtherCost";
import Surcharge from "./Surcharge";
import Fuel from "./Fuel";
import ButtonTimePicker from "../ButtonTimePicker";
import Modal from "react-native-modal";
import { gray } from "ansi-colors";

export default class MoneySection extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      money: props.money,
      move: props.move,
      payment: props.payment,
      actionName: props.actionName,
      isComplete: props.isComplete,
      totalTaxes: props.totalTaxes,
      totalCost: props.totalCost,
      balanceDue: props.balanceDue,
      addChargeModalVisible: false,
      paymentTypeModalVisible: false,
      packingSelected: props.move.packing_selected,
      otherCostSelected: props.move.other_cost_selected,
      surchargeSelected: props.move.surchage_selected,
      paymentType: props.payment.type_payment
    };
  }

  componentWillReceiveProps(nextProps) {
    if (
      nextProps.money != this.props.money ||
      nextProps.move != this.props.move ||
      nextProps.payment != this.props.payment ||
      nextProps.totalCost != this.props.totalCost ||
      nextProps.isComplete != this.props.isComplete ||
      nextProps.actionName != this.props.actionName
    ) {
      this.setState({
        money: nextProps.money,
        move: nextProps.move,
        payment: nextProps.payment,
        actionName: nextProps.actionName,
        isComplete: nextProps.isComplete,
        totalTaxes: nextProps.totalTaxes,
        totalCost: nextProps.totalCost,
        balanceDue: nextProps.balanceDue,
        packing_selectet: nextProps.move.packing_selected,
        packingSelected: nextProps.move.packing_selected,
        otherCostSelected: nextProps.move.other_cost_selected,
        surchargeSelected: nextProps.move.surchage_selected
      });
    }
  }

  openPaymentTypeModal() {
    this.setState({ paymentTypeModalVisible: true });
  }

  closePaymentTypeModal() {
    this.setState({ paymentTypeModalVisible: false });
  }

  acceptPaymentTypeModal() {
    this.props.updatePaymentType(
      this.state.move.id,
      this.state.money.move_cost.id,
      this.state.paymentType
    );
    this.closePaymentTypeModal();
  }

  onPaymentTypeCheck(paymentType) {
    this.setState({ paymentType: paymentType });
  }

  openAddChargeModal() {
    this.setState({ addChargeModalVisible: true });
  }

  closeAddChargeModal() {
    this.setState({ addChargeModalVisible: false });
  }

  acceptChargeModal() {
    let selectedCharges = [];
    let newTotalCost = parseFloat(this.state.totalCost);

    let fieldPacking = {
      fieldId: "move_record[packing_selected]",
      value: this.state.packingSelected
    };
    selectedCharges.push(fieldPacking);
    newTotalCost += parseFloat(
      this.state.money.packing_supplies.total_packing
        ? this.state.money.packing_supplies.total_packing
        : 0
    );

    let fieldOther = {
      fieldId: "move_record[other_cost_selected]",
      value: this.state.otherCostSelected
    };
    selectedCharges.push(fieldOther);
    newTotalCost += parseFloat(
      this.state.money.other_cost.other_cost
        ? this.state.money.other_cost.other_cost
        : 0
    );

    let fieldSurcharge = {
      fieldId: "move_record[surchage_selected]",
      value: this.state.surchargeSelected
    };
    selectedCharges.push(fieldSurcharge);
    newTotalCost += parseFloat(
      this.state.money.surcharge.surcharge
        ? this.state.money.surcharge.surcharge
        : 0
    );

    let newBalanceDue =
      parseFloat(this.state.balanceDue) -
      parseFloat(this.state.totalCost) +
      parseFloat(newTotalCost);
    this.props.updateCostsSelected(
      this.state.move.id,
      selectedCharges,
      newTotalCost,
      newBalanceDue
    );
    this.closeAddChargeModal();
  }

  onChargeCheck(charge) {
    if (charge == "packingSelected") {
      this.setState({ packingSelected: !this.state.packingSelected });
    }
    if (charge == "otherCostSelected") {
      this.setState({ otherCostSelected: !this.state.otherCostSelected });
    }
    if (charge == "surchargeSelected") {
      this.setState({ surchargeSelected: !this.state.surchargeSelected });
    }
  }

  renderAddChargeModal = () => (
    <View style={{ flex: 1, padding: 5 }}>
      <ListItem onPress={this.onChargeCheck.bind(this, "packingSelected")}>
        <CheckBox checked={this.state.packingSelected} />
        <Body>
          <Text>Packing Supplies</Text>
        </Body>
      </ListItem>
      <ListItem onPress={this.onChargeCheck.bind(this, "otherCostSelected")}>
        <CheckBox checked={this.state.otherCostSelected} />
        <Body>
          <Text>Other Cost</Text>
        </Body>
      </ListItem>
      <ListItem onPress={this.onChargeCheck.bind(this, "surchargeSelected")}>
        <CheckBox checked={this.state.surchargeSelected} />
        <Body>
          <Text>Surchage</Text>
        </Body>
      </ListItem>
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-around",
          position: "absolute",
          padding: 10,
          left: 0,
          right: 0,
          bottom: 0
        }}
      >
        <Button
          style={{ height: 30 }}
          onPress={this.acceptChargeModal.bind(this)}
        >
          <Text style={{ fontSize: 13 }}>Accept</Text>
        </Button>
        <Button
          style={{ height: 30 }}
          onPress={this.closeAddChargeModal.bind(this)}
        >
          <Text style={{ fontSize: 13 }}>Cancel</Text>
        </Button>
      </View>
    </View>
  );

  renderPaymentTypeModal = () => (
    <View style={{ flex: 1, padding: 5 }}>
      <Text>Select a payment type</Text>
      <ListItem onPress={this.onPaymentTypeCheck.bind(this, "Cash")}>
        <Left>
          <Text>Cash</Text>
        </Left>
        <Right>
          <Radio selected={this.state.paymentType == "Cash"} />
        </Right>
      </ListItem>
      <ListItem onPress={this.onPaymentTypeCheck.bind(this, "Credit")}>
        <Left>
          <Text>Credit</Text>
        </Left>
        <Right>
          <Radio selected={this.state.paymentType == "Credit"} />
        </Right>
      </ListItem>
      <ListItem onPress={this.onPaymentTypeCheck.bind(this, "Debit")}>
        <Left>
          <Text>Debit</Text>
        </Left>
        <Right>
          <Radio selected={this.state.paymentType == "Debit"} />
        </Right>
      </ListItem>
      <ListItem onPress={this.onPaymentTypeCheck.bind(this, "Interact")}>
        <Left>
          <Text>Interact</Text>
        </Left>
        <Right>
          <Radio selected={this.state.paymentType == "Interact"} />
        </Right>
      </ListItem>
      <ListItem onPress={this.onPaymentTypeCheck.bind(this, "Invoice")}>
        <Left>
          <Text>Invoice</Text>
        </Left>
        <Right>
          <Radio selected={this.state.paymentType == "Invoice"} />
        </Right>
      </ListItem>
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-around",
          position: "absolute",
          padding: 10,
          left: 0,
          right: 0,
          bottom: 0
        }}
      >
        <Button
          style={{ height: 30 }}
          onPress={this.acceptPaymentTypeModal.bind(this)}
        >
          <Text style={{ fontSize: 13 }}>Accept</Text>
        </Button>
        <Button
          style={{ height: 30 }}
          onPress={this.closePaymentTypeModal.bind(this)}
        >
          <Text style={{ fontSize: 13 }}>Cancel</Text>
        </Button>
      </View>
    </View>
  );

  render() {
    const {
      money,
      move,
      actionName,
      isComplete,
      totalTaxes,
      totalCost,
      balanceDue,
      paymentType
    } = this.state;
    return (
      <View style={{ flex: 1, flexDirection: "column", paddingBottom: 8 }}>
        {/*Move cost section*/}
        {money && move && money.move_cost ? <MoveCost money={money} /> : null}

        {/*Time pickers*/}
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-around",
            margin: 5
          }}
        >
          <ButtonTimePicker
            title={"Start"}
            type={"start"}
            isEditable={
              actionName == "start" ||
                actionName == "stop" ||
                actionName == "sendInvoice" ||
                actionName == "submit"
                ? true
                : false
            }
            is24Hour={false}
            value={money.start_time}
            handleActionButton={this.props.handleActionButton}
          />

          <ButtonTimePicker
            title={"Stop"}
            type={"stop"}
            isEditable={
              actionName == "start" ||
                actionName == "stop" ||
                actionName == 'sendInvoice' ||
                actionName == "submit" ? true : false
            }
            is24Hour={false}
            value={money.stop_time}
            handleActionButton={this.props.handleActionButton}
          />

          <ButtonTimePicker
            title={"Break"}
            type={"break"}
            isEditable={
              actionName == "start" ||
                actionName == "stop" ||
                actionName == 'sendInvoice' ||
                actionName == "submit" ? true : false
            }
            is24Hour={true}
            value={money.move_cost.breaks}
            handleActionButton={this.props.handleActionButton}
          />
        </View>

        {/*Discount 1 section*/}
        {move &&
          money &&
          move.discount_selected &&
          money.discount.discount != "" &&
          money.discount.discount != 0 ? (
            <Discount
              amount={money.discount.amount}
              notes={money.discount.notes}
              discountType={money.discount.discount_type}
              discount={money.discount.discount}
            />
          ) : null}

        {/*Discount 2 section*/}
        {move &&
          money &&
          move.discount2_selected &&
          money.discount.discount2 != "" &&
          money.discount.discount2 != 0 ? (
            <Discount
              amount={money.discount.amount2}
              notes={money.discount.notes2}
              discountType={money.discount.discount_type2}
              discount={money.discount.discount2}
            />
          ) : null}

        {/*Discount 3 section*/}
        {move &&
          money &&
          move.discount3_selected &&
          money.discount.discount3 != "" &&
          money.discount.discount3 != 0 ? (
            <Discount
              amount={money.discount.amount3}
              notes={money.discount.notes3}
              discountType={money.discount.discount_type3}
              discount={money.discount.discount3}
            />
          ) : null}

        {/*Packing section*/}
        {move && money && move.packing_selected ? (
          <Packing
            money={money}
            isComplete={isComplete}
            onChangeTextHandler={this.props.onChangeTextHandler}
          />
        ) : null}

        {/*Other cost section*/}
        {money && move && move.other_cost_selected ? (
          <OtherCost
            money={money}
            isComplete={isComplete}
            onChangeTextHandler={this.props.onChangeTextHandler}
          />
        ) : null}

        {/*Surcharge section*/}
        {move && money && move.surchage_selected ? (
          <Surcharge
            money={money}
            isComplete={isComplete}
            onChangeTextHandler={this.props.onChangeTextHandler}
          />
        ) : null}

        {/*Fuel section*/}
        {move && money && move.fuel_cost_selected ? (
          <Fuel
            money={money}
            isComplete={isComplete}
            onChangeTextHandler={this.props.onChangeTextHandler}
          />
        ) : null}

        {/*Insurance section*/}
        {move &&
          money &&
          move.insurance_selected &&
          money.insurance.insurance_cost != "" &&
          money.insurance.insurance_cost != 0 ? (
            <Insurance money={money} />
          ) : null}

        {/*Ferries section*/}
        {move &&
          money &&
          move.ferries_selected &&
          money.ferries.ferry_cost != "" &&
          money.ferries.ferry_cost != 0 ? (
            <Ferries money={money} />
          ) : null}

        {/*Taxes section*/}
        {move && move.taxes_selected ? <Taxes totalTaxes={totalTaxes} /> : null}

        {/*Payment section*/}
        {(move &&
          money &&
          // (move.desposit && move.desposit != "" && move.desposit != 0)) ||
          // (move.payment && move.payment != "" && move.payment != 0) ? (
          <Payment money={money} balanceDue={balanceDue} />
        )}

        {/*Actions*/}
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-around",
            margin: 5
          }}
        >
          <Button
            bordered
            dark
            onPress={this.openAddChargeModal.bind(this)}
            style={{
              height: 50,
              width: 95,
              justifyContent: "center",
              borderRadius: 5,
              borderColor: "#D3D3D3",
              marginRight: 4
            }}
          >
            <Text uppercase={false}>+ Charge</Text>
          </Button>

          <Button
            bordered
            dark
            onPress={this.openPaymentTypeModal.bind(this)}
            style={{
              height: 50,
              width: 95,
              justifyContent: "center",
              borderRadius: 5,
              borderColor: "#D3D3D3"
            }}
          >
            <Text uppercase={false}>{paymentType ? paymentType : "Type"}</Text>
          </Button>

          <Item
            regular
            style={{
              height: 50,
              width: 95,
              justifyContent: "center",
              borderRadius: 5
            }}
          >
            <Input
              bordered
              dark
              placeholder="Payment"
              placeholderTextColor="gray"
              editable={!isComplete}
              onChange={event => {
                this.props.onChangeTextHandler(
                  event.nativeEvent.text,
                  "payment_amount"
                );
              }}
            />
          </Item>
        </View>

        {/*Total section*/}
        <View
          style={{
            borderBottomColor: "gray",
            borderBottomWidth: 1,
            marginTop: 20
          }}
        />

        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            marginTop: 5
          }}
        >
          <Text style={{ fontWeight: "bold", fontSize: 13 }}>Total</Text>

          <Text style={{ fontWeight: "bold", fontSize: 13 }}>{totalCost}$</Text>
        </View>

        {/**MODAL FOR ADD CHARGE**/}
        <Modal
          isVisible={this.state.addChargeModalVisible}
          style={styles.modal}
        >
          {this.renderAddChargeModal()}
        </Modal>

        {/**MODAL FOR PAYMENT**/}
        <Modal
          isVisible={this.state.paymentTypeModalVisible}
          style={styles.paymentTypeModal}
        >
          {this.renderPaymentTypeModal()}
        </Modal>
      </View>
    );
  }
}

var styles = StyleSheet.create({
  modal: {
    backgroundColor: "white",
    alignSelf: "center",
    flex: 1,
    margin: 200, // This is the important style you need to set
    height: 200,
    width: 200
  },
  paymentTypeModal: {
    backgroundColor: "white",
    flex: 1
  }
});
