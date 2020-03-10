/* eslint-disable camelcase */
import React from "react";
import Discount from "./forSagaDiscount";

export default function Discount1({
  amount,
  notes,
  discountType,
  discount,
  permissions,
  isComplete,
  onChangeTextHandler,
  dispatch,
  updateDiscount1Type,
  updateDiscount1Amount,
  updateDiscount1Notes,
  stateData,
  timeout,
  set_timeout
}) {
  function handleOnChangeTextHandler(value, type) {
    console.log(value, type);
    if (type === "type") {
      onChangeTextHandler(
        timeout,
        set_timeout,
        value,
        "discount_type",
        stateData,
        updateDiscount1Type,
        dispatch
      );
    }
    if (type === "amount") {
      console.log("hello");
      onChangeTextHandler(
        timeout,
        set_timeout,
        value,
        "discount_amount",
        stateData,
        updateDiscount1Amount,
        dispatch
      );
    }
    if (type === "notes") {
      onChangeTextHandler(
        timeout,
        set_timeout,
        value,
        "discount_notes",
        stateData,
        updateDiscount1Notes,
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
