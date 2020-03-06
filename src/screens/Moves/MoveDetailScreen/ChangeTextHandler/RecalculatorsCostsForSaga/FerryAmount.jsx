import { calculateTaxes } from "../../../../../utils/screens/Moves/MoveDetailHelper";

function FerryAmount(value, data, updateFerryCostAmount, dispatch) {
  const totalTip =
    (data && data.money && data.money.tip && data.money.tip.amount) || 0;

  let valueIn = value.replace("$", "");
  valueIn = valueIn.replace("%", "");
  valueIn = valueIn || 0;

  let newTotalCost =
    parseFloat(data.move.total_cost) -
    parseFloat(data.move.gst_hst) -
    parseFloat(data.move.pst);
  newTotalCost =
    parseFloat(newTotalCost) -
    parseFloat(data.money.ferries.amount || 0) +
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
    newTotalCost - totalTip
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
      fieldId: `ferry[${data.money.ferries.id}][amount]`,
      value: valueIn
    },
    {
      fieldId: `ferry[${data.money.ferries.id}][ferry_cost]`,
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
    updateFerryCostAmount({
      moveId: data.move.id,
      fieldsToUpdate,
      ferryAmount: valueIn,
      totalCostWithTaxes,
      balanceDue: newBalanceDue,
      pstTax,
      hstTax
    })
  );
}

export default FerryAmount;
