const students = [
    { name : "Abdul Ahad",marks : "33%",class : "3rd",address : "Mumbai"},
    { name : "Shifa bee",marks : "49%",class : "4t",address : "Kurla"},
    { name : "Amreen Samad",marks : "40%",class : "10th",address : "Mumbai"},
    { name : "Samad Shaikh",marks : "70%",class : "10th",address : "Chembur"},
    { name : "Rabiya Bee",marks : "98%",class : "3rd",address : "Mumbai"},
    { name : "Hajra bee",marks : "36%",class : "3rd",address : "Kurla"},
    { name : "Abdul Rauf",marks : "92%",class : "5th",address : "Mumbai"},
    { name : "Shaheen Musa",marks : "77%",class : "6th",address : "Chembur"},
    { name : "Sharfun Nisa",marks : "67%",class : "11th",address : "Kurla"},
    { name : "Razzak Hamza",marks : "89%",class : "6th",address : "Kurla"},
]

// console.log(students);


function renderData(data) {
    const div = document.getElementById('container');

    const card = data.map(students => {
        return `
        <div class = "card">
        <h3>${students.name}</h3>
        <h3>${students.marks}</h3>
        <h3>${students.class}</h3>
        <h3>${students.address}</h3>
        </div>
        `;
    });

    div.innerHTML = card.join("");
}

renderData(students);

const btn = document.getElementById("searchBtn");

btn.addEventListener("click", handleSearch);

const searchBtn = document.getElementById("searchBtn");

function handleSearch() {
  const value = document.getElementById("search").value.toLowerCase();

  const filtered = students.filter(student =>
    (student.name || "").toLowerCase().includes(value)
  );

  renderData(filtered);
}

searchBtn.addEventListener("click", handleSearch);















//learning from tutedude video lec
// const students = [
//     {id : "01", Name: "Rohan Khanna", sports: "Cricket"},
//     {id : "02", Name: "Shifa Bee", sports: "sew"},
//     {id : "03", Name: "Samad Shaikh", sports: "drive"},
//     {id : "04", Name: "Rabiya Abbas", sports: "cook"},
//     {id : "05", Name: "Amreen Khan", sports: "crochet"},
// ]

// // const filterRes = students.filter((data) => {
// //     return data.id % 2 !== 0
// // })

// // console.log(filterRes);


// // const newArr = [];
// //     for(let i = 0; i<students.length ; i++){
// //         if(students[i].id % 2 == 0){
// //             newArr.push(students[i])
// //         }
// //     };
// // console.log(newArr);


// //Map

// const newArr = students
// .filter((curval) => curval.sports === 'Cricket')
// .map((data) => {
//     return `<li>${data.Name}</li>`})
    

// const div = document.getElementById('container');
// div.innerHTML = `<ul> ${newArr.join(' ')} </ul>`
// console.log(newArr);




// //array
// const ourArray=[1,2,3,4,5,6];
// // console.log(ourArray);

// // //Map

// const mapNewArr = ourArray.map((data) => {
//     return data + 50;
// });
// // console.log(mapNewArr);



// // filter

// const filterNewArr = ourArray.filter((data)=> data < 4 )
// console.log(filterNewArr);

// //find

// const newA = ourArray.find((data) => data < 4)
// console.log("find",newA);

// //reduce()

// const newAr = ourArray.reduce((accumulatorValue, currentValue) => {
// return accumulatorValue + currentValue
// },0
// )
// console.log(newAr);


// const cartItems = [
//     {
//         itemName : 'apple',
//         price : 30,
//         qty: 1
//     },
//      {
//         itemName : 'banana',
//         price : 20,
//         qty: 2
//     },
//      {
//         itemName : 'mango',
//         price : 60,
//         qty: 6
//     },
// ]

// const totalPrice = cartItems.reduce((accValue,curValue) => {
//     return accValue + curValue.price * curValue.qty
// }, 0)
// console.log(totalPrice);


// // console.log(cartItems);