const demoUsers = [
  {
    username: "admin",
    password: "admin123",
    role: "admin"
  },
  {
    username: "student",
    password: "student123",
    role: "student",
    rollNumber: "ST001"
  }
];

const demoResults = [
  {
    _id: "demo-result-st001",
    rollNumber: "ST001",
    name: "Demo Student",
    semester: 5,
    subjects: [
      { subjectName: "Mathematics", marks: 88, grade: "A" },
      { subjectName: "Computer Science", marks: 93, grade: "A+" },
      { subjectName: "Physics", marks: 81, grade: "A" }
    ],
    gpa: 8.73
  }
];

const findDemoUser = (username) =>
  demoUsers.find((user) => user.username === username);

const publicUser = (user) => ({
  id: `demo-${user.username}`,
  username: user.username,
  role: user.role,
  rollNumber: user.rollNumber
});

module.exports = {
  demoUsers,
  demoResults,
  findDemoUser,
  publicUser
};
