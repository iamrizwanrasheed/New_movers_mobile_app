import React from "react";
import { StyleSheet } from "react-native";
import {
  View,
  Button,
  Text,
  ListItem,
  CheckBox,
  Body,
} from "native-base";
import MoveCost from "./MoveCost";
import Ferries from "./Ferries";
import Tip from "./Tip";
import Discount from "./Discount";
import Insurance from "./Insurance";
import Taxes from "./Taxes";
import Payment from "./Payment";
import Packing from "./Packing";
import OtherCost from "./OtherCost";
import Surcharge from "./Surcharge";
import Fuel from "./Fuel";
import HoursMove from './HoursMove';
import ButtonTimePicker from "../ButtonTimePicker";
import Modal from "react-native-modal";
import {
  calculateTaxes
} from "../../../src/utils/screens/Moves/MoveDetailHelper";
export default class MoneySection extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      money: props.money,
      move: props.move,
      where: props.where,
      permissions: props.permissions,
      provinceTaxes: props.provinceTaxes,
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
      tipSelected: props.move.tip_selected,
      paymentType: props.payment.type_payment
    };
  }

  componentWillReceiveProps(nextProps) {
    if (
      nextProps.money != this.props.money ||
      nextProps.move != this.props.move ||
      nextProps.permissions != this.props.permissions ||
      nextProps.payment != this.props.payment ||
      nextProps.totalCost != this.props.totalCost ||
      nextProps.isComplete != this.props.isComplete ||
      nextProps.actionName != this.props.actionName
    ) {
      this.setState({
        money: nextProps.money,
        move: nextProps.move,
        permissions: nextProps.permissions,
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
    let fieldsToUpdate = [];
    let totalCost = parseFloat(this.state.totalCost);
    console.log("TOTAL COST", totalCost)
    console.log("TAXES GST_HST", this.state.move.gst_hst)
    console.log("TAXES PST", this.state.move.pst)
    totalCost = parseFloat(this.state.totalCost) - parseFloat(this.state.move.gst_hst) - parseFloat(this.state.move.pst)
    console.log("TOTAL COST WITHOUT TAXES", totalCost)

    let fieldPacking = {
      fieldId: "move_record[packing_selected]",
      value: this.state.packingSelected
    };

    let fieldOther = {
      fieldId: "move_record[other_cost_selected]",
      value: this.state.otherCostSelected
    };

    let fieldSurcharge = {
      fieldId: "move_record[surchage_selected]",
      value: this.state.surchargeSelected
    };

    let fieldTip = {
      fieldId: "move_record[tip_selected]",
      value: this.state.tipSelected
    };

    let fieldStart = {
      fieldId: `cost_hourly[${this.state.money.move_cost.id}][start]`,
      value: this.state.money.start_time,
    }

    let fieldStop =
    {
      fieldId: `cost_hourly[${this.state.money.move_cost.id}][stop]`,
      value: this.state.money.stop_time,
    }

    let fieldBreaks =
    {
      fieldId: `cost_hourly[${this.state.money.move_cost.id}][breaks]`,
      value: this.state.money.move_cost.breaks,
    }

    fieldsToUpdate.push(fieldPacking);
    fieldsToUpdate.push(fieldOther);
    fieldsToUpdate.push(fieldSurcharge);
    fieldsToUpdate.push(fieldTip)
    fieldsToUpdate.push(fieldStart)
    fieldsToUpdate.push(fieldStop)
    fieldsToUpdate.push(fieldBreaks)

    let totalPacking = parseFloat(this.state.money.packing_supplies.total_packing || 0)
    console.log("TOTAL PACKING", totalPacking)
    let totalOtherCost = parseFloat(this.state.money.other_cost.other_cost || 0)
    console.log("TOTAL OTHER COST", totalOtherCost)
    let totalSurcharge = parseFloat(this.state.money.surcharge.surcharge || 0)
    console.log("TOTAL SURCHARGE", totalSurcharge)
    let totalTip = parseFloat(this.state.money.tip.amount || 0)
    console.log("TOTAL TIP", totalTip)

    if (!this.state.packingSelected) {
      console.log("PACKING NOT SELECTED, substract ", totalPacking)
      totalCost = totalCost - totalPacking
      console.log("TOTAL COST ", totalCost)
      fieldsToUpdate.push({
        fieldId: `packing[${
          this.state.money.move_cost.id
          }][other]`,
        value: 0
      },
        {
          fieldId: `packing[${
            this.state.money.move_cost.id
            }][total_packing]`,
          value: 0
        })
      totalPacking = 0
    }

    console.log("total packing", totalPacking)

    if (!this.state.otherCostSelected) {
      console.log("OTHER COST NOT SELECTED, substract ", totalOtherCost)
      totalCost = totalCost - totalOtherCost
      console.log("TOTAL COST ", totalCost)
      fieldsToUpdate.push({
        fieldId: `other_cost[${
          this.state.money.move_cost.id
          }][other_cost]`,
        value: 0
      })
      totalOtherCost = 0
    }

    console.log("total other cost", totalOtherCost)

    if (!this.state.surchargeSelected) {
      console.log("surcharge NOT SELECTED, substract ", totalSurcharge)
      totalCost = totalCost - totalSurcharge
      console.log("TOTAL COST ", totalCost)
      fieldsToUpdate.push({
        fieldId: `surcharge[${
          this.state.money.move_cost.id
          }][surcharge]`,
        value: 0
      })
      totalSurcharge = 0
    }

    console.log("total surcharge cost", totalSurcharge)

    if (!this.state.tipSelected) {
      console.log("tip NOT SELECTED, substract ", totalTip)
      totalCost = totalCost - totalTip
      console.log("TOTAL COST ", totalCost)
      fieldsToUpdate.push({
        fieldId: `tip[${
          this.state.money.tip.id
          }][amount]`,
        value: 0
      })
      fieldsToUpdate.push({
        fieldId: `tip[${
          this.state.money.tip.id
          }][tip_cost]`,
        value: 0
      })
      totalTip = 0
    }

    console.log("total tip cost", totalTip)

    if (this.state.packingSelected) {
      var { taxCost, pstTax, hstTax } = calculateTaxes(
        this.state.provinceTaxes,
        this.state.where,
        this.state.move,
        totalPacking,
        totalCost - totalTip,
      )
    } else {
      var { taxCost, pstTax, hstTax } = calculateTaxes(
        this.state.provinceTaxes,
        this.state.where,
        this.state.move,
        0,
        totalCost - totalTip,
      )
    }

    totalCost = totalCost + taxCost
    console.log("TOTAL COST WITH TAXES", totalCost)
    let balanceDue = parseFloat(this.state.move.balance_due) - parseFloat(this.state.move.total_cost) + parseFloat(totalCost)
    console.log("NEW BALANCE DUE", balanceDue)


    let fieldTotalCost = {
      fieldId: 'move_record[total_cost]',
      value: totalCost
    }

    let fieldBalanceDue = {
      fieldId: 'move_record[balance_due]',
      value: balanceDue
    }

    let fieldTaxGstHst = {
      fieldId: 'move_record[gst_hst]',
      value: hstTax
    }

    let fieldTaxPst = {
      fieldId: 'move_record[pst]',
      value: pstTax
    }

    fieldsToUpdate.push(fieldTotalCost)
    fieldsToUpdate.push(fieldBalanceDue)
    fieldsToUpdate.push(fieldTaxGstHst)
    fieldsToUpdate.push(fieldTaxPst)

    console.log("FIELS TO UPDATE", fieldsToUpdate)

    this.props.updateCostsSelected(
      this.state.move.id,
      fieldsToUpdate,
      hstTax,
      pstTax,
      totalPacking,
      totalOtherCost,
      totalSurcharge,
      totalTip,
      totalCost,
      balanceDue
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
    if (charge == 'tipSelected') {
      this.setState({ tipSelected: !this.state.tipSelected });
    }
  }

  renderAddChargeModal = () => (
    <View style={{ flex: 1, padding: 24, borderRadius: 8 }}>
      <Text style={{ fontSize: 20, fontWeight: 'bold', alignSelf: 'flex-start', marginTop: 8, marginBottom: 24, color: '#444' }}>Add Charges</Text>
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
      <ListItem onPress={this.onChargeCheck.bind(this, "tipSelected")}>
        <CheckBox checked={this.state.tipSelected} />
        <Body>
          <Text>Tip</Text>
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
          style={[styles.modalBtn, styles.modalBtnSecondary]}
          onPress={this.closeAddChargeModal.bind(this)}
        >
          <Text style={{ fontSize: 14, color: "#444" }}>Cancel</Text>
        </Button>
        <Button
          style={[styles.modalBtn]}
          onPress={this.acceptChargeModal.bind(this)}
        >
          <Text style={{ fontSize: 14 }}>Accept</Text>
        </Button>
      </View>
    </View>
  );

  render() {
    const {
      money,
      move,
      payment,
      permissions,
      actionName,
      isComplete,
      totalTaxes,
      totalCost,
      balanceDue,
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
              (actionName == "start" ||
                actionName == "stop" ||
                actionName == "sendInvoice" ||
                actionName == "submit") &&
                permissions.can_edit_my_moves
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
              (actionName == "start" ||
                actionName == "stop" ||
                actionName == 'sendInvoice' ||
                actionName == "submit") &&
                permissions.can_edit_my_moves &&
                money.start_time
                ? true
                : false
            }
            is24Hour={false}
            value={money.stop_time}
            handleActionButton={this.props.handleActionButton}
          />

          <ButtonTimePicker
            title={"Break"}
            type={"break"}
            isEditable={
              (actionName == "start" ||
                actionName == "stop" ||
                actionName == 'sendInvoice' ||
                actionName == "submit") &&
                permissions.can_edit_my_moves
                ? true
                : false
            }
            is24Hour={true}
            value={money.move_cost.breaks}
            handleActionButton={this.props.handleActionButton}
          />
        </View>

        {/* Total hours in move cost including travel and break time */}
        {move &&
          money &&
          money.move_cost.travel != '' &&
          money.move_cost.travel != 0 ? (
            <HoursMove
              data={money.move_cost} />
          ) : null}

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
            isEditable={permissions.can_edit_my_moves ? true : false}
            onChangeTextHandler={this.props.onChangeTextHandler}
          />
        ) : null}

        {/*Other cost section*/}
        {money && move && move.other_cost_selected ? (
          <OtherCost
            money={money}
            isComplete={isComplete}
            isEditable={permissions.can_edit_my_moves ? true : false}
            onChangeTextHandler={this.props.onChangeTextHandler}
          />
        ) : null}

        {/*Surcharge section*/}
        {move && money && move.surchage_selected ? (
          <Surcharge
            money={money}
            isComplete={isComplete}
            isEditable={permissions.can_edit_my_moves ? true : false}
            onChangeTextHandler={this.props.onChangeTextHandler}
          />
        ) : null}

        {/*Fuel section*/}
        {move && money && move.fuel_cost_selected ? (
          <Fuel
            money={money}
            isComplete={isComplete}
            isEditable={permissions.can_edit_my_moves ? true : false}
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

        {/*Tip section*/}
        {move &&
          money &&
          move.tip_selected ? (
            <Tip money={money}
              isComplete={isComplete}
              isEditable={permissions.can_edit_my_moves ? true : false}
              onChangeTextHandler={this.props.onChangeTextHandler} />
          ) : null}

        {/*Taxes section*/}
        {move && move.taxes_selected ? <Taxes totalTaxes={totalTaxes} /> : null}

        {/*Actions*/}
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

          <Text style={{ fontWeight: "bold", fontSize: 13 }}>${totalCost}</Text>
        </View>

        {/*Payment section*/}
        {(move &&
          money &&
          // (move.desposit && move.desposit != "" && move.desposit != 0)) ||
          // (move.payment && move.payment != "" && move.payment != 0) ? (
          <Payment money={money} payment={payment} balanceDue={balanceDue} />
        )}

        {!isComplete && permissions.can_edit_my_moves && (
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-around",
              marginTop: 20
            }}
          >
            <Button
              style={[styles.modalBtn, styles.modalBtnSecondary]}
              onPress={this.openAddChargeModal.bind(this)}
            >
              <Text style={{ fontSize: 14, color: '#444' }}>Add Charge</Text>
            </Button>
          </View>
        )}

        {/**MODAL FOR ADD CHARGE**/}
        <Modal
          isVisible={this.state.addChargeModalVisible}
          style={styles.modal}
        >
          {this.renderAddChargeModal()}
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
    //margin: 200, // This is the important style you need to set
    //height: 200,
    //width: 200
  },
  paymentTypeModal: {
    backgroundColor: "white",
    flex: 1
  },
  modalBtn: {
    height: 48,
    width: 128,
    justifyContent: 'center',
    borderRadius: 200,
    marginLeft: 16,
    marginRight: 16,
    backgroundColor: '#4285f4',
    elevation: 0
  },
  modalBtnDisabled: {
    height: 48,
    width: 128,
    justifyContent: 'center',
    borderRadius: 200,
    marginLeft: 16,
    marginRight: 16,
    backgroundColor: '#f8f8f8'
  },
  modalBtnSecondary: {
    backgroundColor: "#eeeeee",
  },
  modal: {
    backgroundColor: "white",
    alignSelf: "center",
    flex: 1,
    width: 344,
    borderRadius: 8,
  },
});
