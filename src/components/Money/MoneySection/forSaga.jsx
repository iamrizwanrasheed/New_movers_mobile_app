/* eslint-disable react/destructuring-assignment */
/* eslint-disable camelcase */
import React, { useEffect, useState } from "react";
import Modal from "react-native-modal";
import { FontAwesome } from "@expo/vector-icons";

import { View, Button, Text } from "native-base";

import MoveCost from "../MoveCost/forSaga";
import Ferries from "../Ferries/forSaga";
import Tip from "../TipSaga";
import Discount1 from "../Discounts/forSagaDiscount1";
import Discount2 from "../Discounts/forSagaDiscount2";
import Discount3 from "../Discounts/forSagaDiscount3";
import PercentDiscount from "../Discounts/PercentDiscount";
import Settlement from "../Settlement/forSaga";
import Insurance from "../Insurance/forSaga";
import Taxes from "../Taxes/forSaga";
import Payment from "../PaymentSaga";
import Total from "../TotalSaga";
import Packing from "../PackingSaga";
import OtherCost from "../OtherCostSaga";
import Surcharge from "../SurchargeSaga";
import Fuel from "../Fuel/forSaga";
import StairCharge from "../StairCharge/forSaga";

import AddChargeModal from "./AddChargeModalSaga";

import styles from "./stylesNative";

