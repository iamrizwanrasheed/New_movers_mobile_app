const getPreDate = () => {
  const d = new Date();

  const yyyy = d.getFullYear();

  return new Date(yyyy, 0, 1);
};

const getCurrentDate = () => {
  const d = new Date();

  let dd = d.getDate();
  let mm = d.getMonth(); // January is 0!
  const yyyy = d.getFullYear();
  if (dd < 10) {
    dd = `0${dd}`;
  }
  if (mm < 10) {
    mm = `0${mm}`;
  }
  return new Date(yyyy, mm, dd);
};

export { getPreDate, getCurrentDate };
