function OtherCostDescription(value, data, updateCharges, dispatch) {
  const fieldsToUpdate = [
    {
      fieldId: `other_cost[${data.money.move_cost.id}][description]`,
      value
    },
    {
      fieldId: `cost_hourly[${data.money.move_cost.id}][move_cost]`,
      value: data.money.move_cost.move_cost
    },
    {
      fieldId: `discount[${data.money.move_cost.id}][discount]`,
      value: data.money.discount.discount
    },
    {
      fieldId: `discount[${data.money.move_cost.id}][discount2]`,
      value: data.money.discount.discount2
    },
    {
      fieldId: `discount[${data.money.move_cost.id}][discount3]`,
      value: data.money.discount.discount3
    },
    {
      fieldId: `fuel_cost[${data.money.move_cost.id}][fuel_cost]`,
      value: data.money.fuel.fuel_cost
    },
    {
      fieldId: `insurance[${data.money.move_cost.id}][insurance_cost]`,
      value: data.money.insurance.insurance_cost
    },
    {
      fieldId: `move_record[balance_due]`,
      value: data.move.balance_due
    },
    {
      fieldId: `move_record[total_cost]`,
      value: data.move.total_cost
    },
    {
      fieldId: `move_record[gst_hst]`,
      value: data.move.gst_hst
    },
    {
      fieldId: `move_record[pst]`,
      value: data.move.pst
    }
  ];

  // Update charges with mounted fieldsToUpdate Form
  // setTimeout required to fix iOS issue
  dispatch(updateCharges({ moveId: data.move.id, fieldsToUpdate }));
}

export default OtherCostDescription;
