// const student = {
//     name: "John",
//     age: 25,
//     location: {
//         city: "Hanoi",
//         country: "Vietnam"
//     },
//     contact: {
//         email: "john@example.co",
//         phone: "0123456789"
//     },
//     job: {
//         title: "Developer",
//         company: "Tech Corp"
//     }
// }

displayStudentInfo({ name: "Anna", age: 30, location: { city: "Da Nang", country: "Vietnam" } })

function displayStudentInfo (student) {
    const name = student.name;
    const age = student.age ;
    const city = student.location.city;
    const country = student.location.country;
    const mail = student.contact?.email || "uknown";
    const phone = student.contact?.phone || "uknown";
    const title = student.job?.title || "uknown";
    const company = student.job?.company || "uknown";
    console.log(`${name} is ${age} years old, lives in ${city}, ${country}, works as ${title} at ${company}, can be contacted at ${phone}, and email at ${mail}.`);
}

displayStudentInfo (student);
