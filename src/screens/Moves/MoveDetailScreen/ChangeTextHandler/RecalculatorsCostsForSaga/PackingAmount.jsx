import { calculateTaxes } from "../../../../../utils/screens/Moves/MoveDetailHelper";

function PackingAmount(value, data, updatePackingAmount, dispatch) {
  const totalTip =
    (data && data.money && data.money.tip && data.money.tip.amount) || 0;

  let newTotalCost;
  // let totalCostWithTaxes;
  // let newBalanceDue;

  let valueIn = value.replace("$", "");
  valueIn = valueIn.replace("%", "");
  valueIn = valueIn || 0;

  newTotalCost =
    parseFloat(data.move.total_cost || 0) -
    parseFloat(data.move.gst_hst || 0) -
    parseFloat(data.move.pst || 0);

  newTotalCost =
    parseFloat(newTotalCost || 0) -
    parseFloat(data.money.packing_supplies.total_packing || 0) +
    parseFloat(valueIn || 0);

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
    parseFloat(valueIn || 0),
    newTotalCost - totalTip
  );

  const totalCostWithTaxes =
    parseFloat(newTotalCost || 0) + parseFloat(taxCost || 0);

  const newBalanceDue =
    parseFloat(data.move.balance_due || 0) -
    parseFloat(data.move.total_cost || 0) +
    parseFloat(totalCostWithTaxes || 0);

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
      fieldId: `packing[${data.money.move_cost.id}][other]`,
      value: valueIn
    },
    {
      fieldId: `packing[${data.money.move_cost.id}][total_packing]`,
      value: valueIn
    },
    {
      fieldId: `move_record[total_cost]`,
      value: parseFloat(totalCostWithTaxes || 0)
    },
    {
      fieldId: `move_record[balance_due]`,
      value: parseFloat(newBalanceDue || 0)
    },
    {
      fieldId: `move_record[pst]`,
      value: parseFloat(pstTax || 0)
    },
    {
      fieldId: `move_record[gst_hst]`,
      value: parseFloat(hstTax || 0)
    }
  ];

  // here packing
  dispatch(
    updatePackingAmount({
      moveId: data.move.id,
      fieldsToUpdate,
      packingCost: parseFloat(valueIn || 0),
      totalCostWithTaxes: parseFloat(totalCostWithTaxes || 0),
      balanceDue: parseFloat(newBalanceDue || 0),
      pstTax: parseFloat(pstTax || 0),
      hstTax: parseFloat(hstTax || 0)
    })
  );
}

export default PackingAmount;
