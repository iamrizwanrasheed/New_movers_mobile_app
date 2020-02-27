/* eslint-disable camelcase */

import {
  MoveCostType,
  MoveHourlyRate,
  DiscoundType,
  DiscoundType2,
  DiscoundType3,
  DiscountAmount,
  DiscountAmount2,
  DiscountAmount3,
  DiscountNotes,
  DiscountNotes2,
  DiscountNotes3,
  PackingDescription,
  PackingAmount,
  OtherCostAmount,
  OtherCostDescription,
  SurchargeDescription,
  SurchargeAmount,
  FuelType,
  FuelAmount,
  FuelKilometers,
  InsuranceType,
  InsuranceAmount,
  InsuranceValuation,
  FerryAmount,
  TipAmount,
  SettlementAmount,
  Deposit,
  TaxGstChecked,
  TaxPstChecked,
  StairChargeAmount,
  StairChargeStairs,
  StairChargeType
} from "./RecalculatorsCosts";

function onChangeTextHandler(
  timeout,
  set_timeout,
  value,
  type,
  data,
  actionForChange
  // updateMoveCostType,
  // updateMoveHourlyRate,
  // updateDiscount1Type,
  // updateDiscount2Type,
  // updateDiscount3Type,
  // updateDiscount1Amount,
  // updateDiscount2Amount,
  // updateDiscount3Amount,
  // updateDiscount1Notes,
  // updateDiscount2Notes,
  // updateDiscount3Notes,
  // updateCharges,
  // updatePackingAmount,
  // updateOtherCostAmount,
  // updateSurchargeCostAmount,
  // updateFuelType,
  // updateFuelAmount,
  // updateFuelKilometers,
  // updateInsuranceType,
  // updateInsuranceAmount,
  // updateInsuranceValuation,
  // updateFerryCostAmount,
  // updateTipCostAmount,
  // updateSettlementCostAmount,
  // updateDeposit,
  // updateGstTaxChecked,
  // updatePstTaxChecked
) {
  // let newTotalCost;
  // let totalCostWithTaxes;
  // let newBalanceDue;
  // let timeStart;
  // let timeStop;
  // let timeBreak;
  // let timeDiff;
  // let timeDiffDecimal;
  // let timeDiffFormatted;
  // let allCost;

  /** */
  // const { data } = this.state;
  // const totalTip =
  //   (data && data.money && data.money.tip && data.money.tip.amount) || 0;
  if (timeout) clearTimeout(timeout);
  set_timeout(
    setTimeout(() => {
      /** Move Cost */
      if (type === "move_cost_type") {
        // MoveCostType(value, data, updateMoveCostType);
        MoveCostType(value, data, actionForChange);
      }

      if (type === "move_hourly_rate") {
        // MoveHourlyRate(value, data, updateMoveHourlyRate);
        MoveHourlyRate(value, data, actionForChange);
      }

      /** Discount */
      if (type === "discount_type") {
        // DiscoundType(value, data, updateDiscount1Type);
        DiscoundType(value, data, actionForChange);
      }

      if (type === "discount_type2") {
        // DiscoundType2(value, data, updateDiscount2Type);
        DiscoundType2(value, data, actionForChange);
      }

      if (type === "discount_type3") {
        // DiscoundType3(value, data, updateDiscount3Type);
        DiscoundType3(value, data, actionForChange);
      }

      if (type === "discount_amount") {
        // DiscountAmount(value, data, updateDiscount1Amount);
        DiscountAmount(value, data, actionForChange);
      }

      if (type === "discount_amount2") {
        // DiscountAmount2(value, data, updateDiscount2Amount);
        DiscountAmount2(value, data, actionForChange);
      }

      if (type === "discount_amount3") {
        // DiscountAmount3(value, data, updateDiscount3Amount);
        DiscountAmount3(value, data, actionForChange);
      }

      if (type === "discount_notes") {
        // DiscountNotes(value, data, updateDiscount1Notes);
        DiscountNotes(value, data, actionForChange);
      }

      if (type === "discount_notes2") {
        // DiscountNotes2(value, data, updateDiscount2Notes);
        DiscountNotes2(value, data, actionForChange);
      }

      if (type === "discount_notes3") {
        // DiscountNotes3(value, data, updateDiscount3Notes);
        DiscountNotes3(value, data, actionForChange);
      }

      /** Packing */
      if (type === "packing_description") {
        // PackingDescription(value, data, updateCharges);
        PackingDescription(value, data, actionForChange);
      }

      if (type === "packing_amount") {
        // PackingAmount(value, data, updatePackingAmount);
        PackingAmount(value, data, actionForChange);
      }

      /** Other Cost */
      if (type === "other_cost_description") {
        // OtherCostDescription(value, data, updateCharges);
        OtherCostDescription(value, data, actionForChange);
      }

      if (type === "other_cost_amount") {
        // OtherCostAmount(value, data, updateOtherCostAmount);
        OtherCostAmount(value, data, actionForChange);
      }

      /** Surcharge */
      if (type === "surcharge_description") {
        // SurchargeDescription(value, data, updateCharges);
        SurchargeDescription(value, data, actionForChange);
      }

      if (type === "surcharge_amount") {
        // SurchargeAmount(value, data, updateSurchargeCostAmount);
        SurchargeAmount(value, data, actionForChange);
      }

      /** Fuel type */
      if (type === "fuel_type") {
        // FuelType(value, data, updateFuelType);
        FuelType(value, data, actionForChange);
      }

      /** Fuel amount */
      if (type === "fuel_amount") {
        // FuelAmount(value, data, updateFuelAmount);
        FuelAmount(value, data, actionForChange);
      }

      /** Fuel type */
      if (type === "fuel_kilometers") {
        // FuelKilometers(value, data, updateFuelKilometers);
        FuelKilometers(value, data, actionForChange);
      }

      /** Insurance type */
      if (type === "insurance_type") {
        // InsuranceType(value, data, updateInsuranceType);
        InsuranceType(value, data, actionForChange);
      }

      /** Insurance amount */
      if (type === "insurance_amount") {
        // InsuranceAmount(value, data, updateInsuranceAmount);
        InsuranceAmount(value, data, actionForChange);
      }

      /** Insurance valuation */
      if (type === "insurance_valuation") {
        // InsuranceValuation(value, data, updateInsuranceValuation);
        InsuranceValuation(value, data, actionForChange);
      }

      /** Ferry amount */
      if (type === "ferry_amount") {
        // FerryAmount(value, data, updateFerryCostAmount);
        FerryAmount(value, data, actionForChange);
      }

      /** Tip */
      if (type === "tip_amount") {
        // TipAmount(value, data, updateTipCostAmount);
        TipAmount(value, data, actionForChange);
      }

      /** Settlement */
      if (type === "settlement_amount") {
        // SettlementAmount(value, data, updateSettlementCostAmount);
        SettlementAmount(value, data, actionForChange);
      }

      /** Insurance valuation */
      if (type === "deposit") {
        // Deposit(value, data, updateDeposit);
        Deposit(value, data, actionForChange);
      }

      /** Tax gst checked */
      if (type === "tax_gst_checked") {
        // TaxGstChecked(value, data, updateGstTaxChecked);
        TaxGstChecked(value, data, actionForChange);
      }

      /** Tax gst checked */
      if (type === "tax_pst_checked") {
        // TaxPstChecked(value, data, updatePstTaxChecked);
        TaxPstChecked(value, data, actionForChange);
      }

      if (type === "stair_charge_amount") {
        StairChargeAmount(value, data, actionForChange);
      }

      if (type === "stair_charge_stairs") {
        StairChargeStairs(value, data, actionForChange);
      }

      if (type === "stair_charge_type") {
        StairChargeType(value, data, actionForChange);
      }
    }, 1500)
  );
}

export default onChangeTextHandler;
