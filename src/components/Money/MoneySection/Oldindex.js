import React from "react";
import Modal from "react-native-modal";
import { FontAwesome } from "@expo/vector-icons";
import { StyleSheet } from "react-native";
import { View, Button, Text, ListItem, CheckBox, Body } from "native-base";
import MoveCost from "../MoveCost";
import Ferries from "../Ferries";
import Tip from "../Tip";
import Discount1 from "../Discounts/Discount1";
import Discount2 from "../Discounts/Discount2";
import Discount3 from "../Discounts/Discount3";
import Settlement from "../Settlement";
import Insurance from "../Insurance";
import Taxes from "../Taxes";
import Payment from "../Payment";
import Total from "../Total";
import Packing from "../Packing";
import OtherCost from "../OtherCost";
import Surcharge from "../Surcharge";
import Fuel from "../Fuel";
import { getTimeDiff } from "../../../utils/helperFunction";
import { recalculateAllCosts } from "../../../utils/screens/Moves/MoveDetailHelper";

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
      packingSelected: props.move.packing_selected || false,
      otherCostSelected: props.move.other_cost_selected || false,
      surchargeSelected: props.move.surchage_selected || false,
      tipSelected: props.move.tip_selected || false,
      ferriesSelected: props.move.ferries_selected || false,
      fuelSelected: props.move.fuel_cost_selected || false,
      insuranceSelected: props.move.insurance_selected || false,
      discount1Selected: props.move.discount_selected || false,
      discount2Selected: props.move.discount2_selected || false,
      discount3Selected: props.move.discount3_selected || false,
      settlementSelected: props.move.settlement_selected || false
    };
  }

  UNSAFE_componentWillReceiveProps(newProps) {
    if (
      newProps.move.packing_selected !== this.props.move.packing_selected ||
      newProps.move.other_cost_selected !==
        this.props.move.other_cost_selected ||
      newProps.move.surchage_selected !== this.props.move.surchage_selected ||
      newProps.move.tip_selected !== this.props.move.tip_selected ||
      newProps.move.ferries_selected !== this.props.move.ferries_selected ||
      newProps.move.fuel_cost_selected !== this.props.move.fuel_cost_selected ||
      newProps.move.insurance_selected !== this.props.move.insurance_selected ||
      newProps.move.discount_selected !== this.props.move.discount_selected ||
      newProps.move.discount2_selected !== this.props.move.discount2_selected ||
      newProps.move.discount3_selected !== this.props.move.discount3_selected ||
      newProps.move.settlement_selected !== this.props.move.settlement_selected
    ) {
      this.setState({
        packingSelected: newProps.move.packing_selected,
        otherCostSelected: newProps.move.other_cost_selected,
        surchargeSelected: newProps.move.surchage_selected,
        tipSelected: newProps.move.tip_selected,
        ferriesSelected: newProps.move.ferries_selected,
        fuelSelected: newProps.move.fuel_cost_selected,
        insuranceSelected: newProps.move.insurance_selected,
        discount1Selected: newProps.move.discount_selected,
        discount2Selected: newProps.move.discount2_selected,
        discount3Selected: newProps.move.discount3_selected,
        settlementSelected: newProps.move.settlement_selected
      });
    }
  }

  onChargeCheck(charge) {
    const {
      packingSelected,
      otherCostSelected,
      surchargeSelected,
      tipSelected,
      ferriesSelected,
      fuelSelected,
      insuranceSelected,
      discount1Selected,
      discount2Selected,
      discount3Selected,
      settlementSelected
    } = this.state;
    if (charge === "packingSelected") {
      this.setState({
        packingSelected: !packingSelected
      });
    }
    if (charge === "otherCostSelected") {
      this.setState({
        otherCostSelected: !otherCostSelected
      });
    }
    if (charge === "surchargeSelected") {
      this.setState({
        surchargeSelected: !surchargeSelected
      });
    }
    if (charge === "tipSelected") {
      this.setState({
        tipSelected: !tipSelected
      });
    }
    if (charge === "ferriesSelected") {
      this.setState({
        ferriesSelected: !ferriesSelected
      });
    }
    if (charge === "fuelSelected") {
      this.setState({
        fuelSelected: !fuelSelected
      });
    }
    if (charge === "insuranceSelected") {
      this.setState({
        insuranceSelected: !insuranceSelected
      });
    }
    if (charge === "discount1Selected") {
      this.setState({
        discount1Selected: !discount1Selected
      });
    }
    if (charge === "discount2Selected") {
      this.setState({
        discount2Selected: !discount2Selected
      });
    }
    if (charge === "discount3Selected") {
      this.setState({
        discount3Selected: !discount3Selected
      });
    }
    if (charge === "settlementSelected") {
      this.setState({
        settlementSelected: !settlementSelected
      });
    }
  }

  openAddChargeModal() {
    this.setState({
      addChargeModalVisible: true
    });
  }

  closeAddChargeModal() {
    this.setState({
      addChargeModalVisible: false
    });
  }

  cancelChargeModal() {
    const {
      packing_selected,
      other_cost_selected,
      surchage_selected,
      tip_selected,
      ferries_selected,
      fuel_cost_selected,
      insurance_selected,
      discount_selected,
      discount2_selected,
      discount3_selected,
      settlement_selected
    } = this.props.move;
    this.setState({
      packingSelected: packing_selected || false,
      otherCostSelected: other_cost_selected || false,
      surchargeSelected: surchage_selected || false,
      tipSelected: tip_selected || false,
      ferriesSelected: ferries_selected || false,
      fuelSelected: fuel_cost_selected || false,
      insuranceSelected: insurance_selected || false,
      discount1Selected: discount_selected || false,
      discount2Selected: discount2_selected || false,
      discount3Selected: discount3_selected || false,
      settlementSelected: settlement_selected || false
    });
    this.closeAddChargeModal();
  }

  acceptChargeModal() {
    const {
      packingSelected,
      otherCostSelected,
      surchargeSelected,
      tipSelected,
      fuelSelected,
      ferriesSelected,
      insuranceSelected,
      discount1Selected,
      discount2Selected,
      discount3Selected,
      settlementSelected
    } = this.state;
    const { money, move, where, when, provinceTaxes } = this.props;

    const timeStart = money.start_time;
    const timeBreak = money.move_cost.breaks;
    const timeStop = money.stop_time;
    const timeDiff = timeStop ? getTimeDiff(timeStart, timeStop) : 0;
    const timeDiffDecimal = timeDiff.diffInDecimal || 0;

    const packingAmount =
      move.packing_selected != packingSelected
        ? 0
        : money.packing_supplies.total_packing || 0;
    const otherCostAmount =
      move.other_cost_selected != otherCostSelected
        ? 0
        : money.other_cost.other_cost || 0;
    const surchargeAmount =
      move.surchage_selected != surchargeSelected
        ? 0
        : money.surcharge.surcharge || 0;
    const tipAmount =
      move.tip_selected != tipSelected ? 0 : money.tip.tip_cost || 0;
    const ferriesAmount =
      move.ferries_selected != ferriesSelected
        ? 0
        : money.ferries.ferry_cost || 0;
    const settlementAmount =
      move.settlement_selected != settlementSelected
        ? 0
        : money.settlement.amount || 0;

    const fuelAmount =
      move.fuel_cost_selected != fuelSelected ? 0 : money.fuel.fuel_cost || 0;
    const fuelKilometers =
      move.fuel_cost_selected != fuelSelected ? 0 : money.fuel.kilometers || 0;
    const fuelType =
      move.fuel_cost_selected != fuelSelected ? "Fixed" : money.fuel.fuel_type;

    const insuranceAmount =
      move.insurance_selected != insuranceSelected
        ? 0
        : money.insurance.amount || 0;
    const insuranceValuation =
      move.insurance_selected != insuranceSelected
        ? 0
        : money.insurance.valuation || 0;
    const insuranceType =
      move.insurance_selected != insuranceSelected
        ? "Fixed"
        : money.insurance.insurance_type;

    const discount1Amount =
      move.discount_selected != discount1Selected
        ? 0
        : money.discount.amount || 0;
    const discount1Type = money.discount.discount_type;

    const discount2Amount =
      move.discount2_selected != discount2Selected
        ? 0
        : money.discount.amount2 || 0;
    const discount2Type = money.discount.discount_type2;

    const discount3Amount =
      move.discount3_selected != discount3Selected
        ? 0
        : money.discount.amount3 || 0;
    const discount3Type = money.discount.discount_type3;

    // let timeDiffFormatted = timeDiff['diffFormatted'] || '00:00';
    const allCost = recalculateAllCosts(
      money.move_cost.cost_type,
      timeStop,
      timeBreak,
      money.move_cost.travel,
      timeDiffDecimal,
      when.details.estimation_time,
      money.move_cost.minimum_time,
      money.move_cost.hourly_rate,

      discount1Selected,
      discount1Amount,
      discount1Type,

      discount2Selected,
      discount2Amount,
      discount2Type,

      discount3Selected,
      discount3Amount,
      discount3Type,

      fuelSelected,
      fuelAmount,
      fuelType,
      fuelKilometers,

      insuranceSelected,
      insuranceType,
      insuranceAmount,
      insuranceValuation,

      packingSelected,
      packingAmount,

      otherCostSelected,
      otherCostAmount,

      surchargeSelected,
      surchargeAmount,

      ferriesSelected,
      ferriesAmount,

      settlementSelected,
      settlementAmount,

      tipSelected,
      tipAmount,

      money.desposit,
      money.payment,

      provinceTaxes,
      move.pst_checked,
      move.gst_hst_checked,
      where.location_to
    );

    const fieldsToUpdate = [
      {
        fieldId: "move_record[packing_selected]",
        value: packingSelected || false
      },
      {
        fieldId: "move_record[other_cost_selected]",
        value: otherCostSelected || false
      },
      {
        fieldId: "move_record[surchage_selected]",
        value: surchargeSelected || false
      },
      {
        fieldId: "move_record[tip_selected]",
        value: tipSelected || false
      },
      {
        fieldId: "move_record[fuel_cost_selected]",
        value: fuelSelected || false
      },
      {
        fieldId: "move_record[ferries_selected]",
        value: ferriesSelected || false
      },
      {
        fieldId: "move_record[insurance_selected]",
        value: insuranceSelected || false
      },
      {
        fieldId: "move_record[discount_selected]",
        value: discount1Selected || false
      },
      {
        fieldId: "move_record[discount2_selected]",
        value: discount2Selected || false
      },
      {
        fieldId: "move_record[discount3_selected]",
        value: discount3Selected || false
      },
      {
        fieldId: "move_record[settlement_selected]",
        value: settlementSelected || false
      },
      {
        fieldId: `cost_hourly[${money.move_cost.id}][start]`,
        value: money.start_time
      },
      {
        fieldId: `cost_hourly[${money.move_cost.id}][stop]`,
        value: money.stop_time
      },
      {
        fieldId: `cost_hourly[${money.move_cost.id}][breaks]`,
        value: money.move_cost.breaks
      },
      {
        fieldId: `packing[${money.move_cost.id}][other]`,
        value: packingAmount
      },
      {
        fieldId: `packing[${money.move_cost.id}][total_packing]`,
        value: packingAmount
      },
      {
        fieldId: `other_cost[${money.move_cost.id}][other_cost]`,
        value: otherCostAmount
      },
      {
        fieldId: `surcharge[${money.move_cost.id}][surcharge]`,
        value: surchargeAmount
      },
      {
        fieldId: `tip[${money.tip.id}][amount]`,
        value: tipAmount
      },
      {
        fieldId: `tip[${money.tip.id}][tip_cost]`,
        value: tipAmount
      },
      {
        fieldId: `fuel_cost[${money.move_cost.id}][amount]`,
        value: fuelAmount
      },
      {
        fieldId: `fuel_cost[${money.move_cost.id}][kilometers]`,
        value: fuelKilometers
      },
      {
        fieldId: `fuel_cost[${money.move_cost.id}][fuel_type]`,
        value: fuelType
      },
      {
        fieldId: `fuel_cost[${money.move_cost.id}][fuel_cost]`,
        value: allCost.newFuelCost
      },
      {
        fieldId: `insurance[${money.move_cost.id}][insurance_type]`,
        value: insuranceType
      },
      {
        fieldId: `insurance[${money.move_cost.id}][amount]`,
        value: insuranceAmount
      },
      {
        fieldId: `insurance[${money.move_cost.id}][valuation]`,
        value: insuranceValuation
      },
      {
        fieldId: `insurance[${money.move_cost.id}][insurance_cost]`,
        value: allCost.newInsuranceCost
      },
      {
        fieldId: `ferry[${money.ferries.id}][amount]`,
        value: ferriesAmount
      },
      {
        fieldId: `ferry[${money.ferries.id}][ferry_cost]`,
        value: ferriesAmount
      },
      {
        fieldId: `settlement[${money.settlement.id}][amount]`,
        value: settlementAmount
      },
      {
        fieldId: `discount[${money.move_cost.id}][discount_type]`,
        value: discount1Type
      },
      {
        fieldId: `discount[${money.move_cost.id}][amount]`,
        value: discount1Amount
      },
      {
        fieldId: `discount[${money.move_cost.id}][discount]`,
        value: allCost.newDiscount1Cost
      },
      {
        fieldId: `discount[${money.move_cost.id}][discount_type2]`,
        value: discount2Type
      },
      {
        fieldId: `discount[${money.move_cost.id}][amount2]`,
        value: discount2Amount
      },
      {
        fieldId: `discount[${money.move_cost.id}][discount2]`,
        value: allCost.newDiscount2Cost
      },
      {
        fieldId: `discount[${money.move_cost.id}][discount_type3]`,
        value: discount3Type
      },
      {
        fieldId: `discount[${money.move_cost.id}][amount3]`,
        value: discount3Amount
      },
      {
        fieldId: `discount[${money.move_cost.id}][discount3]`,
        value: allCost.newDiscount3Cost
      },
      {
        fieldId: "move_record[total_cost]",
        value: allCost.newTotalCost
      },
      {
        fieldId: "move_record[balance_due]",
        value: allCost.newBalanceDue
      },
      {
        fieldId: "move_record[gst_hst]",
        value: allCost.hstTax
      },
      {
        fieldId: "move_record[pst]",
        value: allCost.pstTax
      }
    ];

    this.props.updateCostsSelected(
      this.props.move.id,
      fieldsToUpdate,
      allCost.hstTax,
      allCost.pstTax,
      packingSelected,
      packingAmount,
      otherCostSelected,
      otherCostAmount,
      surchargeSelected,
      surchargeAmount,
      tipSelected,
      tipAmount,
      ferriesSelected,
      ferriesAmount,
      settlementSelected,
      settlementAmount,
      fuelSelected,
      fuelKilometers,
      fuelType,
      fuelAmount,
      allCost.newFuelCost,
      insuranceSelected,
      insuranceType,
      insuranceAmount,
      insuranceValuation,
      allCost.newInsuranceCost,
      discount1Selected,
      discount1Type,
      discount1Amount,
      allCost.newDiscount1Cost,
      discount2Selected,
      discount2Type,
      discount2Amount,
      allCost.newDiscount2Cost,
      discount3Selected,
      discount3Type,
      discount3Amount,
      allCost.newDiscount3Cost,
      allCost.newTotalCost,
      allCost.newBalanceDue
    );
    this.closeAddChargeModal();
  }

  renderAddChargeModal = () => (
    <View style={{ flex: 1, padding: 24, borderRadius: 8 }}>
      <Text style={styles.modalTitle}>Add Charges</Text>
      <ListItem onPress={this.onChargeCheck.bind(this, "discount1Selected")}>
        <CheckBox checked={this.state.discount1Selected} />
        <Body>
          <Text>Discount</Text>
        </Body>
      </ListItem>
      <ListItem onPress={this.onChargeCheck.bind(this, "discount2Selected")}>
        <CheckBox checked={this.state.discount2Selected} />
        <Body>
          <Text>Discount</Text>
        </Body>
      </ListItem>
      <ListItem onPress={this.onChargeCheck.bind(this, "discount3Selected")}>
        <CheckBox checked={this.state.discount3Selected} />
        <Body>
          <Text>Discount</Text>
        </Body>
      </ListItem>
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
      <ListItem onPress={this.onChargeCheck.bind(this, "ferriesSelected")}>
        <CheckBox checked={this.state.ferriesSelected} />
        <Body>
          <Text>Ferries & Tolls</Text>
        </Body>
      </ListItem>
      <ListItem onPress={this.onChargeCheck.bind(this, "fuelSelected")}>
        <CheckBox checked={this.state.fuelSelected} />
        <Body>
          <Text>Fuel</Text>
        </Body>
      </ListItem>
      <ListItem onPress={this.onChargeCheck.bind(this, "insuranceSelected")}>
        <CheckBox checked={this.state.insuranceSelected} />
        <Body>
          <Text>Insurance</Text>
        </Body>
      </ListItem>

      <ListItem onPress={this.onChargeCheck.bind(this, "settlementSelected")}>
        <CheckBox checked={this.state.settlementSelected} />
        <Body>
          <Text>Settlement</Text>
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
          onPress={this.cancelChargeModal.bind(this)}
        >
          <Text
            style={{
              fontSize: 14,
              color: "#444"
            }}
          >
            Cancel
          </Text>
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
      when,
      payment,
      permissions,
      actionName,
      isComplete,
      onChangeTextHandler,
      handleActionButton
    } = this.props;
    const { addChargeModalVisible } = this.state;

    // console.log(money);
    return (
      <View style={{ flex: 1, flexDirection: "column", paddingBottom: 8 }}>
        {/* Move cost section */}
        {money && move && money.move_cost ? (
          <MoveCost
            money={money}
            when={when}
            move={move}
            isComplete={isComplete}
            permissions={permissions}
            handleActionButton={handleActionButton}
            onChangeTextHandler={onChangeTextHandler}
            actionName={actionName}
          />
        ) : null}

        {/* Discount 1 section */}
        {move && money && move.discount_selected ? (
          <Discount1
            amount={money.discount.amount}
            isComplete={isComplete}
            permissions={permissions}
            notes={money.discount.notes}
            discountType={money.discount.discount_type}
            discount={money.discount.discount}
            onChangeTextHandler={onChangeTextHandler}
          />
        ) : null}

        {/* Discount 2 section */}
        {move && money && move.discount2_selected ? (
          <Discount2
            amount={money.discount.amount2}
            isComplete={isComplete}
            permissions={permissions}
            notes={money.discount.notes2}
            discountType={money.discount.discount_type2}
            discount={money.discount.discount2}
            onChangeTextHandler={onChangeTextHandler}
          />
        ) : null}

        {/* Discount 3 section */}
        {move && money && move.discount3_selected ? (
          <Discount3
            amount={money.discount.amount3}
            isComplete={isComplete}
            permissions={permissions}
            notes={money.discount.notes3}
            discountType={money.discount.discount_type3}
            discount={money.discount.discount3}
            onChangeTextHandler={onChangeTextHandler}
          />
        ) : null}

        {/* Settlement section */}
        {move && money && move.settlement_selected ? (
          <Settlement
            money={money}
            isComplete={isComplete}
            permissions={permissions}
            onChangeTextHandler={onChangeTextHandler}
          />
        ) : null}

        {/* Packing section */}
        {move && money && move.packing_selected ? (
          <Packing
            money={money}
            permissions={permissions}
            isComplete={isComplete}
            onChangeTextHandler={onChangeTextHandler}
          />
        ) : null}

        {/* Other cost section */}
        {money && move && move.other_cost_selected ? (
          <OtherCost
            money={money}
            permissions={permissions}
            isComplete={isComplete}
            onChangeTextHandler={onChangeTextHandler}
          />
        ) : null}

        {/* Surcharge section */}
        {move && money && move.surchage_selected ? (
          <Surcharge
            money={money}
            permissions={permissions}
            isComplete={isComplete}
            onChangeTextHandler={onChangeTextHandler}
          />
        ) : null}

        {/* Fuel section */}
        {move && money && move.fuel_cost_selected ? (
          <Fuel
            money={money}
            permissions={permissions}
            isComplete={isComplete}
            onChangeTextHandler={onChangeTextHandler}
          />
        ) : null}

        {/* Insurance section */}
        {move && money && move.insurance_selected ? (
          <Insurance
            money={money}
            permissions={permissions}
            isComplete={isComplete}
            onChangeTextHandler={onChangeTextHandler}
          />
        ) : null}

        {/* Ferries section */}
        {move && money && move.ferries_selected ? (
          <Ferries
            money={money}
            permissions={permissions}
            isComplete={isComplete}
            onChangeTextHandler={onChangeTextHandler}
          />
        ) : null}

        {/* Tip section */}
        {move && money && move.tip_selected ? (
          <Tip
            money={money}
            permissions={permissions}
            isComplete={isComplete}
            onChangeTextHandler={onChangeTextHandler}
          />
        ) : null}

        {/* Taxes section */}
        {move && move.taxes_selected ? (
          <Taxes
            move={move}
            permissions={permissions}
            isComplete={isComplete}
            onChangeTextHandler={onChangeTextHandler}
          />
        ) : null}

        {/* Actions */}
        {/* Total section */}
        {move && money && (
          <Total
            move={move}
            money={money}
            permissions={permissions}
            isComplete={isComplete}
            onChangeTextHandler={onChangeTextHandler}
          />
        )}

        {/* Payment section */}
        {move && money && money.payment && money.payment !== 0 && (
          <Payment money={money} payment={payment} />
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
              <FontAwesome name="plus" size={18} />
              <Text
                style={{
                  fontSize: 14,
                  color: "#444"
                }}
              >
                Add Charge
              </Text>
            </Button>
          </View>
        )}

        {/** MODAL FOR ADD CHARGE* */}
        <Modal isVisible={addChargeModalVisible} style={styles.modal}>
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
    flex: 1
  },
  modalBtn: {
    height: 48,
    width: 160,
    justifyContent: "center",
    borderRadius: 200,
    marginLeft: 16,
    marginRight: 16,
    backgroundColor: "#4285f4",
    elevation: 0
  },
  modalBtnDisabled: {
    height: 48,
    width: 160,
    justifyContent: "center",
    borderRadius: 200,
    marginLeft: 16,
    marginRight: 16,
    backgroundColor: "#f8f8f8"
  },
  modalBtnSecondary: {
    backgroundColor: "#ccc"
  },
  modal: {
    backgroundColor: "white",
    alignSelf: "center",
    flex: 1,
    width: 344,
    borderRadius: 8
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: "bold",
    alignSelf: "flex-start",
    marginTop: 8,
    marginBottom: 24,
    color: "#444"
  }
});
