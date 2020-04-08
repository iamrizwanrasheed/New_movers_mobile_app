/* eslint-disable operator-assignment */
/* eslint-disable radix */
/* eslint-disable no-nested-ternary */
/* eslint-disable camelcase */
import React, { useState } from "react";
import PropTypes from "prop-types";
import {
  View,
  Dimensions,
  TouchableOpacity,
  Text,
  // Platform,
  Modal
} from "react-native";
import moment from "moment";
import { useSelector } from "react-redux";
import { FontAwesome5 } from "@expo/vector-icons";
import format from "date-fns/format";

import { formatAMPM } from "../../../utils/helperFunction";
import { saveAvailableTime } from "../../../api";
import Event from "../Event";
import ButtonTimePicker from "./ButtonTimePicker";
import styles, { CONTENT_OFFSET } from "./stylesNative";
import {
  ContentModal,
  ChildModal,
  ForCloseModal,
  ButtonCancel,
  TextCancel,
  ContentButtonsOptions,
  ButtonOk,
  TextOk,
  TextAvailable,
  ContentAvailables,
  TextPicker
} from "./styles";

import HeaderBlue from "./HeaderBlue";

const { width: screenWidth, height: screenHeight } = Dimensions.get("window");
const TIME_LABELS_COUNT = 48;
const MINUTES_IN_HOUR = 60;
const MINUTES_IN_DAY = MINUTES_IN_HOUR * 24;
const ROW_HEIGHT = 40;
const CONTENT_HEIGHT = ROW_HEIGHT * TIME_LABELS_COUNT;
const TIME_LABEL_WIDTH = 20;
const EVENTS_CONTAINER_WIDTH = screenWidth - TIME_LABEL_WIDTH - 35;

