import React from "react";
import { Discount } from "./Discount";

export default function Discount1({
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
      onChangeTextHandler(value, "discount_type");
    }
    if (type === "amount") {
      onChangeTextHandler(value, "discount_amount");
    }
    if (type === "notes") {
      onChangeTextHandler(value, "discount_notes");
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
