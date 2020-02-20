import { calculateTaxes } from "../../../../../utils/screens/Moves/MoveDetailHelper";

function SurchargeAmount(data, updateSurchargeCostAmount) {
  value = value.replace("$", "");
  value = value.replace("%", "");
  value = value || 0;

  newTotalCost =
    parseFloat(data.move.total_cost) -
    parseFloat(data.move.gst_hst) -
    parseFloat(data.move.pst);
  newTotalCost =
    parseFloat(newTotalCost) -
    parseFloat(data.money.surcharge.surcharge || 0) +
    parseFloat(value);

  // Calculate total taxes to show on app, provide to the function the total cost - the total tip (not affect on taxes calculation)
  const stopLocationListLength = data.where.location_to.length;
  const lastStopLocationProvince =
    stopLocationListLength > 0
      ? data.where.location_to[stopLocationListLength - 1].province
      : "";
  var { taxCost, pstTax, hstTax } = calculateTaxes(
    data.move.pst_checked,
    data.move.gst_hst_checked,
    data.province_taxes,
    lastStopLocationProvince,
    data.money.packing_supplies.total_packing,
    newTotalCost - totalTip
  );

  totalCostWithTaxes = parseFloat(newTotalCost) + parseFloat(taxCost);
  newBalanceDue =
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
      fieldId: `surcharge[${data.money.move_cost.id}][surcharge]`,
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
    {
      fieldId: `move_record[pst]`,
      value: pstTax
    },
    {
      fieldId: `move_record[gst_hst]`,
      value: hstTax
    }
  ];

  updateSurchargeCostAmount(
    data.move.id,
    fieldsToUpdate,
    value,
    totalCostWithTaxes,
    newBalanceDue,
    pstTax,
    hstTax
  );
}

export default SurchargeAmount;
