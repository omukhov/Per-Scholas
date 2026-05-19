// The provided course information.
const CourseInfo = {
  id: 451,
  name: "Introduction to JavaScript"
};

// The provided assignment group.
const AssignmentGroup = {
  id: 12345,
  name: "Fundamentals of JavaScript",
  course_id: 451,
  group_weight: 25,
  assignments: [
    {
      id: 1,
      name: "Declare a Variable",
      due_at: "2023-01-25",
      points_possible: 50
    },
    {
      id: 2,
      name: "Write a Function",
      due_at: "2023-02-27",
      points_possible: 150
    },
    {
      id: 3,
      name: "Code the World",
      due_at: "3156-11-15",
      points_possible: 500
    }
  ]
};

// The provided learner submission data.
const LearnerSubmissions = [
  {
    learner_id: 125,
    assignment_id: 1,
    submission: {
      submitted_at: "2023-01-25",
      score: 47
    }
  },
  {
    learner_id: 125,
    assignment_id: 2,
    submission: {
      submitted_at: "2023-02-12",
      score: 150
    }
  },
  {
    learner_id: 125,
    assignment_id: 3,
    submission: {
      submitted_at: "2023-01-25",
      score: 400
    }
  },
  {
    learner_id: 132,
    assignment_id: 1,
    submission: {
      submitted_at: "2023-01-24",
      score: 39
    }
  },
  {
    learner_id: 132,
    assignment_id: 2,
    submission: {
      submitted_at: "2023-03-07",
      score: 140
    }
  }
];

// get All data
function getLearnerData(course, ag, submissions) {
    const assignments = [];
    const learners = [];

    // checking if course id == AssignmentGroup course_id
    // it's not neccessary right now, but if we will be have more courses, it will be important
    if (course.id === ag.course_id) {

        // fill my array from assignments inside AssignmentGroup object
        ag.assignments.forEach(element => {
            assignments.push(element)
        });

        // get unique learners by id, it's need for loop
        // how many times we need fill our data
        const uniqueLearners = getUniqueLearners(submissions);
        
        // foreach for every unique learners
        uniqueLearners.forEach(uniqueId => {
            // Try catch construction for catching divide by 0
            try {
                // Get most need data from objects (scores, average, course names)
                // and after create learner object
                const scores = getAllByOneLearner(assignments, submissions, uniqueId).scores;
                const average = getAllByOneLearner(assignments, submissions, uniqueId).average;
                const courseNames = getAllByOneLearner(assignments, submissions, uniqueId).courseNames;
                const learner = createObjectLearner(scores, average, uniqueId, courseNames);
                learners.push(learner);
            } catch (error) {
                console.error("An error occurred:", error.message);
            }
        })

        return learners;
    }

    return learners;
}

// Function for create object learner
function createObjectLearner(scores, average, learner_id, courseNames) {

    // First 2 static keys object
    const obj = {
        id: learner_id,
        avg: average.toFixed(2),
    }

    // dynamic keys fill
    // course name and his percent
    scores.forEach((score, index) => 
        obj[courseNames[index]] = score.toFixed(2))

    return obj
}  

// function for getting unique learners by id
const getUniqueLearners = (submissions) => 
     submissions.reduce((acc, current) => {
        // condition check if acc array have id
        // if not return -1, and go another iteration of loop
        // [] it's initial value
        if (acc.indexOf(current.learner_id) === -1) {
            acc.push(current.learner_id);
        }
        return acc;
    }, []);

// Function for getting all data by one learner
function getAllByOneLearner(assignments, learners, learner_id) {
    // get subbmissions belong only one learner by his id
    const learnerSubmissions = learners.filter(learner => learner.learner_id === learner_id);
    const scores = [];
    const courseNames = [];
    let averageSum = 0;
    let sumScores = 0;

    // loop for every submisson one learner
    learnerSubmissions.forEach((submission, index) => {
        // checking if submission assignment_id === assignments id
        if (submission.assignment_id === assignments[index].id) {

            // get score
            let score = submission.submission.score;
            // get possible points
            let points_possible = assignments[index].points_possible;

            // checking is late submitted date
            if (isLate(submission.submission.submitted_at, assignments[index].due_at)) {
                // if yes we substract 10% from possible points
                score = score - (points_possible * 0.1);
            } else {
                // if not we are counting average
                // if submitted date is late, we are not add this score for average
                sumScores += score;
                averageSum += points_possible;
            }

            // checking if possible points === 0
            if (points_possible === 0) {
              throw new Error("Сannot be divided by 0"); 
            }

            // fill array scores
            scores.push(
                score / points_possible
            );

            // fill array course names
            courseNames.push(assignments[index].name);
        }
    });

    // checking if average sum or sum scores === 0
    if (averageSum === 0 || sumScores === 0) {
      throw new Error("Сannot be divided by 0"); 
    }

    // get average
    const average = sumScores /  averageSum;

    // return 3 value from objects
    return { scores, average, courseNames };
}

// function for checking submitted date is late or not
const isLate = (submitted_at, due_at) => 
    submitted_at > due_at ? true : false;


// Expected result, but if submitted date is late, this function add score for average
// I have not idea where i should put switch or break/continue,
// I am sorry

// function getLearnerData(course, ag, submissions) {
//   // here, we would process this data to achieve the desired result.
//   const result = [
//     {
//       id: 125,
//       avg: 0.985, // (47 + 150) / (50 + 150)
//       1: 0.94, // 47 / 50
//       2: 1.0 // 150 / 150
//     },
//     {
//       id: 132,
//       avg: 0.82, // (39 + 125) / (50 + 150)
//       1: 0.78, // 39 / 50
//       2: 0.833 // late: (140 - 15) / 150
//     }
//   ];

//   return result;
// }

const result = getLearnerData(CourseInfo, AssignmentGroup, LearnerSubmissions);
console.log(result);
