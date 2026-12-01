export interface ALevelQuestion {
  id: string;
  topic: string;
  year: 1 | 2;
  /** Empty array means the question applies to all exam boards */
  examBoards: string[];
  /** Path relative to the public folder, e.g. "/a-level/q001-q.png" */
  questionImage: string;
  /** Path relative to the public folder, e.g. "/a-level/q001-a.png" */
  answerImage: string;
}

export const EXAM_BOARDS = [
  "AQA",
  "Edexcel",
  "OCR A",
  "OCR B (MEI)",
  "Cambridge International (CIE)",
];

export const TOPICS_YEAR1 = [
  "Algebra & Functions",
  "Coordinate Geometry",
  "Sequences & Series",
  "Trigonometry",
  "Exponentials & Logarithms",
  "Differentiation",
  "Integration",
  "Vectors",
  "Proof",
  "Statistical Sampling",
  "Data Presentation & Interpretation",
  "Probability",
  "Statistical Distributions",
  "Hypothesis Testing",
  "Kinematics",
  "Forces & Newton's Laws",
  "Variable Acceleration",
];

export const TOPICS_YEAR2 = [
  "Algebraic Methods",
  "Functions & Modelling",
  "Series & Sequences (Further)",
  "Binomial Expansion",
  "Radians",
  "Trigonometric Functions",
  "Trigonometric Identities",
  "Parametric Equations",
  "Differentiation (Further)",
  "Numerical Methods",
  "Integration (Further)",
  "Vectors (3D)",
  "Regression & Correlation",
  "Normal Distribution",
  "Moments",
  "Projectiles",
  "Application of Forces",
  "Further Kinematics",
];

export const ALL_TOPICS = [...TOPICS_YEAR1, ...TOPICS_YEAR2];

// HOW TO ADD QUESTIONS
// 1. Upload your question image to public/a-level/  (e.g. public/a-level/q001-q.png)
// 2. Upload your answer image to public/a-level/    (e.g. public/a-level/q001-a.png)
// 3. Add an entry to the array below — topic must match a value from TOPICS_YEAR1 or TOPICS_YEAR2.
//    Set examBoards: [] to make the question appear for all boards.

export const aLevelQuestions: ALevelQuestion[] = [
  {
    id: "q001",
    topic: "Differentiation",
    year: 1,
    examBoards: ["Edexcel"],
    questionImage: "/a-level/q001-q.png",
    answerImage: "/a-level/q001-a.png",
  },
  // {
  //   id: "q002",
  //   topic: "Differentiation",
  //   year: 1,
  //   examBoards: ["AQA", "Edexcel"],
  //   questionImage: "/a-level/q002-q.png",
  //   answerImage: "/a-level/q002-a.png",
  // },
  // {
  //   id: "q003",
  //   topic: "Integration",
  //   year: 1,
  //   examBoards: ["AQA", "Edexcel", "OCR A"],
  //   questionImage: "/a-level/q003-q.png",
  //   answerImage: "/a-level/q003-a.png",
  // },
  // {
  //   id: "q004",
  //   topic: "Trigonometry",
  //   year: 1,
  //   examBoards: [],
  //   questionImage: "/a-level/q004-q.png",
  //   answerImage: "/a-level/q004-a.png",
  // },
  // {
  //   id: "q005",
  //   topic: "Normal Distribution",
  //   year: 2,
  //   examBoards: [],
  //   questionImage: "/a-level/q005-q.png",
  //   answerImage: "/a-level/q005-a.png",
  // },
];
