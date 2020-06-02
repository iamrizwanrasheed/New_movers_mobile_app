import { calculateTaxes } from "../../../../../utils/screens/Moves/MoveDetailHelper";

function OtherCostAmount(value, data, updateOtherCostAmount) {
  const totalTip =
    (data && data.money && data.money.tip && data.money.tip.amount) || 0;

  let newTotalCost;
  // let totalCostWithTaxes;
  // let newBalanceDue;

  // let valueIn = value.replace("$", "");
  // valueIn = valueIn.replace("%", "");
  // valueIn = valueIn || 0;
  newTotalCost =
    parseFloat(data.move.total_cost) -
    parseFloat(data.move.gst_hst) -
    parseFloat(data.move.pst || 0);

  newTotalCost =
    parseFloat(newTotalCost) -
    parseFloat(data.money.other_cost.other_cost || 0) +
    parseFloat(value);

  // Calculate total taxes to show on app, provide to the function the total cost - the total tip (not affect on taxes calculation)
  const stopLocationListLength = data.where.location_to.length;
  const lastStopLocationProvince =
    stopLocationListLength > 0
      ? data.where.location_to[stopLocationListLength - 1].province
      : "";

  // console.log(value);
  // console.log({
  //   totalTip,
  //   newTotalCost,
  //   other_cost: data.money.other_cost.other_cost || 0,
  //   value
  // });

  // pstTax,
  const { taxCost, hstTax } = calculateTaxes(
    // data.move.pst_checked,
    data.move.gst_hst_checked,
    data.province_taxes,
    lastStopLocationProvince,
    // data.money.packing_supplies.total_packing,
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
      fieldId: `other_cost[${data.money.move_cost.id}][other_cost]`,
      value
    },
    {
      fieldId: `move_record[total_cost]`,
      value: totalCostWithTaxes
    },
    {
      fieldId: `move_record[balance_due]`,
      value: newBalanceDue
    },
    // {
    //   fieldId: `move_record[pst]`,
    //   value: pstTax
    // },
    {
      fieldId: `move_record[gst_hst]`,
      value: hstTax
    }
  ];

  updateOtherCostAmount(
    data.move.id,
    fieldsToUpdate,
    value,
    totalCostWithTaxes,
    newBalanceDue,
    // pstTax,
    hstTax
  );
}

export default OtherCostAmount;
