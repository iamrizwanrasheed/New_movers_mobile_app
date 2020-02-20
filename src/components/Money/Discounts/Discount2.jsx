import React from "react";
import { Discount } from "./Discount";

export default function Discount2({
  amount,
  notes,
  discountType,
  discount,
  permissions,
  isComplete,
  onChangeTextHandler
}) {
  function handleOnChangeTextHandler(value, type) {
    if (type === "type") {
      onChangeTextHandler(value, "discount_type2");
    }
    if (type === "amount") {
      onChangeTextHandler(value, "discount_amount2");
    }
    if (type === "notes") {
      onChangeTextHandler(value, "discount_notes2");
    }
  }

  return (
    <Discount
      amount={amount}
      notes={notes}
      discountType={discountType}
      discount={discount}
      permissions={permissions}
      isComplete={isComplete}
      onChangeTextHandler={handleOnChangeTextHandler}
    />
  );
}
