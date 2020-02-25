/* eslint-disable camelcase */
import React from "react";
import { Discount } from "./Discount";

export default function Discount3({
  amount,
  notes,
  discountType,
  discount,
  permissions,
  isComplete,
  onChangeTextHandler,
  updateDiscount3Type,
  stateData,
  timeout,
  set_timeout
}) {
  function handleOnChangeTextHandler(value, type) {
    if (type === "type") {
      onChangeTextHandler(
        timeout,
        set_timeout,
        value,
        "discount_type3",
        stateData,
        updateDiscount3Type
      );
    }
    if (type === "amount") {
      onChangeTextHandler(
        timeout,
        set_timeout,
        value,
        "discount_amount3",
        stateData,
        updateDiscount3Type
      );
    }
    if (type === "notes") {
      onChangeTextHandler(
        timeout,
        set_timeout,
        value,
        "discount_notes3",
        stateData,
        updateDiscount3Type
      );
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
      handleOnChangeTextHandler={handleOnChangeTextHandler}
    />
  );
}
