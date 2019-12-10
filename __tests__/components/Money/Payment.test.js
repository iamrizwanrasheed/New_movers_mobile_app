/**
 * This config is needed, otherwise throws error
 * @jest-environment jsdom
 */
import React from "react";
import toJson from "enzyme-to-json";
import { shallow } from "enzyme";
import Payment from "../../../src/components/Money/Payment";

describe("<Payment />", () => {
  let data;
  beforeAll(() => {
    data = {
      money: {
        payment: 100
      },
      payment: {
        receiver: "company",
        type_payment: "cash"
      }
    };
  });
  describe("Snapshot", () => {
    test("render the component", () => {
      const wrapper = shallow(
        <Payment money={data.money} payment={data.money.payment} />
      );
      expect(toJson(wrapper)).toMatchSnapshot();
    });
  });
});
