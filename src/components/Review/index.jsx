import React, { useState } from "react";
import { Dropdown } from "react-native-material-dropdown";
import { KeyboardAvoidingView, Text, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { OutlinedTextField } from "react-native-material-textfield";
import { Form, Label } from "native-base";
import ContainerReviewSection from "./styles";

export default function ReviewComponent({ Review, editShowSave }) {
  const [moveTypeAlertImportance] = useState("");
  const [rating, setRating] = useState(Review.review_rating);
  const [status, setStatus] = useState(Review.review_status);
  // const [type, setType] = useState("");
  const [reviewAlert] = useState("");
  const [review, setReview] = useState(Review.review_text);
  const [reviewLink, setReviewLink] = useState(Review.review_link);
  const [notes, setNotes] = useState(Review.review_response);

  function editReview(item) {
    // console.log(item, "testhere");
    editShowSave("Review", true, item);
  }

  function onChangeRating(val) {
    setRating(val);
    editReview({ ...Review, rating: val });
  }

  function onChangeStatus(val) {
    setStatus(val);
    editReview({ ...Review, status: val });
  }

  function onChangeReviewLink(val) {
    setReviewLink(val);
    editReview({ ...Review, ReviewLink: val });
  }

  function onChangeReview(val) {
    setReview(val);
    editReview({ ...Review, Review: val });
  }

  function onChangenotes(val) {
    setNotes(val);
    editReview({ ...Review, Notes: val });
  }

  return (
    <ContainerReviewSection>
      <KeyboardAvoidingView behavior="padding">
        <Form>
          <View style={{ flexDirection: "row" }}>
            <View
              style={{
                flex: 1,
                justifyContent: "center",
                alignItems: "center"
              }}
            >
              <OutlinedTextField
                containerStyle={{ marginTop: 20 }}
                Active
                labelTextStyle={{
                  fontWeight: "600",
                  fontFamily: "OpenSans-bold"
                }}
                labelFontSize={12}
                tintColor="#666666"
                baseColor={reviewAlert ? "#666666" : "#cccccc"}
                fontSize={14}
                labelOffset={{ y0: 3, y1: -20, x0: 0, x1: -10 }}
                activeLineWidth={0}
                lineWidth={0}
                textColor="#444444"
                inputContainerStyle={{
                  width: "100%",
                  height: 56.2,
                  backgroundColor: "white",
                  borderWidth: 1,
                  borderRadius: 4,
                  borderColor: "#cccccc"
                }}
                style={{ height: 25 }}
                label="REVIEW ALERT"
                value={reviewAlert}
                // onChangeText={text => onChangeName(text)}
              />
            </View>
            <View style={{ flex: 1, marginLeft: 5 }}>
              <Label
                style={{
                  paddingLeft: 5,
                  marginBottom: 3,
                  color: "#666666",
                  fontSize: 12,
                  fontWeight: "600",
                  fontFamily: "OpenSans-bold",
                  width: "100%",
                  minHeight: 16
                }}
              >
                {moveTypeAlertImportance ? "ALERT STATUS" : null}
              </Label>
              <Dropdown
                value={moveTypeAlertImportance}
                fontSize={14}
                activeLineWidth={0}
                lineWidth={0}
                placeholder="ALERT STATUS"
                placeholderStyle={{
                  color: "#cccccc",
                  fontFamily: "OpenSans-bold",
                  fontSize: 14
                }}
                textColor="#444444"
                data={[
                  {
                    value: "text_success",
                    label: "Info"
                  },
                  {
                    value: "text_warning",
                    label: "Caution"
                  },
                  {
                    value: "text_danger",
                    label: "Warning"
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
                containerStyle={{
                  width: "100%",
                  paddingLeft: 5,
                  height: 56.2,
                  backgroundColor: "white",
                  borderWidth: 1,
                  borderRadius: 4,
                  borderColor: "#cccccc"
                }}
                // onChangeText={text => onChangeAlertimportant(text)}
              />
            </View>
          </View>
          <View style={{ flexDirection: "row" }}>
            <View style={{ flex: 1 }}>
              <OutlinedTextField
                containerStyle={{ marginTop: 20 }}
                labelTextStyle={{
                  fontWeight: "600",
                  fontFamily: "OpenSans-bold"
                }}
                labelFontSize={12}
                tintColor="#666666"
                baseColor={notes ? "#666666" : "#cccccc"}
                fontSize={14}
                labelOffset={{ y0: 20, y1: -20, x0: 0, x1: -10 }}
                activeLineWidth={0}
                lineWidth={0}
                textColor="#444444"
                multiline
                inputContainerStyle={{
                  width: "100%",
                  height: 100,
                  backgroundColor: "white",
                  borderWidth: 1,
                  borderRadius: 4,
                  borderColor: "#cccccc"
                }}
                style={{ height: 100 }}
                label="NOTES"
                value={notes}
                onChangeText={text => onChangenotes(text)}
              />
            </View>
          </View>
          <View
            style={{
              flexDirection: "row",
              borderBottomWidth: 1,
              borderBottomColor: "#ccc",
              paddingBottom: 10,
              paddingTop: 10,
              marginBottom: 10
            }}
          >
            <MaterialCommunityIcons
              name="heart"
              size={18}
              style={{ color: "#aaa" }}
            />
            <Text style={{ paddingLeft: 10 }}>External Review</Text>
          </View>
          <View style={{ flexDirection: "row", marginBottom: 5 }}>
            <View style={{ flex: 1, marginLeft: 5 }}>
              <Label
                style={{
                  paddingLeft: 5,
                  marginBottom: 3,
                  color: "#666666",
                  fontSize: 12,
                  fontWeight: "600",
                  fontFamily: "OpenSans-bold",
                  width: "100%",
                  minHeight: 16
                }}
              >
                {status ? "STATUS" : null}
              </Label>

              <Dropdown
                value={status}
                fontSize={14}
                activeLineWidth={0}
                lineWidth={0}
                placeholder="STATUS"
                placeholderStyle={{
                  color: "#cccccc",
                  fontFamily: "OpenSans-bold",
                  fontSize: 14
                }}
                textColor="#444444"
                data={[
                  {
                    value: "Positive",
                    label: "Positive"
                  },
                  {
                    value: "Negative",
                    label: "Negative"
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
                containerStyle={{
                  width: "100%",
                  paddingLeft: 5,
                  height: 56.2,
                  backgroundColor: "white",
                  borderWidth: 1,
                  borderRadius: 4,
                  borderColor: "#cccccc"
                }}
                onChangeText={text => onChangeStatus(text)}
              />
            </View>
            <View style={{ flex: 1, marginLeft: 5 }}>
              <Label
                style={{
                  paddingLeft: 5,
                  marginBottom: 3,
                  color: "#666666",
                  fontSize: 12,
                  fontWeight: "600",
                  fontFamily: "OpenSans-bold",
                  width: "100%",
                  minHeight: 16
                }}
              >
                {rating ? "RATING" : null}
              </Label>

              <Dropdown
                value={rating}
                fontSize={14}
                activeLineWidth={0}
                lineWidth={0}
                placeholder="RATING"
                placeholderStyle={{
                  color: "#cccccc",
                  fontFamily: "OpenSans-bold",
                  fontSize: 14
                }}
                textColor="#444444"
                data={[
                  {
                    value: "1 Star",
                    label: "1 Star"
                  },
                  {
                    value: "2 Star",
                    label: "2 Star"
                  },
                  {
                    value: "3 Star",
                    label: "3 Star"
                  },
                  {
                    value: "4 Star",
                    label: "4 Star"
                  },
                  {
                    value: "5 Star",
                    label: "5 Star"
                  },
                  {
                    value: "1/10",
                    label: "1/10"
                  },
                  {
                    value: "2/10",
                    label: "2/10"
                  },
                  {
                    value: "3/10",
                    label: "3/10"
                  },
                  {
                    value: "4/10",
                    label: "4/10"
                  },
                  {
                    value: "5/10",
                    label: "5/10"
                  },
                  {
                    value: "6/10",
                    label: "6/10"
                  },
                  {
                    value: "7/10",
                    label: "7/10"
                  },
                  {
                    value: "8/10",
                    label: "8/10"
                  },
                  {
                    value: "9/10",
                    label: "9/10"
                  },
                  {
                    value: "10/10",
                    label: "10/10"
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
                containerStyle={{
                  width: "100%",
                  paddingLeft: 5,
                  height: 56.2,
                  backgroundColor: "white",
                  borderWidth: 1,
                  borderRadius: 4,
                  borderColor: "#cccccc"
                }}
                onChangeText={text => onChangeRating(text)}
              />
            </View>
          </View>
          <View style={{ flexDirection: "row", marginBottom: 10 }}>
            <View
              style={{
                flex: 1,
                marginRight: 5,
                justifyContent: "center",
                alignItems: "center"
              }}
            >
              <OutlinedTextField
                containerStyle={{ marginTop: 20 }}
                Active
                labelTextStyle={{
                  fontWeight: "600",
                  fontFamily: "OpenSans-bold"
                }}
                labelFontSize={12}
                tintColor="#666666"
                baseColor={review ? "#666666" : "#cccccc"}
                fontSize={14}
                labelOffset={{ y0: 3, y1: -20, x0: 0, x1: -10 }}
                activeLineWidth={0}
                lineWidth={0}
                textColor="#444444"
                inputContainerStyle={{
                  width: "100%",
                  height: 56.2,
                  backgroundColor: "white",
                  borderWidth: 1,
                  borderRadius: 4,
                  borderColor: "#cccccc"
                }}
                style={{ height: 25 }}
                label="REVIEW"
                value={review}
                onChangeText={text => onChangeReview(text)}
              />
            </View>

            <View
              style={{
                flex: 1,
                justifyContent: "center",
                alignItems: "center"
              }}
            >
              <OutlinedTextField
                containerStyle={{ marginTop: 20 }}
                Active
                labelTextStyle={{
                  fontWeight: "600",
                  fontFamily: "OpenSans-bold"
                }}
                labelFontSize={12}
                tintColor="#666666"
                baseColor={reviewLink ? "#666666" : "#cccccc"}
                fontSize={14}
                labelOffset={{ y0: 3, y1: -20, x0: 0, x1: -10 }}
                activeLineWidth={0}
                lineWidth={0}
                textColor="#444444"
                inputContainerStyle={{
                  width: "100%",
                  height: 56.2,
                  backgroundColor: "white",
                  borderWidth: 1,
                  borderRadius: 4,
                  borderColor: "#cccccc"
                }}
                style={{ height: 25 }}
                label="REVIEW LINK"
                value={reviewLink}
                onChangeText={text => onChangeReviewLink(text)}
              />
            </View>
          </View>
        </Form>
      </KeyboardAvoidingView>
    </ContainerReviewSection>
  );
}
