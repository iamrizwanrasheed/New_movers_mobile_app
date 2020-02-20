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
  TaxPstChecked
} from "./RecalculatorsCosts";

function onChangeTextHandler(
  timeout,
  set_timeout,
  value,
  type,
  data,
  updateMoveCostType,
  updateMoveHourlyRate,
  updateDiscount1Type,
  updateDiscount2Type,
  updateDiscount3Type,
  updateDiscount1Amount,
  updateDiscount2Amount,
  updateDiscount3Amount,
  updateDiscount1Notes,
  updateDiscount2Notes,
  updateDiscount3Notes,
  updateCharges,
  updatePackingAmount,
  updateOtherCostAmount,
  updateSurchargeCostAmount,
  updateFuelType,
  updateFuelAmount,
  updateFuelKilometers,
  updateInsuranceType,
  updateInsuranceAmount,
  updateInsuranceValuation,
  updateFerryCostAmount,
  updateTipCostAmount,
  updateSettlementCostAmount,
  updateDeposit,
  updateGstTaxChecked,
  updatePstTaxChecked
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
        MoveCostType(value, data, updateMoveCostType);
      }

      if (type === "move_hourly_rate") {
        MoveHourlyRate(value, data, updateMoveHourlyRate);
      }

      /** Discount */
      if (type === "discount_type") {
        DiscoundType(value, data, updateDiscount1Type);
      }

      if (type === "discount_type2") {
        DiscoundType2(value, data, updateDiscount2Type);
      }

      if (type === "discount_type3") {
        DiscoundType3(value, data, updateDiscount3Type);
      }

      if (type === "discount_amount") {
        DiscountAmount(value, data, updateDiscount1Amount);
      }

      if (type === "discount_amount2") {
        DiscountAmount2(value, data, updateDiscount2Amount);
      }

      if (type === "discount_amount3") {
        DiscountAmount3(value, data, updateDiscount3Amount);
      }

      if (type === "discount_notes") {
        DiscountNotes(value, data, updateDiscount1Notes);
      }

      if (type === "discount_notes2") {
        DiscountNotes2(value, data, updateDiscount2Notes);
      }

      if (type === "discount_notes3") {
        DiscountNotes3(value, data, updateDiscount3Notes);
      }

      /** Packing */
      if (type === "packing_description") {
        PackingDescription(value, data, updateCharges);
      }

      if (type === "packing_amount") {
        PackingAmount(value, data, updatePackingAmount);
      }

      /** Other Cost */
      if (type === "other_cost_description") {
        OtherCostAmount(value, data, updateOtherCostAmount);
      }

      if (type === "other_cost_amount") {
        OtherCostDescription(value, data, updateCharges);
      }

      /** Surcharge */
      if (type === "surcharge_description") {
        SurchargeDescription(value, data, updateCharges);
      }

      if (type === "surcharge_amount") {
        SurchargeAmount(value, data, updateSurchargeCostAmount);
      }

      /** Fuel type */
      if (type === "fuel_type") {
        FuelType(value, data, updateFuelType);
      }

      /** Fuel amount */
      if (type === "fuel_amount") {
        FuelAmount(value, data, updateFuelAmount);
      }

      /** Fuel type */
      if (type === "fuel_kilometers") {
        FuelKilometers(value, data, updateFuelKilometers);
      }

      /** Insurance type */
      if (type === "insurance_type") {
        InsuranceType(value, data, updateInsuranceType);
      }

      /** Insurance amount */
      if (type === "insurance_amount") {
        InsuranceAmount(value, data, updateInsuranceAmount);
      }

      /** Insurance valuation */
      if (type === "insurance_valuation") {
        InsuranceValuation(value, data, updateInsuranceValuation);
      }

      /** Ferry amount */
      if (type === "ferry_amount") {
        FerryAmount(value, data, updateFerryCostAmount);
      }

      /** Tip */
      if (type === "tip_amount") {
        TipAmount(value, data, updateTipCostAmount);
      }

      /** Settlement */
      if (type === "settlement_amount") {
        SettlementAmount(value, data, updateSettlementCostAmount);
      }

      /** Insurance valuation */
      if (type === "deposit") {
        Deposit(value, data, updateDeposit);
      }

      /** Tax gst checked */
      if (type === "tax_gst_checked") {
        TaxGstChecked(value, data, updateGstTaxChecked);
      }

      /** Tax gst checked */
      if (type === "tax_pst_checked") {
        TaxPstChecked(value, data, updatePstTaxChecked);
      }
    }, 1500)
  );
}

export default onChangeTextHandler;
