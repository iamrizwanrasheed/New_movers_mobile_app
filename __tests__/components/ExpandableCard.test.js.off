/**
 * This config is needed, otherwise throws error
 * @jest-environment jsdom
 */
import React from "react";
import toJson from "enzyme-to-json";
import { shallow } from "enzyme";
import ExpandableCard from "../../src/components/ExpandableCard";

describe("<ExpandableCard />", () => {
  describe("Snapshot", () => {
    test("render the component", () => {
      const wrapper = shallow(
        <ExpandableCard title="Customer name" icon="user" />
      );
      expect(toJson(wrapper)).toMatchSnapshot();
    });
  });
});
