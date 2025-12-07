const findMissingStudent = (yesterday, today) => {
  for (const student of yesterday) {
    if (!today.includes(student)) {
      return student;
    }
  }
  return '';
};

console.log(findMissingStudent(
  ["Maya", "Reuben", "Sarah", "James"],
  ["Maya", "Sarah", "James"]
));
// "Reuben"

console.log(findMissingStudent(
  ["Alex", "Jordan"],
  ["Jordan", "Alex"]
));
// "" (no one missing)
