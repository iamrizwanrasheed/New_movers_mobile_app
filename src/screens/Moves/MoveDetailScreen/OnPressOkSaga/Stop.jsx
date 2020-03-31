import { getTimeDiff, tConv24 } from "../../../../utils/helperFunction";
import { recalculateAllCosts } from "../../../../utils/screens/Moves/MoveDetailHelper";

function Stop(data, date, setCostHourlyStopAction, dispatch) {
  const time = `${(date.getHours() < 10 ? "0" : "") +
    date.getHours()}:${(date.getMinutes() < 10 ? "0" : "") +
    date.getMinutes()} hs`;
  const timeConverted = tConv24(time);
  const timeStart = data.money.start_time;
  const timeStop = timeConverted;

  const timeDiff = timeStop ? getTimeDiff(timeStart, timeStop) : 0;
  const timeDiffDecimal = timeDiff.diffInDecimal || 0;
  const timeDiffFormatted = timeDiff.diffFormatted || "00:00";

  const allCost = recalculateAllCosts(
    data.money.move_cost.cost_type,
    timeStop,
    data.money.move_cost.breaks,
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
    data.move.ten_p_mid_month_discount_selected,

    data.money.stair_charge.amount,
    data.money.stair_charge.type_stair,
    data.money.stair_charge.stairs,

    data.move.three_p_cash_discount_selected,
    data.move.five_p_seniors_discount_selected,
    data.move.ten_p_mid_month_discount_selected
  );

  dispatch(
    setCostHourlyStopAction({
      moveId: data.move.id,
      moveCostId: data.money.move_cost.id,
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
      totalCost: allCost.newTotalCost,
      hstTax: allCost.hstTax,
      pstTax: allCost.pstTax,
      balanceDue: allCost.newBalanceDue,
      timeStop,
      timeDiff: timeDiffFormatted
    })
  );
}

export default Stop;
