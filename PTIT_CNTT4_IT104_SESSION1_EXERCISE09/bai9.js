const student = {
    name: "Dev",
    age: 20,
    listMonhoc: [
        { subject: "Math", score: 9},
        { subject: "English", score: 7.5},
        { subject: "Physics", score: 6},
        { subject: "English", score: 8.5},
    ]
}

function getStudentSUmmary (student) {
    const name = student.name;
    const age = student.age;
    const subjects = student.listMonhoc;

    const totalScore = subjects.reduce((sum, subj) => sum + subj.score, 0);
    const averageScore = (totalScore / subjects.length).toFixed(2);

    let notification;
    if (averageScore >= 8.5) {
        notification = "Học sinh giỏi";
    } else if (averageScore >=7) {
        notification = "Học sinh khá";
    } else if (averageScore >=5) {
        notification = "Học sinh trung bình"
    } else  {
        notification = "Học sinh yếu "
    }

    const sortedSortSubj = [...subjects].sort((a,b) => b.score - a.score);
    const bestSubj = sortedSortSubj[0];
    const weakesSubj = sortedSortSubj[sortedSortSubj.length -1];
    console.log(`${name} is ${age} years old`);
    console.log(`Average score: ${averageScore} -> ${notification}`);
    console.log(`Best subject: ${bestSubj.subject} (${bestSubj.score})`);
    console.log (`Weakest subject: ${weakesSubj.subject} (${weakesSubj.score})`); 
}

getStudentSUmmary(student);