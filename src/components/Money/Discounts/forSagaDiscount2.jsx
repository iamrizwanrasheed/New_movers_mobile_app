/* eslint-disable camelcase */
import React from "react";
import { Discount } from "./forSagaDiscount";

export default function Discount2({
  amount,
  notes,
  discountType,
  discount,
  permissions,
  isComplete,
  onChangeTextHandler,
  dispatch,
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
        updateDiscount2Type,
        dispatch
      );
    }
    if (type === "amount") {
      onChangeTextHandler(
        timeout,
        set_timeout,
        value,
        "discount_amount2",
        stateData,
        updateDiscount2Amount,
        dispatch
      );
    }
    if (type === "notes") {
      onChangeTextHandler(
        timeout,
        set_timeout,
        value,
        "discount_notes2",
        stateData,
        updateDiscount2Notes,
        dispatch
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
