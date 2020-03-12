import { recalculateAllCosts } from "../../../../../utils/screens/Moves/MoveDetailHelper";
import { getTimeDiff } from "../../../../../utils/helperFunction";

function MoveCostType(value, data, updateMoveCostType, dispatch) {
  /** Move Cost */

  const timeStart = data.money.start_time;
  const timeBreak = data.money.move_cost.breaks;
  const timeStop = data.money.stop_time;
  const timeDiff = timeStop ? getTimeDiff(timeStart, timeStop) : 0;
  const timeDiffDecimal = timeDiff.diffInDecimal || 0;
  const timeDiffFormatted = timeDiff.diffFormatted || "00:00";

  const allCost = recalculateAllCosts(
    value,
    timeStop,
    timeBreak,
    data.money.move_cost.travel,
    timeDiffDecimal,
    data.when.details.estimation_time,
    data.money.move_cost.minimum_time,
    data.money.move_cost.hourly_rate,

    data.move.discount_selected,
    data.money.discount.amount,
    data.money.discount.discount_type,

    data.move.discount2_selected,
    data.money.discount.amount2,
    data.money.discount.discount_type2,

    data.move.discount3_selected,
    data.money.discount.amount3,
    data.money.discount.discount_type3,

    data.move.fuel_cost_selected,
    data.money.fuel.amount,
    data.money.fuel.fuel_type,
    data.money.fuel.kilometers,

    data.move.insurance_selected,
    data.money.insurance.insurance_type,
    data.money.insurance.amount,
    data.money.insurance.valuation,

    data.move.packing_selected,
    data.money.packing_supplies.total_packing,

    data.move.other_cost_selected,
    data.money.other_cost.other_cost,

    data.move.surchage_selected,
    data.money.surcharge.surcharge,

    data.move.ferries_selected,
    data.money.ferries.amount,

    data.move.settlement_selected,
    data.money.settlement.amount,

    data.move.tip_selected,
    data.money.tip.tip_cost,

    data.money.desposit,
    data.money.payment,

    data.province_taxes,
    data.move.pst_checked,
    data.move.gst_hst_checked,
    data.where.location_to,

    data.money.stair_charge.amount,
    data.money.stair_charge.type_stair,
    data.money.stair_charge.stairs,

    data.move.three_p_cash_discount_selected,
    data.move.five_p_seniors_discount_selected,
    data.move.ten_p_mid_month_discount_selected
  );

  const fieldsToUpdate = [
    {
      fieldId: `cost_hourly[${data.money.move_cost.id}][cost_type]`,
      value
    },
    {
      fieldId: `cost_hourly[${data.money.move_cost.id}][move_cost]`,
      value: allCost.newMoveCost
    },
    {
      fieldId: `discount[${data.money.move_cost.id}][discount]`,
      value: allCost.newDiscount1Cost
    },
    {
      fieldId: `discount[${data.money.move_cost.id}][discount2]`,
      value: allCost.newDiscount2Cost
    },
    {
      fieldId: `discount[${data.money.move_cost.id}][discount3]`,
      value: allCost.newDiscount3Cost
    },
    {
      fieldId: `fuel_cost[${data.money.move_cost.id}][fuel_cost]`,
      value: allCost.newFuelCost
    },
    {
      fieldId: `stair_charge[${data.money.stair_charge.id}][stair_charge_cost]`,
      value: allCost.newStairChargeCost
    },
    {
      fieldId: `discount[${data.money.move_cost.id}][discountthree_p_cash_discount]`,
      value: allCost.newTotalCostCalculateThreePercent
    },
    {
      fieldId: `discount[${data.money.move_cost.id}][discountfive_p_seniors_discount]`,
      value: allCost.newTotalCostCalculateFiveSeniorsPercent
    },
    {
      fieldId: `discount[${data.money.move_cost.id}][discountten_p_mid_month_discount]`,
      value: allCost.newTotalCostCalculateTenMidMonthPercent
    },
    {
      fieldId: `insurance[${data.money.move_cost.id}][insurance_cost]`,
      value: allCost.newInsuranceCost
    },
    {
      fieldId: `move_record[balance_due]`,
      value: allCost.newBalanceDue
    },
    {
      fieldId: `move_record[total_cost]`,
      value: allCost.newTotalCost
    },
    {
      fieldId: `move_record[gst_hst]`,
      value: allCost.hstTax
    },
    {
      fieldId: `move_record[pst]`,
      value: allCost.pstTax
    }
  ];

  dispatch(
    updateMoveCostType({
      moveId: data.move.id,
      fieldsToUpdate,
      costType: value,
      moveCost: allCost.newMoveCost,
      discount1Cost: allCost.newDiscount1Cost,
      discount2Cost: allCost.newDiscount2Cost,
      discount3Cost: allCost.newDiscount3Cost,
      fuelCost: allCost.newFuelCost,
      insuranceCost: allCost.newInsuranceCost,
      stairChargeCost: allCost.newStairChargeCost,
      totalCostCalculateThreePercent: allCost.newTotalCostCalculateThreePercent,
      totalCostCalculateFiveSeniorsPercent:
        allCost.newTotalCostCalculateFiveSeniorsPercent,
      totalCostCalculateTenMidMonthPercent:
        allCost.newTotalCostCalculateTenMidMonthPercent,
      totalCostWithTaxes: allCost.newTotalCost,
      hstTax: allCost.hstTax,
      pstTax: allCost.pstTax,
      balanceDue: allCost.newBalanceDue,
      timeBreak,
      timeDiffFormatted
    })
  );
}

export default MoveCostType;
