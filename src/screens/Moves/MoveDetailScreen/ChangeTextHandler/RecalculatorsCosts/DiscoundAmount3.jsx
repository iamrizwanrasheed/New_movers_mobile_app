import { recalculateAllCosts } from "../../../../../utils/screens/Moves/MoveDetailHelper";
import { getTimeDiff } from "../../../../../utils/helperFunction";

function DiscoundAmoun3(data, updateDiscount3Amount){
  // let newTotalCost;
  // let totalCostWithTaxes;
  // let newBalanceDue;
  let timeStart;
  let timeStop;
  let timeBreak;
  let timeDiff;
  let timeDiffDecimal;
  // let timeDiffFormatted;
  let allCost;

  value = value.replace("$", "");
      value = value.replace("%", "");
      value = value || 0;

      timeStart = data.money.start_time;
      timeBreak = data.money.move_cost.breaks;
      timeStop = data.money.stop_time;
      timeDiff = timeStop ? getTimeDiff(timeStart, timeStop) : 0;
      timeDiffDecimal = timeDiff.diffInDecimal || 0;
      timeDiffFormatted = timeDiff.diffFormatted || "00:00";
      allCost = recalculateAllCosts(
        data.money.move_cost.cost_type,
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
        value,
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
        data.where.location_to
      );

      const fieldsToUpdate = [
        {
          fieldId: `discount[${data.money.move_cost.id}][amount3]`,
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

      updateDiscount3Amount(
        data.move.id,
        fieldsToUpdate,
        value,
        allCost.newMoveCost,
        allCost.newDiscount1Cost,
        allCost.newDiscount2Cost,
        allCost.newDiscount3Cost,
        allCost.newFuelCost,
        allCost.newInsuranceCost,
        allCost.newTotalCost,
        allCost.hstTax,
        allCost.pstTax,
        allCost.newBalanceDue
      );

}

export function DiscoundAmoun3;