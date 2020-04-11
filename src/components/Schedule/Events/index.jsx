/* eslint-disable react/jsx-indent */
/* eslint-disable operator-assignment */
/* eslint-disable radix */
/* eslint-disable no-nested-ternary */
/* eslint-disable camelcase */
import React, { useEffect, useState } from "react";
import PropTypes from "prop-types";
import {
  View,
  Dimensions,
  TouchableOpacity,
  Text
  // Platform,
} from "react-native";
import moment from "moment";
import { useSelector } from "react-redux";
// import { FontAwesome5 } from "@expo/vector-icons";
import format from "date-fns/format";

import ModalOptions from "./ModalOptions";

import {
  formatAMPM,
  convertHourAndDateForEvents
} from "../../../utils/helperFunction";
import { saveAvailableTime, getAvailableTime } from "../../../api";
import Event from "../Event";
import ButtonTimePicker from "./ButtonTimePicker";
import styles, { CONTENT_OFFSET } from "./stylesNative";
import Occupation from "./Occupation";
import HeaderBlue from "./Occupation/HeaderBlue";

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

  async function callGetAvailability() {
    try {
      const { data } = await getAvailableTime();
      if (data) {
        set_array_occupation(data);
      }
    } catch (err) {
      // console.log(err);
    }
  }

  useEffect(() => {
    callGetAvailability();
  }, []);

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
    let day_converted = parseInt(day);
    day_converted =
      day_converted <= 9 ? `0${day_converted}` : `${day_converted}`;

    // const format_date = `${year}-${month}-${day_converted}`;
    const format_date = `${year}/${month}/${day_converted}`;

    // console.log("available", available_type === "AVAILABLE" || false);

    // const date_for_save = {
    //   start_time: `${format_date} ${start_occupation}`,
    //   end_time: `${format_date} ${stop_occupation}`,
    //   available: available_type === "AVAILABLE" || false
    // };

    // try {
    //   const response = await saveAvailableTime(date_for_save);
    //   occupation.push(response.data);
    // } catch (err) {
    //   // console.log(err);
    // }

    console.log(start_occupation);
    console.log(new Date(`${format_date} ${start_occupation}`));

    // for test only
    const date_for_save = {
      start_time: new Date(`${format_date} ${start_occupation}`),
      end_time: new Date(`${format_date} ${stop_occupation}`),
      available: available_type === "AVAILABLE" || false
    };

    console.log(date_for_save);

    try {
      // const response = await saveAvailableTime(date_for_save);
      // occupation.push(response.data);
      occupation.push(date_for_save);
    } catch (err) {
      // console.log(err);
    }

    // for test working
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

  // function convertAmPmTo24Hours(data) {
  //   const { start_time, end_time } = data;
  //   const start_time_local = new Date(start_time);
  //   const end_time_local = new Date(end_time);

  //   const hour_start_time = start_time_local.getHours();
  //   const hour_end_time = end_time_local.getHours();

  //   const occupation_date = new Date(start_time);

  //   return [occupation_date, hour_start_time, hour_end_time];
  // }

  async function updateItem(ocupationIndex) {
    const occupation_state_array = [...array_occupation];

    set_array_occupation([
      ...occupation_state_array.slice(0, ocupationIndex),
      ...occupation_state_array.slice(ocupationIndex + 1)
    ]);

    // console.log(occupation);

    // const [day, month, year] = format(date, "dd MM yyyy").split(" ");
    // let day_converted = parseInt(day);
    // day_converted =
    //   day_converted <= 9 ? `0${day_converted}` : `${day_converted}`;

    // const format_date = `${year}-${month}-${day_converted}`;

    // const date_for_save = {
    //   ...occupation_state_array[ocupationIndex],
    //   // start_time: `${format_date} 07:00`,
    //   // end_time: `${format_date} 23:59`,
    //   available: true
    // };
    // // vie 12-5
    // // 11-5
    // console.log(date_for_save);

    // occupation_state_array[ocupationIndex] = date_for_save;

    // try {
    //   const { data } = await saveAvailableTime(date_for_save);
    //   console.log(data);
    //   if (data) {
    //     set_array_occupation(occupation_state_array);
    //   }
    // } catch (err) {
    //   // console.log(err);
    // }

    // for test working

    // closeModal();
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
                      {eventsInSection && eventsInSection.length > 0 ? (
                        eventsInSection.map(item => {
                          const start = new Date(
                            item.data.startDate
                          ).getHours();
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
                                  borderBottomLeftRadius:
                                    stop === hour ? 10 : 0,
                                  borderBottomRightRadius:
                                    stop === hour ? 10 : 0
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

                          if (
                            showMoverTimeAvailable &&
                            array_occupation &&
                            array_occupation.length === 0 &&
                            indexTime === 0
                          ) {
                            return (
                              <TouchableOpacity
                                key={`${Math.random()}`}
                                onPress={() =>
                                  showModalDate(columns[sectionIndex], hour)
                                }
                              >
                                <HeaderBlue />
                              </TouchableOpacity>
                            );
                          }

                          if (array_occupation && array_occupation.length > 0) {
                            array_occupation.map(occupation => {
                              const currentDate = new Date(
                                columns[sectionIndex]
                              );

                              const [
                                occupation_date,
                                start_occupation_compare,
                                stop_occupation_compare
                              ] = convertHourAndDateForEvents(occupation);

                              if (
                                hour >= start_occupation_compare &&
                                stop_occupation_compare > hour &&
                                currentDate.getDate() ===
                                  occupation_date.getDate() &&
                                currentDate.getMonth() ===
                                  occupation_date.getMonth()
                              ) {
                                return (
                                  <Occupation
                                    occupation={occupation}
                                    showMoverTimeAvailable={
                                      showMoverTimeAvailable
                                    }
                                    start_occupation_compare={
                                      start_occupation_compare
                                    }
                                    stop_occupation_compare={
                                      stop_occupation_compare
                                    }
                                    showModalDate={showModalDate}
                                    columns={columns}
                                    sectionIndex={sectionIndex}
                                    hour={hour}
                                    indexTime={indexTime}
                                  />
                                );
                              }

                              // if (showMoverTimeAvailable && indexTime === 0) {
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
                            });
                          }
                        })
                      ) : showMoverTimeAvailable &&
                        array_occupation &&
                        array_occupation.length === 0 &&
                        indexTime === 0 ? (
                        <TouchableOpacity
                          key={`${Math.random()}`}
                          onPress={() =>
                            showModalDate(columns[sectionIndex], hour)
                          }
                        >
                          <HeaderBlue />
                        </TouchableOpacity>
                      ) : array_occupation && array_occupation.length > 0 ? (
                        array_occupation.map((occupation, ocupationIndex) => {
                          const currentDate = new Date(columns[sectionIndex]);

                          const [
                            occupation_date,
                            start_occupation_compare,
                            stop_occupation_compare
                          ] = convertHourAndDateForEvents(occupation);

                          if (
                            hour >= start_occupation_compare &&
                            stop_occupation_compare > hour &&
                            currentDate.getDate() ===
                              occupation_date.getDate() &&
                            currentDate.getMonth() ===
                              occupation_date.getMonth()
                          ) {
                            return (
                              <Occupation
                                key={`${Math.random()}`}
                                occupation={occupation}
                                showMoverTimeAvailable={showMoverTimeAvailable}
                                start_occupation_compare={
                                  start_occupation_compare
                                }
                                stop_occupation_compare={
                                  stop_occupation_compare
                                }
                                showModalDate={showModalDate}
                                columns={columns}
                                sectionIndex={sectionIndex}
                                hour={hour}
                                indexTime={indexTime}
                                updateItem={updateItem}
                                ocupationIndex={ocupationIndex}
                              />
                            );
                          }

                          return null;
                        })
                      ) : null}

                      {showMoverTimeAvailable && indexTime === 0 && (
                        <TouchableOpacity
                          key={`${Math.random()}`}
                          onPress={() =>
                            showModalDate(columns[sectionIndex], hour)
                          }
                        >
                          <HeaderBlue />
                        </TouchableOpacity>
                      )}
                    </View>
                  </TouchableOpacity>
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

      <ModalOptions
        show_modal={show_modal}
        screenHeight={screenHeight}
        available_type={available_type}
        set_available_type={set_available_type}
        allDayToday={allDayToday}
        start_occupation={start_occupation}
        showPickerHiddenModal={showPickerHiddenModal}
        stop_occupation={stop_occupation}
        closeModal={closeModal}
        saveAvailableTimeLocal={saveAvailableTimeLocal}
      />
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
