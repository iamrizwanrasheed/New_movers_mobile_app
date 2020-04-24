/**
 * This config is needed, otherwise throws error
 * @jest-environment jsdom
 */
import React from "react";
import toJson from "enzyme-to-json";
import { shallow } from "enzyme";
import Insurance from "../../../src/components/Money/Insurance";

describe("<Insurance />", () => {
  let data;
  beforeAll(() => {
    data = {
      isComplete: true,
      permissions: ["can_edit_my_moves"],
      money: {
        insurance: {
          notes: "test",
          discount: "0"
        }
      }
    };
  });
  describe("Snapshot", () => {
    test("render the component", () => {
      const wrapper = shallow(
        <Insurance
          isComplete={data.isComplete}
          permissions={data.permissions}
          money={data.money}
        />
      );
      expect(toJson(wrapper)).toMatchSnapshot();
    });
  });
});
