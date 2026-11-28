export function findMatches(students, skills, day, currentUserId) {
  return skills.map((skill) => {
    const match = students.find(
      (student) =>
        student.userId !== currentUserId &&
        student.skill === skill &&
        student.days.includes(day)
    );

    return { skill, match };
  });
}