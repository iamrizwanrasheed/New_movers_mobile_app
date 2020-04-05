import React from "react";
import PropTypes from "prop-types";
import { Text, View } from "react-native";
import moment from "moment";

import {
  getFormattedDate,
  getCurrentMonth
} from "../../../utils/schedule/utils";

import styles from "./stylesNative";

// const getColumns = (numberOfDays, selectedDate) => {
//   const columns = [];
//   let initial = 0;
//   if (numberOfDays === 7) {
//     initial = 1;
//     initial -= moment().isoWeekday();
//   }
//   for (let i = initial; i < numberOfDays + initial; i += 1) {
//     let date = moment(selectedDate);
//     date = date.add(i, "d");
//     columns.push(date.toDate());
//   }
//   return columns;
// };

const getFontSizeHeader = numberOfDays => {
  if (numberOfDays > 1) {
    return 12;
  }

  return 16;
};

const getDayTextStyles = numberOfDays => {
  const fontSize = numberOfDays === 7 ? 12 : 14;
  return {
    fontSize
  };
};

const Column = ({ column, numberOfDays, format }) => (
  <View style={styles.column}>
    <Text style={[styles.text, getDayTextStyles(numberOfDays)]}>
      {getFormattedDate(column, format)}
    </Text>
  </View>
);

const Columns = ({ columns, numberOfDays, format }) => (
  <View style={styles.columns}>
    {columns.map(column => (
      <Column
        key={column}
        column={column}
        numberOfDays={numberOfDays}
        format={format}
      />
    ))}
  </View>
);

const Title = ({ numberOfDays, selectedDate }) => (
  // eslint-disable-line react/prop-types
  <View style={styles.title}>
    <Text style={[styles.text, { fontSize: getFontSizeHeader(numberOfDays) }]}>
      {getCurrentMonth(selectedDate)}
    </Text>
  </View>
);

const WeekViewHeader = ({
  numberOfDays,
  selectedDate,
  formatDate,
  style,
  columns
}) => {
  // const columns = getColumns(numberOfDays, selectedDate);
  // console.log(columns);
  return (
    <View style={[styles.container, style]}>
      <Title numberOfDays={numberOfDays} selectedDate={selectedDate} />
      {columns && (
        <Columns
          format={formatDate}
          columns={columns}
          numberOfDays={numberOfDays}
        />
      )}
    </View>
  );
};

WeekViewHeader.propTypes = {
  numberOfDays: PropTypes.oneOf([1, 3, 7]).isRequired,
  selectedDate: PropTypes.instanceOf(Date).isRequired,
  formatDate: PropTypes.string,
  style: PropTypes.object
};

WeekViewHeader.defaultProps = {
  formatDate: "MMM D"
};

export default WeekViewHeader;
