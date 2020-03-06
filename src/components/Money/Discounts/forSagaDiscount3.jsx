/* eslint-disable camelcase */
import React from "react";
import { Discount } from "./forSagaDiscount";

export default function Discount3({
  amount,
  notes,
  discountType,
  discount,
  permissions,
  isComplete,
  onChangeTextHandler,
  dispatch,
  updateDiscount3Type,
  updateDiscount3Amount,
  updateDiscount3Notes,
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
        updateDiscount3Type,
        dispatch
      );
    }
    if (type === "amount") {
      onChangeTextHandler(
        timeout,
        set_timeout,
        value,
        "discount_amount3",
        stateData,
        updateDiscount3Amount,
        dispatch
      );
    }
    if (type === "notes") {
      onChangeTextHandler(
        timeout,
        set_timeout,
        value,
        "discount_notes3",
        stateData,
        updateDiscount3Notes,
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
