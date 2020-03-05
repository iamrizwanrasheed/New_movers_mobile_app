/* eslint-disable camelcase */
import React from "react";
import { Discount } from "./Discount";

export default function Discount2({
  amount,
  notes,
  discountType,
  discount,
  permissions,
  isComplete,
  onChangeTextHandler,
  updateDiscount2Type,
  updateDiscount2Amount,
  updateDiscount2Notes,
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
        "discount_type2",
        stateData,
        updateDiscount2Type
      );
    }
    if (type === "amount") {
      onChangeTextHandler(
        timeout,
        set_timeout,
        value,
        "discount_amount2",
        stateData,
        updateDiscount2Amount
      );
    }
    if (type === "notes") {
      onChangeTextHandler(
        timeout,
        set_timeout,
        value,
        "discount_notes2",
        stateData,
        updateDiscount2Notes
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
