import { calculateTaxes } from "../../../../../utils/screens/Moves/MoveDetailHelper";

function SettlementAmount(value, data, updateSettlementCostAmount, dispatch) {
  // Split value to get confirmation (eg. true_$12345, false_12345)
  const splittedSettlement = value && value.split("_");
  const sendConfirm =
    splittedSettlement.length > 0 ? splittedSettlement[0] : "";
  let valueIn = splittedSettlement.length > 0 ? splittedSettlement[1] : 0;
  valueIn = valueIn.replace("$", "");
  valueIn = valueIn || 0;

  let newTotalCost =
    parseFloat(data.move.total_cost) -
    parseFloat(data.move.gst_hst) -
    parseFloat(data.move.pst);
  newTotalCost =
    parseFloat(newTotalCost) +
    parseFloat(data.money.settlement.amount || 0) -
    parseFloat(valueIn);
  // Calculate total taxes to show on app, provide to the function the total cost - the total tip (not affect on taxes calculation)
  const stopLocationListLength = data.where.location_to.length;
  const lastStopLocationProvince =
    stopLocationListLength > 0
      ? data.where.location_to[stopLocationListLength - 1].province
      : "";

  const { taxCost, pstTax, hstTax } = calculateTaxes(
    data.move.pst_checked,
    data.move.gst_hst_checked,
    data.province_taxes,
    lastStopLocationProvince,
    data.money.packing_supplies.total_packing || 0,
    newTotalCost - data.money.tip.tip_cost
  );

  const totalCostWithTaxes = parseFloat(newTotalCost) + parseFloat(taxCost);
  const newBalanceDue =
    parseFloat(data.move.balance_due) -
    parseFloat(data.move.total_cost) +
    parseFloat(totalCostWithTaxes);

  const fieldsToUpdate = [
    {
      fieldId: `cost_hourly[${data.money.move_cost.id}][start]`,
      value: data.money.start_time
    },
    {
      fieldId: `cost_hourly[${data.money.move_cost.id}][stop]`,
      value: data.money.stop_time
    },
    {
      fieldId: `cost_hourly[${data.money.move_cost.id}][breaks]`,
      value: data.money.move_cost.breaks
    },
    {
      fieldId: `settlement[${data.money.settlement.id}][amount]`,
      value: valueIn
    },
    {
      fieldId: `move_record[total_cost]`,
      value: totalCostWithTaxes
    },
    {
      fieldId: `move_record[balance_due]`,
      value: newBalanceDue
    },
    {
      fieldId: `move_record[pst]`,
      value: pstTax
    },
    {
      fieldId: `move_record[gst_hst]`,
      value: hstTax
    }
  ];

  dispatch(
    updateSettlementCostAmount({
      moveId: data.move.id,
      settlementId: data.money.settlement.id,
      fieldsToUpdate,
      settlementAmount: valueIn,
      totalCostWithTaxes,
      balanceDue: newBalanceDue,
      pstTax,
      hstTax,
      sendConfirm
    })
  );
}

export default SettlementAmount;
