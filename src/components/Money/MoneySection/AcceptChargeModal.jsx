import { getTimeDiff } from "../../../utils/helperFunction";
import { recalculateAllCosts } from "../../../utils/screens/Moves/MoveDetailHelper";

export default function AcceptChargeModal(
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
  settlementSelected,
  stairChargeSelected,
  closeAddChargeModal,
  updateCostsSelected,
  //
  money,
  move,
  where,
  when,
  provinceTaxes
) {
  const timeStart = money.start_time || 0;
  const timeBreak = money.move_cost.breaks;
  const timeStop = money.stop_time;
  const timeDiff = timeStop ? getTimeDiff(timeStart, timeStop) : 0;
  const timeDiffDecimal = timeDiff.diffInDecimal || 0;

  // console.log(stairChargeSelected);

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
    move.fuel_cost_selected !== fuelSelected ? 0 : money.fuel.fuel_cost || 0;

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

  console.log("===");
  console.log(stairChargeType);
  console.log("===");

  console.log(move.stair_charge_selected);
  console.log("selected");
  console.log(stairChargeSelected);

  const stairChargeStairs =
    move.stair_charge_selected !== stairChargeSelected
      ? 0
      : money.stair_charge.stairs || 0;

  // console.log(money.stair_charge);
  // console.log(money.discount.discount_type3);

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
    where.location_to,

    stairChargeAmount,
    stairChargeType,
    stairChargeStairs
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
      fieldId: "move_record[stair_charge_selected]",
      value: stairChargeSelected || false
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
    allCost.newStairChargeCost
  );
  closeAddChargeModal();
}
