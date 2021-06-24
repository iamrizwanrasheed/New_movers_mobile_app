import React from "react";
import { ScrollView } from "react-native";
import { View, Button, Text, ListItem, CheckBox, Body } from "native-base";

import AcceptChargeModal from "./AcceptChargeModal";
import styles from "./stylesNative";

function AddChargeModal({
  threePCashDiscountSelected,
  fivePSeniorsDiscountSelected,
  tenPMidMonthDiscountSelected,
  discount1Selected,
  discount2Selected,
  discount3Selected,
  packingSelected,
  otherCostSelected,
  surchargeSelected,
  pianoSurchargeSelected,
  tipSelected,
  ferriesSelected,
  fuelSelected,
  insuranceSelected,
  settlementSelected,
  stairChargeSelected,
  cancelChargeModal,
  onChargeCheck,
  //
  // acceptChargeModal,
  closeAddChargeModal,
  updateCostsSelected,
  money,
  move,
  what,
  where,
  when,
  provinceTaxes
}) {
  function handleAcceptChargeModal() {
    AcceptChargeModal(
      packingSelected,
      otherCostSelected,
      surchargeSelected,
      pianoSurchargeSelected,
      tipSelected,
      fuelSelected,
      ferriesSelected,
      insuranceSelected,
      threePCashDiscountSelected,
      fivePSeniorsDiscountSelected,
      tenPMidMonthDiscountSelected,
      discount1Selected,
      discount2Selected,
      discount3Selected,
      settlementSelected,
      stairChargeSelected,
      closeAddChargeModal,
      updateCostsSelected,
      //
      money,
      move,
      what,
      where,
      when,
      provinceTaxes
    );
  }

  return (
    <View style={{ flex: 1, padding: 24, borderRadius: 8 }}>
      <Text style={styles.modalTitle}>Add Charges</Text>
      <ScrollView style={{ maxHeight: "85%" }}>
        <ListItem onPress={() => onChargeCheck("threePCashDiscountSelected")}>
          <CheckBox checked={threePCashDiscountSelected} />
          <Body>
            <Text>3% Cash Discount</Text>
          </Body>
        </ListItem>

        <ListItem onPress={() => onChargeCheck("fivePSeniorsDiscountSelected")}>
          <CheckBox checked={fivePSeniorsDiscountSelected} />
          <Body>
            <Text>5% Seniors Discount</Text>
          </Body>
        </ListItem>

        <ListItem onPress={() => onChargeCheck("tenPMidMonthDiscountSelected")}>
          <CheckBox checked={tenPMidMonthDiscountSelected} />
          <Body>
            <Text>$10 Mid Month 3-25 Discount</Text>
          </Body>
        </ListItem>

        <ListItem onPress={() => onChargeCheck("discount1Selected")}>
          <CheckBox checked={discount1Selected} />
          <Body>
            <Text>Discount</Text>
          </Body>
        </ListItem>
        <ListItem onPress={() => onChargeCheck("discount2Selected")}>
          <CheckBox checked={discount2Selected} />
          <Body>
            <Text>Discount</Text>
          </Body>
        </ListItem>
        <ListItem onPress={() => onChargeCheck("discount3Selected")}>
          <CheckBox checked={discount3Selected} />
          <Body>
            <Text>Discount</Text>
          </Body>
        </ListItem>
        <ListItem onPress={() => onChargeCheck("packingSelected")}>
          <CheckBox checked={packingSelected} />
          <Body>
            <Text>Packing Supplies</Text>
          </Body>
        </ListItem>
        <ListItem onPress={() => onChargeCheck("otherCostSelected")}>
          <CheckBox checked={otherCostSelected} />
          <Body>
            <Text>Other Cost</Text>
          </Body>
        </ListItem>
        <ListItem onPress={() => onChargeCheck("surchargeSelected")}>
          <CheckBox checked={surchargeSelected} />
          <Body>
            <Text>Surchage</Text>
          </Body>
        </ListItem>
        <ListItem onPress={() => onChargeCheck("pianoSurchargeSelected")}>
          <CheckBox checked={pianoSurchargeSelected} />
          <Body>
            <Text>Piano Surchage</Text>
          </Body>
        </ListItem>
        <ListItem onPress={() => onChargeCheck("tipSelected")}>
          <CheckBox checked={tipSelected} />
          <Body>
            <Text>Tip</Text>
          </Body>
        </ListItem>
        <ListItem onPress={() => onChargeCheck("ferriesSelected")}>
          <CheckBox checked={ferriesSelected} />
          <Body>
            <Text>Ferries & Tolls</Text>
          </Body>
        </ListItem>
        <ListItem onPress={() => onChargeCheck("fuelSelected")}>
          <CheckBox checked={fuelSelected} />
          <Body>
            <Text>Fuel</Text>
          </Body>
        </ListItem>
        <ListItem onPress={() => onChargeCheck("insuranceSelected")}>
          <CheckBox checked={insuranceSelected} />
          <Body>
            <Text>Insurance</Text>
          </Body>
        </ListItem>

        <ListItem onPress={() => onChargeCheck("settlementSelected")}>
          <CheckBox checked={settlementSelected} />
          <Body>
            <Text>Settlement</Text>
          </Body>
        </ListItem>

        <ListItem onPress={() => onChargeCheck("stairChargeSelected")}>
          <CheckBox checked={stairChargeSelected} />
          <Body>
            <Text>Stair Charge</Text>
          </Body>
        </ListItem>
      </ScrollView>

      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-around",
          position: "absolute",
          padding: 10,
          left: 0,
          right: 0,
          bottom: 0
        }}
      >
        <Button
          style={[styles.modalBtn, styles.modalBtnSecondary]}
          onPress={cancelChargeModal}
        >
          <Text
            style={{
              fontSize: 14,
              color: "#444"
            }}
          >
            Cancel
          </Text>
        </Button>
        <Button style={[styles.modalBtn]} onPress={handleAcceptChargeModal}>
          <Text style={{ fontSize: 14 }}>Accept</Text>
        </Button>
      </View>
    </View>
  );
}

export default AddChargeModal;