const Events = ({
  times,
  selectedDate,
  numberOfDays,
  onEventPress,
  events,
  columns
}) => {
  const { showMoverTimeAvailable } = useSelector(state => state.openMonthView);
  const [show_modal, set_show_modal] = useState(false);
  const [array_occupation, set_array_occupation] = useState([]);
  const [show_picker, set_show_picker] = useState(false);
  const [select_date, set_select_date] = useState(new Date());
  const [type_selected, set_type_selected] = useState("");
  const [start_occupation, set_start_occupation] = useState("07:00 AM");
  const [stop_occupation, set_stop_occupation] = useState("Time");
  const [available_type, set_available_type] = useState("AVAILABLE");

  function onEventPressLocal(event) {
    if (onEventPress) {
      onEventPress(event);
    }
  }

  function getEventItemWidth() {
    return EVENTS_CONTAINER_WIDTH / numberOfDays;
  }

  function getEventsByNumberOfDays(sortedEvents) {
    // total stores events in each day of numberOfDays
    // example: [[event1, event2], [event3, event4], [event5]], each child array
    // is events for specific day in range
    const total = [];
    let initial = 0;
    if (numberOfDays === 7) {
      initial = 1;
      initial -= moment().isoWeekday();
    }
    for (let i = initial; i < numberOfDays + initial; i += 1) {
      // current date in numberOfDays, calculated from selected date
      const currenDate = moment(selectedDate).add(i, "d");

      // filter sortedEvents that have startDate/endDate in current date
      let filteredEvents = sortedEvents.filter(
        item =>
          currenDate.isSame(item.startDate, "day") ||
          currenDate.isSame(item.endDate, "day")
      );

      filteredEvents = filteredEvents.map(item => {
        let { startDate } = item;
        // if endDate is in next day, set starDate to begin time of current date (00:00)
        if (!currenDate.isSame(startDate, "day")) {
          startDate = currenDate.startOf("day").toDate();
        }
        return {
          ...item,
          startDate
        };
      });
      total.push(filteredEvents);
    }
    return total;
  }

  function getStyleForEvent(item) {
    const startHours = moment(item.startDate).hours();
    const startMinutes = moment(item.startDate).minutes();
    const totalStartMinutes = startHours * MINUTES_IN_HOUR + startMinutes;
    const topOffset =
      (totalStartMinutes * CONTENT_HEIGHT) / MINUTES_IN_DAY - 560;
    const height =
      (moment(item.endDate).diff(item.startDate, "minutes") * CONTENT_HEIGHT) /
      MINUTES_IN_DAY;
    const width = getEventItemWidth();

    return {
      top: topOffset + CONTENT_OFFSET,
      left: 0,
      height,
      width
    };
  }

  function getEventsWithPosition(totalEvents) {
    const itemWidth = getEventItemWidth();
    return totalEvents.map(totalEventsChildren => {
      // get position and width for each event
      const eventsWithStyle = totalEventsChildren.reduce(
        (eventsAcc, event, i) => {
          let numberOfDuplicate = 1;
          const style = getStyleForEvent(event);
          // check if previous events have the same position or not,
          // start from 0 to current index of event item
          for (let j = 0; j < i; j += 1) {
            const previousEvent = eventsAcc[j];
            // if left and top of previous event collides with current item,
            // move current item to the right and update new width for both
            const foundDuplicate =
              previousEvent.style.left === style.left &&
              previousEvent.style.top + previousEvent.style.height >= style.top;
            if (foundDuplicate) {
              numberOfDuplicate += 1;
              style.left = 5 + itemWidth / numberOfDuplicate;
              style.width = itemWidth / numberOfDuplicate;
              previousEvent.style.width = itemWidth / numberOfDuplicate;
            }
          }
          eventsAcc.push({
            data: event,
            style
          });
          return eventsAcc;
        },
        []
      );
      return eventsWithStyle;
    });
  }

  function sortEventByDates() {
    const sortedEvents = events
      .slice(0)
      .sort((a, b) => moment(a.startDate).diff(b.startDate, "minutes"));
    return sortedEvents;
  }

  function closeModal() {
    set_show_modal(false);
    set_show_picker(false);
  }

  function showModalDate(dateSelected, hourSelected) {
    const ampm = hourSelected >= 12 ? "PM" : "AM";
    let hours = parseInt(hourSelected);
    hours = hours % 12;
    hours = hours || 12; // the hour '0' should be '12'
    hours = hours <= 9 ? `0${hours}` : hours;

    set_select_date(dateSelected);
    set_start_occupation(`${hours}:00 ${ampm}`);
    set_show_modal(true);
  }

  async function saveAvailableTimeLocal() {
    const occupation = [...array_occupation];

    const [day, month, year] = format(select_date, "dd MM yyyy").split(" ");
    let day_converted = parseInt(day) + 1;
    day_converted =
      day_converted <= 9 ? `0${day_converted}` : `${day_converted}`;
    const format_date = `${year}-${month}-${day_converted}`;

    const date_for_save = {
      start_time: `${format_date} ${start_occupation}`,
      end_time: `${format_date} ${stop_occupation}`,
      type: available_type === "AVAILABLE" || false
    };

    occupation.push(date_for_save);
    // const response = await saveAvailableTime(date_for_save);
    // for test working
    // console.log(response);
    set_array_occupation(occupation);
    closeModal();
  }

  function getDatePicker(type, date) {
    const hours = formatAMPM(date);

    set_type_selected("");
    set_show_picker(false);
    set_show_modal(true);

    if (type === "FROM") {
      set_start_occupation(hours);
    } else {
      set_stop_occupation(hours);
    }
  }

  function cancelPicker() {
    set_show_picker(false);
    set_show_modal(true);
  }

  function showPickerHiddenModal(type) {
    set_type_selected(type);
    set_show_modal(false);
    set_show_picker(true);
  }

  function allDayToday() {
    set_start_occupation("07:00 AM");
    set_stop_occupation("07:00 PM");
  }

  function convertAmPmTo24Hours(data) {
    const [date_of_object, hour_start, start_am_pm] = data.start_time.split(
      " "
    );
    const [, hour_end, end_am_pm] = data.end_time.split(" ");
    const occupation_date = new Date(date_of_object);

    let hour_start_converted = parseInt(hour_start);
    let hour_end_converted = parseInt(hour_end);

    hour_start_converted =
      start_am_pm === "AM" ? hour_start_converted : hour_start_converted + 12;
    hour_end_converted =
      end_am_pm === "AM" ? hour_end_converted : hour_end_converted + 12;

    return [occupation_date, hour_start_converted, hour_end_converted];
  }

  function deleteItem(ocupationIndex) {
    set_array_occupation([
      ...array_occupation.slice(0, ocupationIndex),
      ...array_occupation.slice(ocupationIndex + 1)
    ]);
  }

  const sortedEvents = sortEventByDates();

  let totalEvents = getEventsByNumberOfDays(sortedEvents);

  totalEvents = getEventsWithPosition(totalEvents);

  return (
    <View style={styles.container}>
      <View style={styles.events}>
        {totalEvents.map((eventsInSection, sectionIndex) => (
          <View
            key={`total-events${sectionIndex * Math.random()}`}
            style={styles.event}
          />
        ))}
      </View>

      {times.map((time, indexTime) => {
        const hourString = time === "" ? times[indexTime - 1] : time;
        let [hour] = hourString.split(":");
        hour = time === "" ? parseInt(hour) + 0.5 : parseInt(hour);

        return (
          <View
            key={`time-event${time}${Math.random()}`}
            style={styles.timeRow}
          >
            <View style={styles.timeLabelLine} />
            <View style={styles.events}>
              {totalEvents.map((eventsInSection, sectionIndex) => (
                <View
                  key={`total-events${sectionIndex * Math.random()}`}
                  style={{
                    ...styles.event,
                    borderLeftWidth: 0,
                    position: "relative"
                  }}
                >
                  <TouchableOpacity
                    style={
                      showMoverTimeAvailable
                        ? [
                            styles.event,
                            {
                              backgroundColor: "rgba(66,133,244,0.5)",
                              borderTopLeftRadius: indexTime === 0 ? 10 : 0,
                              borderTopRightRadius: indexTime === 0 ? 10 : 0,
                              borderBottomLeftRadius:
                                indexTime === times.length - 1 ? 10 : 0,
                              borderBottomRightRadius:
                                indexTime === times.length - 1 ? 10 : 0
                            }
                          ]
                        : styles.event
                    }
                    onPress={() =>
                      showMoverTimeAvailable
                        ? showModalDate(columns[sectionIndex], hour)
                        : {}
                    }
                  >
                    <View>
                      {eventsInSection.map(item => {
                        // console.log(columns[indexSection]);
                        const start = new Date(item.data.startDate).getHours();
                        const stop = new Date(item.data.endDate).getHours();

                        if (stop >= hour && hour >= start) {
                          return (
                            <TouchableOpacity
                              key={`${Math.random()}`}
                              onPress={() => onEventPressLocal(item.data)}
                              style={{
                                width: "100%",
                                height: "100%",
                                backgroundColor: item.data.color,
                                flexWrap: "nowrap",
                                borderTopLeftRadius: start === hour ? 10 : 0,
                                borderTopRightRadius: start === hour ? 10 : 0,
                                borderBottomLeftRadius: stop === hour ? 10 : 0,
                                borderBottomRightRadius: stop === hour ? 10 : 0
                              }}
                            >
                              {hour === start ? (
                                <Text
                                  style={{
                                    color: "#fff",
                                    marginLeft: 5,
                                    fontSize: 13
                                  }}
                                >
                                  {item.data.description}
                                </Text>
                              ) : null}
                            </TouchableOpacity>
                          );
                        }
                      })}
                    </View>
                  </TouchableOpacity>

                  {showMoverTimeAvailable &&
                  array_occupation &&
                  array_occupation.length === 0 &&
                  indexTime === 0 ? (
                    <TouchableOpacity
                      key={`${Math.random()}`}
                      onPress={() => showModalDate(columns[sectionIndex], hour)}
                    >
                      <HeaderBlue />
                    </TouchableOpacity>
                  ) : null}

                  {array_occupation &&
                    array_occupation.map((occupation, ocupationIndex) => {
                      const currentDate = new Date(columns[sectionIndex]);

                      const [
                        occupation_date,
                        start_occupation_compare,
                        stop_occupation_compare
                      ] = convertAmPmTo24Hours(occupation);

                      if (
                        // (indexTime !== 0 || !showMoverTimeAvailable) && // is required or the header check shows wrong
                        hour >= start_occupation_compare &&
                        stop_occupation_compare > hour &&
                        currentDate.getDate() === occupation_date.getDate() &&
                        currentDate.getMonth() === occupation_date.getMonth()
                      ) {
                        return (
                          <View
                            key={`${Math.random()}`}
                            style={{
                              width: "99%",
                              height: "100%",
                              marginLeft: 1,
                              zIndex: 10,
                              backgroundColor: occupation.type
                                ? showMoverTimeAvailable
                                  ? "rgba(66, 133, 244, 0.12)"
                                  : "rgba(66, 133, 244, 0.5)"
                                : showMoverTimeAvailable
                                ? "rgba(231, 76, 60, 0.5)"
                                : "rgba(231, 76, 60, 0.2)",

                              flexWrap: "nowrap",
                              borderTopLeftRadius:
                                start_occupation_compare === hour ? 10 : 0,
                              borderTopRightRadius:
                                start_occupation_compare === hour ? 10 : 0,
                              borderBottomLeftRadius:
                                stop_occupation_compare - 0.5 === hour ? 10 : 0,
                              borderBottomRightRadius:
                                stop_occupation_compare - 0.5 === hour ? 10 : 0
                            }}
                          >
                            {showMoverTimeAvailable &&
                            start_occupation_compare === hour &&
                            !occupation.type ? (
                              <TouchableOpacity
                                onPress={() => deleteItem(ocupationIndex)}
                                style={{
                                  width: "99%",
                                  height: "100%",
                                  borderTopLeftRadius: 10,
                                  borderTopRightRadius: 10,
                                  backgroundColor: "#DC143C", // #DC143C
                                  justifyContent: "center",
                                  alignItems: "center"
                                }}
                              >
                                <Text style={{ color: "#fff", fontSize: 16 }}>
                                  <FontAwesome5 name="times" />
                                </Text>
                              </TouchableOpacity>
                            ) : showMoverTimeAvailable && indexTime === 0 ? ( // true
                              <TouchableOpacity
                                key={`${Math.random()}`}
                                onPress={() =>
                                  showModalDate(columns[sectionIndex], hour)
                                }
                              >
                                <HeaderBlue />
                              </TouchableOpacity>
                            ) : null}
                          </View>
                        );
                      }

                      // console.log(
                      //   occupation_date.getDate(),
                      //   currentDate.getDate()
                      // );

                      // const controle =
                      //   occupation_date.getDate() !== currentDate.getDate();

                      // console.log(
                      //   showMoverTimeAvailable && // true
                      //   indexTime === 0 && // true
                      //     controle
                      // );

                      // if (
                      //   showMoverTimeAvailable && // true
                      //   indexTime === 0 && // true
                      //   controle
                      // ) {
                      //   return (
                      //     <TouchableOpacity
                      //       key={`${Math.random()}`}
                      //       onPress={() =>
                      //         showModalDate(columns[sectionIndex], hour)
                      //       }
                      //     >
                      //       <HeaderBlue />
                      //     </TouchableOpacity>
                      //   );
                      // }

                      return null;
                    })}
                </View>
              ))}
            </View>
          </View>
        );
      })}

      {!show_modal && show_picker && type_selected === "FROM" ? (
        <ButtonTimePicker
          title="FROM"
          getDatePicker={getDatePicker}
          cancel={cancelPicker}
          show_picker={!show_modal && show_picker && type_selected === "FROM"}
          value={start_occupation}
        />
      ) : null}

      {!show_modal && show_picker && type_selected === "TO" ? (
        <ButtonTimePicker
          title="TO"
          getDatePicker={getDatePicker}
          cancel={cancelPicker}
          show_picker={!show_modal && show_picker && type_selected === "TO"}
          value={stop_occupation}
        />
      ) : null}

      <Modal visible={show_modal} animationType="fade" transparent>
        <ContentModal>
          <ForCloseModal onPress={closeModal}>
            <View />
          </ForCloseModal>
          <ChildModal screenHeight={parseInt(screenHeight)}>
            <View style={styles.containerModal}>
              <View
                style={{
                  flex: 1,
                  marginRight: 6,
                  justifyContent: "center"
                }}
              >
                <Text style={{ fontSize: 25 }}>Set Availability</Text>
              </View>
            </View>

            <View style={styles.containerModal}>
              <View style={{ flex: 1, marginRight: 6 }}>
                <ContentAvailables
                  isAvailable
                  type={available_type}
                  onPress={() => set_available_type("AVAILABLE")}
                >
                  <TextAvailable>AVAILABLE</TextAvailable>
                </ContentAvailables>
              </View>

              <View style={{ flex: 1, marginRight: 6 }}>
                <ContentAvailables
                  isAvailable={false}
                  type={available_type}
                  onPress={() => set_available_type("UNAVAILABLE")}
                >
                  <TextAvailable>UNAVAILABLE</TextAvailable>
                </ContentAvailables>
              </View>
            </View>

            <View style={styles.containerModal}>
              <View style={{ flex: 1, marginRight: 6 }}>
                <ButtonCancel
                  onPress={allDayToday}
                  activeOpacity={0.5}
                  underlayColor="#f5f5f5"
                  style={{ width: "100%" }}
                >
                  <TextCancel>ALL DAY TODAY</TextCancel>
                </ButtonCancel>
              </View>
            </View>

            <View style={styles.containerModal}>
              <View style={{ flex: 1, marginRight: 6 }}>
                <Text style={styles.label}>FROM</Text>
                <View style={styles.contentInput}>
                  <TouchableOpacity
                    style={styles.buttonPicker}
                    bordered
                    onPress={() => showPickerHiddenModal("FROM")}
                  >
                    <TextPicker style={styles.textPicker}>
                      {start_occupation}
                    </TextPicker>
                  </TouchableOpacity>
                </View>
              </View>

              <View style={{ flex: 1, marginRight: 6 }}>
                <Text style={styles.label}>TO</Text>
                <View style={styles.contentInput}>
                  <TouchableOpacity
                    style={styles.buttonPicker}
                    bordered
                    onPress={() => showPickerHiddenModal("TO")}
                  >
                    <TextPicker style={styles.textPicker}>
                      {stop_occupation}
                    </TextPicker>
                  </TouchableOpacity>
                </View>
              </View>
            </View>

            <View style={styles.containerModal}>
              <View
                style={{
                  flex: 1,
                  marginRight: 6
                }}
              >
                <ContentButtonsOptions>
                  <ButtonCancel
                    onPress={closeModal}
                    activeOpacity={0.5}
                    underlayColor="#f5f5f5"
                  >
                    <TextCancel>Delete</TextCancel>
                  </ButtonCancel>

                  <ButtonOk
                    onPress={saveAvailableTimeLocal}
                    activeOpacity={0.5}
                    underlayColor="rgba(66,133,244,0.5)"
                  >
                    <TextOk>Save</TextOk>
                  </ButtonOk>
                </ContentButtonsOptions>
              </View>
            </View>
          </ChildModal>
        </ContentModal>
      </Modal>
    </View>
  );
};

Events.propTypes = {
  numberOfDays: PropTypes.oneOf([1, 3, 7]).isRequired,
  events: PropTypes.arrayOf(Event.propTypes.event),
  onEventPress: PropTypes.func.isRequired,
  selectedDate: PropTypes.instanceOf(Date),
  times: PropTypes.arrayOf(PropTypes.string).isRequired
};

Events.defaultProps = {
  events: [],
  selectedDate: new Date()
};

export default Events;
