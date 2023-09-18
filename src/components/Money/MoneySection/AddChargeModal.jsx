import React from "react";
import { ScrollView } from "react-native";
import { View, Button, Text, ListItem, CheckBox, Body } from "native-base";

import AcceptChargeModal from "./AcceptChargeModal";
import styles from "./stylesNative";
import { Colors } from "../../../constants/colors";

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
          <CheckBox
            style={{height: 22, width: 22}}
            color={Colors.blue4} 
            checked={threePCashDiscountSelected} 
            onPress={() => onChargeCheck("threePCashDiscountSelected")} 
          />
          <Body>
            <Text>3% Cash Discount</Text>
          </Body>
        </ListItem>

        <ListItem onPress={() => onChargeCheck("fivePSeniorsDiscountSelected")}>
          <CheckBox
            style={{height: 22, width: 22}}
            color={Colors.blue4} 
            checked={fivePSeniorsDiscountSelected} 
            onPress={() => onChargeCheck("fivePSeniorsDiscountSelected")} 
          />
          <Body>
            <Text>5% Seniors Discount</Text>
          </Body>
        </ListItem>

        <ListItem onPress={() => onChargeCheck("tenPMidMonthDiscountSelected")}>
          <CheckBox
            style={{height: 22, width: 22}}
            color={Colors.blue4} 
            checked={tenPMidMonthDiscountSelected} 
            onPress={() => onChargeCheck("tenPMidMonthDiscountSelected")}
          />
          <Body>
            <Text>$10 Mid Month 3-25 Discount</Text>
          </Body>
        </ListItem>

        <ListItem onPress={() => onChargeCheck("discount1Selected")}>
          <CheckBox
            style={{height: 22, width: 22}}
            color={Colors.blue4} 
            checked={discount1Selected} 
            onPress={() => onChargeCheck("discount1Selected")}
          />
          <Body>
            <Text>Discount</Text>
          </Body>
        </ListItem>
        <ListItem onPress={() => onChargeCheck("discount2Selected")}>
          <CheckBox
            style={{height: 22, width: 22}}
            color={Colors.blue4} 
            checked={discount2Selected} 
            onPress={() => onChargeCheck("discount2Selected")}
          />
          <Body>
            <Text>Discount</Text>
          </Body>
        </ListItem>
        <ListItem onPress={() => onChargeCheck("discount3Selected")}>
          <CheckBox
            style={{height: 22, width: 22}}
            color={Colors.blue4} 
            checked={discount3Selected} 
            onPress={() => onChargeCheck("discount3Selected")}
          />
          <Body>
            <Text>Discount</Text>
          </Body>
        </ListItem>
        <ListItem onPress={() => onChargeCheck("packingSelected")}>
          <CheckBox
            style={{height: 22, width: 22}}
            color={Colors.blue4} 
            checked={packingSelected} 
            onPress={() => onChargeCheck("packingSelected")}
          />
          <Body>
            <Text>Packing Supplies</Text>
          </Body>
        </ListItem>
        <ListItem onPress={() => onChargeCheck("otherCostSelected")}>
          <CheckBox
            style={{height: 22, width: 22}}
            color={Colors.blue4} 
            checked={otherCostSelected} 
            onPress={() => onChargeCheck("otherCostSelected")}
          />
          <Body>
            <Text>Other Cost</Text>
          </Body>
        </ListItem>
        <ListItem onPress={() => onChargeCheck("surchargeSelected")}>
          <CheckBox
            style={{height: 22, width: 22}}
            color={Colors.blue4} 
            checked={surchargeSelected} 
            onPress={() => onChargeCheck("surchargeSelected")}
          />
          <Body>
            <Text>Surchage</Text>
          </Body>
        </ListItem>
        <ListItem onPress={() => onChargeCheck("pianoSurchargeSelected")}>
          <CheckBox
            style={{height: 22, width: 22}}
            color={Colors.blue4} 
            checked={pianoSurchargeSelected} 
            onPress={() => onChargeCheck("pianoSurchargeSelected")}
          />
          <Body>
            <Text>Piano Surchage</Text>
          </Body>
        </ListItem>
        <ListItem onPress={() => onChargeCheck("tipSelected")}>
          <CheckBox
            style={{height: 22, width: 22}}
            color={Colors.blue4} 
            checked={tipSelected} 
            onPress={() => onChargeCheck("tipSelected")}
          />
          <Body>
            <Text>Tip</Text>
          </Body>
        </ListItem>
        <ListItem onPress={() => onChargeCheck("ferriesSelected")}>
          <CheckBox
            style={{height: 22, width: 22}}
            color={Colors.blue4} 
            checked={ferriesSelected}
            onPress={() => onChargeCheck("ferriesSelected")}
          />
          <Body>
            <Text>Ferries & Tolls</Text>
          </Body>
        </ListItem>
        <ListItem onPress={() => onChargeCheck("fuelSelected")}>
          <CheckBox
            style={{height: 22, width: 22}}
            color={Colors.blue4} 
            checked={fuelSelected} 
            onPress={() => onChargeCheck("fuelSelected")}
          />
          <Body>
            <Text>Fuel</Text>
          </Body>
        </ListItem>
        <ListItem onPress={() => onChargeCheck("insuranceSelected")}>
          <CheckBox
            style={{height: 22, width: 22}}
            color={Colors.blue4} 
            checked={insuranceSelected} 
            onPress={() => onChargeCheck("insuranceSelected")}
          />
          <Body>
            <Text>Insurance</Text>
          </Body>
        </ListItem>

        <ListItem onPress={() => onChargeCheck("settlementSelected")}>
          <CheckBox 
            style={{height: 22, width: 22}}
            color={Colors.blue4}
            checked={settlementSelected} 
            onPress={() => onChargeCheck("settlementSelected")}
          />
          <Body>
            <Text>Settlement</Text>
          </Body>
        </ListItem>

        <ListItem onPress={() => onChargeCheck("stairChargeSelected")}>
          <CheckBox
            style={{height: 22, width: 22}}
            color={Colors.blue4} 
            checked={stairChargeSelected} 
            onPress={() => onChargeCheck("stairChargeSelected")}
          />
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