function MoneySection(props) {
  const [addChargeModalVisible, set_addChargeModalVisible] = useState(false);
  const [packingSelected, set_packingSelected] = useState(false);
  const [otherCostSelected, set_otherCostSelected] = useState(false);
  const [surchargeSelected, set_surchargeSelected] = useState(false);
  const [tipSelected, set_tipSelected] = useState(false);
  const [ferriesSelected, set_ferriesSelected] = useState(false);
  const [fuelSelected, set_fuelSelected] = useState(false);
  const [insuranceSelected, set_insuranceSelected] = useState(false);

  const [threePCashDiscountSelected, set_threePCashDiscountSelected] = useState(
    false
  );
  const [
    tenPMidMonthDiscountSelected,
    set_tenPMidMonthDiscountSelected
  ] = useState(false);
  const [
    fivePSeniorsDiscountSelected,
    set_fivePSeniorsDiscountSelected
  ] = useState(false);

  const [discount1Selected, set_discount1Selected] = useState(false);
  const [discount2Selected, set_discount2Selected] = useState(false);
  const [discount3Selected, set_discount3Selected] = useState(false);
  const [settlementSelected, set_settlementSelected] = useState(false);
  const [stairChargeSelected, set_stairChargeSelected] = useState(false);

  useEffect(() => {
    set_addChargeModalVisible(false);
    set_packingSelected(props.move.packing_selected || false);
    set_otherCostSelected(props.move.other_cost_selected || false);
    set_surchargeSelected(props.move.surchage_selected || false);
    set_tipSelected(props.move.tip_selected || false);
    set_ferriesSelected(props.move.ferries_selected || false);
    set_fuelSelected(props.move.fuel_cost_selected || false);
    set_insuranceSelected(props.move.insurance_selected || false);

    set_threePCashDiscountSelected(
      props.move.three_p_cash_discount_selected || false
    );
    set_tenPMidMonthDiscountSelected(
      props.move.ten_p_mid_month_discount_selected || false
    );
    set_fivePSeniorsDiscountSelected(
      props.move.five_p_seniors_discount_selected || false
    );

    set_discount1Selected(props.move.discount_selected || false);
    set_discount2Selected(props.move.discount2_selected || false);
    set_discount3Selected(props.move.discount3_selected || false);
    set_settlementSelected(props.move.settlement_selected || false);
    set_stairChargeSelected(props.move.stair_charge_selected || false);
  }, [props.move]);

  function onChargeCheck(charge) {
    if (charge === "packingSelected") {
      set_packingSelected(!packingSelected);
    }

    if (charge === "otherCostSelected") {
      set_otherCostSelected(!otherCostSelected);
    }

    if (charge === "surchargeSelected") {
      set_surchargeSelected(!surchargeSelected);
    }

    if (charge === "tipSelected") {
      set_tipSelected(!tipSelected);
    }

    if (charge === "ferriesSelected") {
      set_ferriesSelected(!ferriesSelected);
    }

    if (charge === "fuelSelected") {
      set_fuelSelected(!fuelSelected);
    }

    if (charge === "insuranceSelected") {
      set_insuranceSelected(!insuranceSelected);
    }

    if (charge === "threePCashDiscountSelected") {
      set_threePCashDiscountSelected(!threePCashDiscountSelected);
    }

    if (charge === "tenPMidMonthDiscountSelected") {
      set_tenPMidMonthDiscountSelected(!tenPMidMonthDiscountSelected);
    }

    if (charge === "fivePSeniorsDiscountSelected") {
      set_fivePSeniorsDiscountSelected(!fivePSeniorsDiscountSelected);
    }

    if (charge === "discount1Selected") {
      set_discount1Selected(!discount1Selected);
    }

    if (charge === "discount2Selected") {
      set_discount2Selected(!discount2Selected);
    }

    if (charge === "discount3Selected") {
      set_discount3Selected(!discount3Selected);
    }

    if (charge === "settlementSelected") {
      set_settlementSelected(!settlementSelected);
    }

    if (charge === "stairChargeSelected") {
      set_stairChargeSelected(!stairChargeSelected);
    }
  }

  function openAddChargeModal() {
    set_addChargeModalVisible(true);
  }

  function closeAddChargeModal() {
    set_addChargeModalVisible(false);
  }

  function cancelChargeModal() {
    const {
      packing_selected,
      other_cost_selected,
      surchage_selected,
      tip_selected,
      ferries_selected,
      fuel_cost_selected,
      insurance_selected,
      three_p_cash_discount_selected,
      ten_p_mid_month_discount_selected,
      five_p_seniors_discount_selected,
      discount_selected,
      discount2_selected,
      discount3_selected,
      settlement_selected,
      stair_charge_selected
    } = props.move;

    set_packingSelected(packing_selected || false);
    set_otherCostSelected(other_cost_selected || false);
    set_surchargeSelected(surchage_selected || false);
    set_tipSelected(tip_selected || false);
    set_ferriesSelected(ferries_selected || false);
    set_fuelSelected(fuel_cost_selected || false);
    set_insuranceSelected(insurance_selected || false);
    set_threePCashDiscountSelected(three_p_cash_discount_selected || false);
    set_tenPMidMonthDiscountSelected(
      ten_p_mid_month_discount_selected || false
    );
    set_fivePSeniorsDiscountSelected(five_p_seniors_discount_selected || false);

    set_discount1Selected(discount_selected || false);
    set_discount2Selected(discount2_selected || false);
    set_discount3Selected(discount3_selected || false);
    set_settlementSelected(settlement_selected || false);
    set_stairChargeSelected(stair_charge_selected || false);

    closeAddChargeModal();
  }

  const {
    money,
    move,
    when,
    where,
    payment,
    permissions,
    actionName,
    isComplete,
    onChangeTextHandler,
    actionsProps,
    stateData,
    timeout,
    set_timeout,
    handleActionButton,
    updateCostsSelected,
    provinceTaxes
  } = props;

  return (
    <View style={styles.moneySectionView}>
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
          dispatch={actionsProps.dispatch}
          updateMoveCostType={actionsProps.updateMoveCostType}
          updateMoveHourlyRate={actionsProps.updateMoveHourlyRate}
          stateData={stateData}
          timeout={timeout}
          set_timeout={set_timeout}
          actionName={actionName}
        />
      ) : null}

      {/** 3% Discount */}
      {move && money && move.three_p_cash_discount_selected ? (
        <PercentDiscount
          title="3% Cash Discount"
          amount={money.discount.amountthree_p_cash_discount}
          discount={money.discount.discountthree_p_cash_discount}
          discountType={money.discount.discount_typethree_p_cash_discount}
          description={money.discount.notesthree_p_cash_discount}
        />
      ) : null}

      {/** 5% Discount */}
      {move && money && move.five_p_seniors_discount_selected ? (
        <PercentDiscount
          title="5% Seniors Discount"
          amount={money.discount.amountfive_p_seniors_discount}
          discount={money.discount.discountfive_p_seniors_discount}
          discountType={money.discount.discount_typefive_p_seniors_discount}
          description={money.discount.notesfive_p_seniors_discount}
        />
      ) : null}

      {/** 10% Discount */}
      {move && money && move.ten_p_mid_month_discount_selected ? (
        <PercentDiscount
          title="10% Mid Month 3-25 Discount"
          amount={money.discount.amountten_p_mid_month_discount}
          discount={money.discount.discountten_p_mid_month_discount}
          discountType={money.discount.discount_typeten_p_mid_month_discount}
          description={money.discount.notesten_p_mid_month_discount}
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
          dispatch={actionsProps.dispatch}
          updateDiscount1Type={actionsProps.updateDiscount1Type}
          updateDiscount1Amount={actionsProps.updateDiscount1Amount}
          updateDiscount1Notes={actionsProps.updateDiscount1Notes}
          stateData={stateData}
          timeout={timeout}
          set_timeout={set_timeout}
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
          dispatch={actionsProps.dispatch}
          updateDiscount2Type={actionsProps.updateDiscount2Type}
          updateDiscount2Amount={actionsProps.updateDiscount2Amount}
          updateDiscount2Notes={actionsProps.updateDiscount2Notes}
          stateData={stateData}
          timeout={timeout}
          set_timeout={set_timeout}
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
          dispatch={actionsProps.dispatch}
          updateDiscount3Type={actionsProps.updateDiscount3Type}
          updateDiscount3Amount={actionsProps.updateDiscount3Amount}
          updateDiscount3Notes={actionsProps.updateDiscount3Notes}
          stateData={stateData}
          timeout={timeout}
          set_timeout={set_timeout}
        />
      ) : null}

      {/* Settlement section */}
      {move && money && move.settlement_selected ? (
        <Settlement
          money={money}
          isComplete={isComplete}
          permissions={permissions}
          onChangeTextHandler={onChangeTextHandler}
          dispatch={actionsProps.dispatch}
          updateSettlementCostAmount={actionsProps.updateSettlementCostAmount}
          stateData={stateData}
          state_timeout={timeout}
          state_set_timeout={set_timeout}
        />
      ) : null}

      {/* Packing section */}
      {move && money && move.packing_selected ? (
        <Packing
          money={money}
          permissions={permissions}
          isComplete={isComplete}
          onChangeTextHandler={onChangeTextHandler}
          dispatch={actionsProps.dispatch}
          updateCharges={actionsProps.updateCharges}
          updatePackingAmount={actionsProps.updatePackingAmount}
          stateData={stateData}
          timeout={timeout}
          set_timeout={set_timeout}
        />
      ) : null}

      {/* Other cost section */}
      {money && move && move.other_cost_selected ? (
        <OtherCost
          money={money}
          permissions={permissions}
          isComplete={isComplete}
          onChangeTextHandler={onChangeTextHandler}
          dispatch={actionsProps.dispatch}
          updateOtherCostAmount={actionsProps.updateOtherCostAmount}
          updateCharges={actionsProps.updateCharges}
          stateData={stateData}
          timeout={timeout}
          set_timeout={set_timeout}
        />
      ) : null}

      {/* Surcharge section */}
      {move && money && move.surchage_selected ? (
        <Surcharge
          money={money}
          permissions={permissions}
          isComplete={isComplete}
          onChangeTextHandler={onChangeTextHandler}
          dispatch={actionsProps.dispatch}
          updateSurchargeCostAmount={actionsProps.updateSurchargeCostAmount}
          updateCharges={actionsProps.updateCharges}
          stateData={stateData}
          timeout={timeout}
          set_timeout={set_timeout}
        />
      ) : null}

      {/* Fuel section */}
      {move && money && move.fuel_cost_selected ? (
        <Fuel
          money={money}
          permissions={permissions}
          isComplete={isComplete}
          onChangeTextHandler={onChangeTextHandler}
          dispatch={actionsProps.dispatch}
          updateFuelType={actionsProps.updateFuelType}
          updateFuelAmount={actionsProps.updateFuelAmount}
          updateFuelKilometers={actionsProps.updateFuelKilometers}
          stateData={stateData}
          timeout={timeout}
          set_timeout={set_timeout}
        />
      ) : null}

      {/* Insurance section */}
      {move && money && move.insurance_selected ? (
        <Insurance
          money={money}
          permissions={permissions}
          isComplete={isComplete}
          onChangeTextHandler={onChangeTextHandler}
          dispatch={actionsProps.dispatch}
          updateInsuranceType={actionsProps.updateInsuranceType}
          updateInsuranceAmount={actionsProps.updateInsuranceAmount}
          updateInsuranceValuation={actionsProps.updateInsuranceValuation}
          stateData={stateData}
          timeout={timeout}
          set_timeout={set_timeout}
        />
      ) : null}

      {/* Ferries section */}
      {move && money && move.ferries_selected ? (
        <Ferries
          money={money}
          permissions={permissions}
          isComplete={isComplete}
          onChangeTextHandler={onChangeTextHandler}
          dispatch={actionsProps.dispatch}
          updateFerryCostAmount={actionsProps.updateFerryCostAmount}
          stateData={stateData}
          timeout={timeout}
          set_timeout={set_timeout}
        />
      ) : null}

      {/* Tip section */}
      {move && money && move.tip_selected ? (
        <Tip
          money={money}
          permissions={permissions}
          isComplete={isComplete}
          onChangeTextHandler={onChangeTextHandler}
          dispatch={actionsProps.dispatch}
          updateTipCostAmount={actionsProps.updateTipCostAmount}
          stateData={stateData}
          timeout={timeout}
          set_timeout={set_timeout}
        />
      ) : null}

      {console.log(money.stair_charge)}

      {move && move.stair_charge_selected ? (
        <StairCharge
          money={money}
          permissions={permissions}
          isComplete={isComplete}
          onChangeTextHandler={onChangeTextHandler}
          dispatch={actionsProps.dispatch}
          updateStairChargeType={actionsProps.updateStairChargeType}
          updateStairChargeAmount={actionsProps.updateStairChargeAmount}
          updateStairChargeStairs={actionsProps.updateStairChargeStairs}
          // updateTipCostAmount={actionsProps.updateTipCostAmount}
          stateData={stateData}
          timeout={timeout}
          set_timeout={set_timeout}
        />
      ) : null}

      {/* Taxes section */}
      {move && move.taxes_selected ? (
        <Taxes
          move={move}
          permissions={permissions}
          isComplete={isComplete}
          onChangeTextHandler={onChangeTextHandler}
          dispatch={actionsProps.dispatch}
          updateGstTaxChecked={actionsProps.updateGstTaxChecked}
          updatePstTaxChecked={actionsProps.updatePstTaxChecked}
          stateData={stateData}
          timeout={timeout}
          set_timeout={set_timeout}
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
          dispatch={actionsProps.dispatch}
          updateDeposit={actionsProps.updateDeposit}
          stateData={stateData}
          timeout={timeout}
          set_timeout={set_timeout}
        />
      )}

      {/* Payment section */}
      {move && money && money.payment && money.payment !== 0 ? (
        <Payment money={money} payment={payment} />
      ) : null}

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
            onPress={openAddChargeModal}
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
        <AddChargeModal
          tenPMidMonthDiscountSelected={tenPMidMonthDiscountSelected}
          fivePSeniorsDiscountSelected={fivePSeniorsDiscountSelected}
          threePCashDiscountSelected={threePCashDiscountSelected}
          discount1Selected={discount1Selected}
          discount2Selected={discount2Selected}
          discount3Selected={discount3Selected}
          packingSelected={packingSelected}
          otherCostSelected={otherCostSelected}
          surchargeSelected={surchargeSelected}
          tipSelected={tipSelected}
          ferriesSelected={ferriesSelected}
          fuelSelected={fuelSelected}
          insuranceSelected={insuranceSelected}
          settlementSelected={settlementSelected}
          stairChargeSelected={stairChargeSelected}
          cancelChargeModal={cancelChargeModal}
          onChargeCheck={onChargeCheck}
          dispatch={actionsProps.dispatch}
          //
          // acceptChargeModal={AcceptChargeModal}
          closeAddChargeModal={closeAddChargeModal}
          updateCostsSelected={updateCostsSelected}
          money={money}
          move={move}
          where={where}
          when={when}
          provinceTaxes={provinceTaxes}
        />
      </Modal>
    </View>
  );
}

export default MoneySection;
