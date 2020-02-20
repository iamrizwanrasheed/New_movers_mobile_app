import React from "react";
import { Discount } from "./Discount";

export default function Discount3({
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
      onChangeTextHandler(value, "discount_type3");
    }
    if (type === "amount") {
      onChangeTextHandler(value, "discount_amount3");
    }
    if (type === "notes") {
      onChangeTextHandler(value, "discount_notes3");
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
