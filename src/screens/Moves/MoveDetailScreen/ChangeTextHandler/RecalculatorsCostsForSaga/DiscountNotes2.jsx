function DiscountNotes2(value, data, updateDiscount2Notes, dispatch) {
  const fieldsToUpdate = [
    {
      fieldId: `discount[${data.money.move_cost.id}][notes2]`,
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

  dispatch(
    updateDiscount2Notes({
      moveId: data.move.id,
      fieldsToUpdate,
      discountNote: value
    })
  );
}

export default DiscountNotes2;
