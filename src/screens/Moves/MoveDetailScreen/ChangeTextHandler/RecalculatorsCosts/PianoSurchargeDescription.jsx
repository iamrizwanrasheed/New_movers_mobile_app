function PianoSurchargeDescription(value, data, updateCharges) {
  const fieldsToUpdate = [
    {
      fieldId: `piano_surcharge[${data.money.piano_surcharge.id}][description]`,
      value
    }
  ];

  updateCharges(data.move.id, fieldsToUpdate, data.money.piano_surcharge);
}

export default PianoSurchargeDescription;
