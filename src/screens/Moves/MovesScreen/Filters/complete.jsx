import React from "react";
import { CheckBox, Label } from "native-base";
import { Dropdown } from "react-native-material-dropdown";
import { useDispatch, useSelector } from "react-redux";
import { TouchableOpacity, View } from "react-native";
import { FontAwesome5 } from "@expo/vector-icons";

import {
  filterComplete,
  searchComplete
} from "../../../../actions/Moves/headerAction";

import styles from "./stylesNative";

const CompleteFilter = () => {
  // const [flagValue, changeFlagValue] = useState("");
  // const [reviewValue, changeReviewValue] = useState("");
  // const [unpaid, changeUnpaid] = useState(false);
  // const [accountingFlag, changeAccountingFlag] = useState(false);
  // const [supportFlag, changeSupportFlag] = useState(false);

  const { complete, review, unpaid, accoutingFlag, supportFlag } = useSelector(
    state => state.headerReducer
  );

  const dispatch = useDispatch();

  function onChange(name, value) {
    dispatch(
      searchComplete({
        complete,
        review: name === "review" ? value : review,
        unpaid: name === "unpaid" ? value : unpaid,
        accoutingFlag: name === "accoutingFlag" ? value : accoutingFlag,
        supportFlag: name === "supportFlag" ? value : supportFlag
      })
    );

    dispatch(filterComplete({ name, value }));
  }

  return (
    <View style={styles.containerComplete}>
      <View
        style={{
          flex: 1,
          flexDirection: "row"
        }}
      >
        <View style={{ flex: 1, paddingRight: 5, paddingLeft: 5 }}>
          <Label numberOfLines={1} style={styles.labelDropdown}>
            REVIEW STATUS
          </Label>
          <Dropdown
            value={review}
            fontSize={14}
            activeLineWidth={0}
            lineWidth={0}
            placeholder="Status"
            placeholderStyle={{
              color: "#cccccc",
              fontFamily: "OpenSans-bold",
              fontSize: 14
            }}
            textColor="#444444"
            data={[
              {
                value: "Negative",
                label: "Negative"
              },
              {
                value: "Positive",
                label: "Positive"
              },
              {
                value: "Pending",
                label: "Pending"
              },
              {
                value: "Resolved",
                label: "Resolved"
              },
              {
                value: "Complaint",
                label: "Complaint"
              }
            ]}
            inputContainerStyle={{ paddingLeft: 7 }}
            labelHeight={15}
            pickerStyle={{
              borderBottomColor: "transparent",
              paddingLeft: 8,
              borderWidth: 0
            }}
            dropdownOffset={{ top: 0, left: 20 }}
            containerStyle={styles.containerStyleDropDown}
            onChangeText={text => onChange("review", text)}
          />
        </View>

        <View
          style={{
            flex: 1,
            paddingRight: 5,
            paddingLeft: 5,
            justifyContent: "center"
          }}
        >
          <View
            style={{
              flexDirection: "row"
            }}
          >
            <CheckBox
              checked={unpaid}
              onPress={() => onChange("unpaid", !unpaid)}
              style={{
                borderColor: unpaid ? "#4285f4" : "#888",
                backgroundColor: unpaid ? "#4285f4" : "transparent",
                borderWidth: 2,
                borderRadius: 5
              }}
              color="#4285f4"
            />
            <Label numberOfLines={1} style={styles.labelCheckbox}>
              Unpaid
            </Label>
          </View>
        </View>
      </View>

      <View style={{ flex: 0.5, flexDirection: "row" }}>
        <View style={{ flex: 1 }}>
          <TouchableOpacity
            onPress={() => onChange("accoutingFlag", !accoutingFlag)}
            style={{
              justifyContent: "center",
              paddingLeft: 15
            }}
          >
            <View
              style={{
                flexDirection: "row"
              }}
            >
              <FontAwesome5
                name="flag"
                size={20}
                color={accoutingFlag ? "#4285f4" : "#888"}
                style={{ paddingTop: 5 }}
              />
              <Label
                numberOfLines={1}
                style={{
                  ...styles.labelCheckbox,
                  paddingLeft: 5
                }}
              >
                Accounting Flag
              </Label>
            </View>
          </TouchableOpacity>
        </View>

        <View style={{ flex: 1 }}>
          <TouchableOpacity
            onPress={() => onChange("supportflag", !supportFlag)}
            style={{
              justifyContent: "center",
              paddingLeft: 15
            }}
          >
            <View
              style={{
                flexDirection: "row"
              }}
            >
              <FontAwesome5
                name="flag"
                size={20}
                color={supportFlag ? "#4285f4" : "#888"}
                style={{ paddingTop: 5 }}
              />

              <Label
                numberOfLines={1}
                style={{
                  ...styles.labelCheckbox,
                  paddingLeft: 5
                }}
              >
                Support Flag
              </Label>
            </View>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default CompleteFilter;
