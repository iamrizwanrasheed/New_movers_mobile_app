import { getTimeDiff } from "../../../utils/helperFunction";
import { recalculateAllCosts } from "../../../utils/screens/Moves/MoveDetailHelper";

export default function AcceptChargeModal(
  packingSelected,
  otherCostSelected,
  surchargeSelected,
  pianoSurchargeSelected,
  tipSelected,
  fuelSelected,
  ferriesSelected,
  insuranceSelected,
  threePCashDiscountSelected,
  fivePSeniorsDiscountSelected,
  tenPMidMonthDiscountSelected,
  discount1Selected,
  discount2Selected,
  discount3Selected,
  settlementSelected,
  stairChargeSelected,
  closeAddChargeModal,
  updateCostsSelected,
  //
  money,
  move,
  what,
  where,
  when,
  provinceTaxes
) {
  const timeStart = money.start_time || 0;
  const timeBreak = money.move_cost.breaks;
  const timeStop = money.stop_time;
  const timeDiff = timeStop ? getTimeDiff(timeStart, timeStop) : 0;
  const timeDiffDecimal = timeDiff.diffInDecimal || 0;

  const packingAmount =
    move.packing_selected !== packingSelected
      ? 0
      : money.packing_supplies.total_packing || 0;

  const otherCostAmount =
    move.other_cost_selected !== otherCostSelected
      ? 0
      : money.other_cost.other_cost || 0;

  const surchargeAmount =
    move.surchage_selected !== surchargeSelected
      ? 0
      : money.surcharge.surcharge || 0;

  const pianoSurchargeAmount =
    move.piano_surcharge_selected !== pianoSurchargeSelected
      ? 0
      : money.piano_surcharge.amount || 0;

  const tipAmount =
    move.tip_selected !== tipSelected ? 0 : money.tip.tip_cost || 0;

  const ferriesAmount =
    move.ferries_selected !== ferriesSelected
      ? 0
      : money.ferries.ferry_cost || 0;

  const settlementAmount =
    move.settlement_selected !== settlementSelected
      ? 0
      : money.settlement.amount || 0;

  const fuelAmount =
    move.fuel_cost_selected !== fuelSelected ? 0 : money.fuel.amount || 0;

  const fuelKilometers =
    move.fuel_cost_selected !== fuelSelected ? 0 : money.fuel.kilometers || 0;

  const fuelType =
    move.fuel_cost_selected !== fuelSelected ? "Fixed" : money.fuel.fuel_type;

  const insuranceAmount =
    move.insurance_selected !== insuranceSelected
      ? 0
      : money.insurance.amount || 0;

  const insuranceValuation =
    move.insurance_selected !== insuranceSelected
      ? 0
      : money.insurance.valuation || 0;

  const insuranceType =
    move.insurance_selected !== insuranceSelected
      ? "Fixed"
      : money.insurance.insurance_type;

  const discount1Amount =
    move.discount_selected !== discount1Selected
      ? 0
      : money.discount.amount || 0;
  const discount1Type = money.discount.discount_type;

  const discount2Amount =
    move.discount2_selected !== discount2Selected
      ? 0
      : money.discount.amount2 || 0;

  const discount2Type = money.discount.discount_type2;

  const discount3Amount =
    move.discount3_selected !== discount3Selected
      ? 0
      : money.discount.amount3 || 0;

  const discount3Type = money.discount.discount_type3;

  const stairChargeAmount =
    move.stair_charge_selected !== stairChargeSelected
      ? 0
      : money.stair_charge.amount || 0;

  const stairChargeType =
    move.stair_charge_selected !== stairChargeSelected
      ? "Per Stair"
      : money.stair_charge.type_stair;

  const stairChargeStairs =
    move.stair_charge_selected !== stairChargeSelected
      ? 0
      : money.stair_charge.stairs || 0;

  /** init 3% Discount */

  const amountThreePCashDiscount =
    move.three_p_cash_discount_selected !== threePCashDiscountSelected
      ? "3%"
      : money.discount.amountthree_p_cash_discount || "3%";

  const notesthreePCashDiscount =
    move.three_p_cash_discount_selected !== threePCashDiscountSelected
      ? "3% Cash Discount"
      : money.discount.notesthree_p_cash_discount || "3% Cash Discount";

  const discountTypethreePCashDiscount =
    move.three_p_cash_discount_selected !== threePCashDiscountSelected
      ? "Percent"
      : money.discount.discount_typethree_p_cash_discount || "Percent";

  /** end 3% Discount */

  /** init 5% Discount */

  const amountFivePSeniorsDiscount =
    move.five_p_seniors_discount_selected !== fivePSeniorsDiscountSelected
      ? "10%"
      : money.discount.amountten_p_mid_month_discount || "10%";

  const notesFivePSeniorsDiscount =
    move.five_p_seniors_discount_selected !== fivePSeniorsDiscountSelected
      ? "5% Seniors 55+ Discount"
      : money.discount.notesfive_p_seniors_discount ||
        "5% Seniors 55+ Discount";

  const discountTypeFivePSeniorsDiscount =
    move.five_p_seniors_discount_selected !== fivePSeniorsDiscountSelected
      ? "Percent"
      : money.discount.discount_typeten_p_mid_month_discount || "Percent";

  /** end 5% Discount */

  /** init 10 per hour Discount */

  const amountPMidMonthDiscount =
    move.ten_p_mid_month_discount_selected !== tenPMidMonthDiscountSelected
      ? "$10 Per Hour"
      : money.discount.amountten_p_mid_month_discount || "$10 Per Hour";

  const notesPMidMonthDiscount =
    move.ten_p_mid_month_discount_selected !== tenPMidMonthDiscountSelected
      ? "$10 Mid Month 3-25 Discount"
      : money.discount.notesten_p_mid_month_discount ||
        "$10 Mid Month 3-25 Discount";

  const discountTypeTenPMidMonthDiscount =
    move.ten_p_mid_month_discount_selected !== tenPMidMonthDiscountSelected
      ? "Hourly"
      : money.discount.discount_typeten_p_mid_month_discount || "Hourly";

  /** end 10% Discount */

  const allCost = recalculateAllCosts(
    money.move_cost.cost_type,
    timeStop,
    timeBreak,
    money.move_cost.travel,
    timeDiffDecimal,
    when.details.estimation_time,
    money.move_cost.minimum_time,
    money.move_cost.hourly_rate,
    what.cargo_weight,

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

    pianoSurchargeSelected,
    pianoSurchargeAmount,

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
    where.location_to,

    stairChargeAmount,
    stairChargeType,
    stairChargeStairs,

    threePCashDiscountSelected,
    fivePSeniorsDiscountSelected,
    tenPMidMonthDiscountSelected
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
    ,
    {
      fieldId: "move_record[piano_surcharge_selected]",
      value: pianoSurchargeSelected || false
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
      fieldId: "move_record[stair_charge_selected]",
      value: stairChargeSelected || false
    },
    // init 3% discount
    {
      fieldId: "move_record[three_p_cash_discount_selected]",
      value: threePCashDiscountSelected || false
    },
    {
      fieldId: `discount[${money.move_cost.id}][discountthree_p_cash_discount]`,
      value: allCost.newTotalCostCalculateThreePercent
    },
    {
      fieldId: `discount[${money.move_cost.id}][discount_typethree_p_cash_discount]`,
      value: discountTypethreePCashDiscount
    },
    {
      fieldId: `discount[${money.move_cost.id}][amountthree_p_cash_discount]`,
      value: amountThreePCashDiscount
    },
    {
      fieldId: `discount[${money.move_cost.id}][notesthree_p_cash_discount]`,
      value: notesthreePCashDiscount
    },
    // end 3% discount

    // init 5% discount
    {
      fieldId: "move_record[five_p_seniors_discount_selected]",
      value: fivePSeniorsDiscountSelected || false
    },
    {
      fieldId: `discount[${money.move_cost.id}][discountfive_p_seniors_discount]`,
      value: allCost.newTotalCostCalculateFiveSeniorsPercent
    },
    {
      fieldId: `discount[${money.move_cost.id}][discount_typefive_p_seniors_discount]`,
      value: discountTypeFivePSeniorsDiscount
    },
    {
      fieldId: `discount[${money.move_cost.id}][amountfive_p_seniors_discount]`,
      value: amountFivePSeniorsDiscount
    },
    {
      fieldId: `discount[${money.move_cost.id}][notesfive_p_seniors_discount]`,
      value: notesFivePSeniorsDiscount
    },
    // end 5% discount

    // init 10% discount
    {
      fieldId: "move_record[ten_p_mid_month_discount_selected]",
      value: tenPMidMonthDiscountSelected || false
    },
    {
      fieldId: `discount[${money.move_cost.id}][discountten_p_mid_month_discount]`,
      value: allCost.newTotalCostCalculateTenMidMonthPercent
    },
    {
      fieldId: `discount[${money.move_cost.id}][discount_typeten_p_mid_month_discount]`,
      value: discountTypeTenPMidMonthDiscount
    },
    {
      fieldId: `discount[${money.move_cost.id}][amountten_p_mid_month_discount]`,
      value: amountPMidMonthDiscount
    },
    {
      fieldId: `discount[${money.move_cost.id}][notesten_p_mid_month_discount]`,
      value: notesPMidMonthDiscount
    },
    // end 10% discount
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
      fieldId: `piano_surcharge[${money.piano_surcharge.id}][amount]`,
      value: pianoSurchargeAmount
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
      fieldId: `stair_charge[${money.stair_charge.id}][amount]`,
      value: stairChargeAmount
    },
    {
      fieldId: `stair_charge[${money.stair_charge.id}][stairs]`,
      value: stairChargeStairs
    },
    {
      fieldId: `stair_charge[${money.stair_charge.id}][type_stair]`,
      value: stairChargeType
    },
    {
      fieldId: `stair_charge[${money.stair_charge.id}][stair_charge_cost]`,
      value: allCost.newStairChargeCost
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

  updateCostsSelected(
    move.id,
    fieldsToUpdate,
    allCost.hstTax,
    allCost.pstTax,
    packingSelected,
    packingAmount,
    otherCostSelected,
    otherCostAmount,
    surchargeSelected,
    surchargeAmount,
    pianoSurchargeSelected,
    pianoSurchargeAmount,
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
    allCost.newBalanceDue,
    stairChargeAmount,
    stairChargeType,
    stairChargeStairs,
    stairChargeSelected,
    allCost.newStairChargeCost,
    // init 3% discount
    threePCashDiscountSelected,
    allCost.newTotalCostCalculateThreePercent,
    discountTypethreePCashDiscount,
    amountThreePCashDiscount,
    notesthreePCashDiscount,
    // end 3% discount

    // init 5% discount
    fivePSeniorsDiscountSelected,
    allCost.newTotalCostCalculateFiveSeniorsPercent,
    discountTypeFivePSeniorsDiscount,
    amountFivePSeniorsDiscount,
    notesFivePSeniorsDiscount,
    // end 5% discount

    // init 10% discount
    tenPMidMonthDiscountSelected,
    allCost.newTotalCostCalculateTenMidMonthPercent,
    discountTypeTenPMidMonthDiscount,
    amountPMidMonthDiscount,
    notesPMidMonthDiscount
    // end 10% discount
  );

  closeAddChargeModal();
}
