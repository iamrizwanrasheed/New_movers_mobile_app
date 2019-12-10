/**
 * This config is needed, otherwise throws error
 * @jest-environment jsdom
 */
import React from "react";
import toJson from "enzyme-to-json";
import { shallow } from "enzyme";
import Taxes from "../../../src/components/Money/Taxes";

describe("<Taxes />", () => {
  let data;
  beforeAll(() => {
    data = {
      onChangeTextHandler: jest.fn(),
      isComplete: true,
      permissions: ["can_edit_my_moves"],
      move: {
        taxes: {
          gst_hst: "10",
          pst: "10"
        }
      }
    };
  });
  describe("Snapshot", () => {
    test("render the component", () => {
      const wrapper = shallow(
        <Taxes
          isComplete={data.isComplete}
          permissions={data.permissions}
          move={data.move}
          onChangeTextHandler={data.onChangeTextHandler}
        />
      );
      expect(toJson(wrapper)).toMatchSnapshot();
    });
  });
});
