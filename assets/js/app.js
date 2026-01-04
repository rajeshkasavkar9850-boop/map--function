const cl = console.log;

// let num = [10,20,30,40,50,60,70,80,90,100];


//--------------forEach function---------------//


// let doubleNum=[];
// num.forEach(function(params){
//   //cl(params *2);

// doubleNum.push(params * 2);
// })

// cl(doubleNum);


//-------------for in loop--------------//

// let doubleNum = [];
// for(const key in num){
//  // cl(key);   // obtain for index number

//  let dblNo = num[key]*2;
// // cl(dblNo);

//   doubleNum.push(dblNo);
// }

//  cl(doubleNum);


//------------------for of loop--------------//

// let num = [10,20,30,40,50,60,70,80,90,100];
// let newArray=[];
// for(const key of num){
//  // cl(key *2);               // takes a array no.

//  newArray.push(key*2);
// }

// cl(newArray);

//forEach >> 
// can not return
// can not create a new array automatically

//map>>  we have a given  new a array
//applying same functionality on every element of the given array


 //let num = [10,20,30,40,50,60,70,80,90,100];

// let newArray = num.map(function(params){
//       return params * 2;
// });

// cl(newArray);


// let newArray = num.map(params=>params*2)

// cl(newArray);



//---------------square root---------------//

//let num = [10,20,36,40,50,64,70,80,90,100];

// let sqrArray = [];
// num.forEach((params)=>{
//     let sqr = +Math.sqrt(params).toFixed(2);
//       //cl(sqr);

//     sqrArray.push(sqr);
// });

// cl(sqrArray);


// let result = num.map((params)=>{
//     return Math.sqrt(params).toFixed(2);
// });
// cl(result);



// let companies = [
//   { name: "Company One",   id: 1, category: "Finance",    start: 1981, end: 2003 },
//   { name: "Company Two",   id: 2, category: "Retail",     start: 1992, end: 2008 },
//   { name: "Company Three", id: 3, category: "Auto",       start: 1999, end: 2007 },
//   { name: "Company Four",  id: 4, category: "Retail",     start: 1989, end: 2010 },
//   { name: "Company Five",  id: 5, category: "Technology", start: 2009, end: 2014 },
//   { name: "Company Six",   id: 6, category: "Finance",    start: 1987, end: 2010 },
//   { name: "Company Seven", id: 7, category: "Auto",       start: 1986, end: 1996 },
//   { name: "Company Eight", id: 8, category: "Technology", start: 2011, end: 2016 },
//   { name: "Company Nine",  id: 9, category: "Retail",     start: 1981, end: 1989 }
// ];

// create a array name of the company name
//["company1","company2",.....]
// let newArray =[];
// for(let i=0; i< companies.length; i++){
//    // cl(companies[i].name);
//     newArray.push(companies[i].name);
// };
// cl(newArray);

// let result = [];
// companies.forEach((params)=>{
//    // cl(params);
//   //cl(params.name);
//  result.push(params.name);

// });
// cl(result);

// let result1 = companies.map((params)=>{
//   return params.name;
// });
// cl(result1);


// let result1 = companies.map(params =>params.name);
// cl(result1);



// let resultR = companies.map((params)=>{
//   return `${params.name} (${params.start} - ${params.end})`;
// });
// cl(resultR);


// let companies = [
//   { name: "Company One",   id: 1, category: "Finance",    start: 1981, end: 2003 },
//   { name: "Company Two",   id: 2, category: "Retail",     start: 1992, end: 2008 },
//   { name: "Company Three", id: 3, category: "Auto",       start: 1999, end: 2007 },
//   { name: "Company Four",  id: 4, category: "Retail",     start: 1989, end: 2010 },
//   { name: "Company Five",  id: 5, category: "Technology", start: 2009, end: 2014 },
//   { name: "Company Six",   id: 6, category: "Finance",    start: 1987, end: 2010 },
//   { name: "Company Seven", id: 7, category: "Auto",       start: 1986, end: 1996 },
//   { name: "Company Eight", id: 8, category: "Technology", start: 2011, end: 2016 },
//   { name: "Company Nine",  id: 9, category: "Retail",     start: 1981, end: 1989 }
// ];


// ["company one (1981 - 2003)","company two (1992 - 2008)",.....]
// let result = [];
// for(let i = 0; i<companies.length;  i++){
// let arrayR = `${companies[i].name} (${companies[i].start} - ${companies[i].end})`;
//   //cl(arrayR);
//   result.push(arrayR);
// };
// cl(result);


// let result = [];
// companies.forEach(function(params){
//   //cl(params);
//  // cl(`${params.name} (${params.start} - ${params.end})`);
//   result.push(`${params.name} (${params.start} - ${params.end})`);
// });
// cl(result);

// let resultR = companies.map((params)=>{
//   return `${params.name} (${params.start} - ${params.end})`;
// });
// cl(resultR);


// let resultR = companies.map(params=>`${params.name} (${params.start} - ${params.end})`
// );
// cl(resultR);


// let companies = [
//   { name: "Company One",   id: 1, category: "Finance",    start: 1981, end: 2003 },
//   { name: "Company Two",   id: 2, category: "Retail",     start: 1992, end: 2008 },
//   { name: "Company Three", id: 3, category: "Auto",       start: 1999, end: 2007 },
//   { name: "Company Four",  id: 4, category: "Retail",     start: 1989, end: 2010 },
//   { name: "Company Five",  id: 5, category: "Technology", start: 2009, end: 2014 },
//   { name: "Company Six",   id: 6, category: "Finance",    start: 1987, end: 2010 },
//   { name: "Company Seven", id: 7, category: "Auto",       start: 1986, end: 1996 },
//   { name: "Company Eight", id: 8, category: "Technology", start: 2011, end: 2016 },
//   { name: "Company Nine",  id: 9, category: "Retail",     start: 1981, end: 1989 }
// ];

// ["company one - finance","company two - Retail",.....]

// let result =[];
// for( let i = 0;i < companies.length; i++){
//   let arrayR =`${companies[i].name} - ${companies[i].category}`;
//   //cl(arrayR);
//   result.push(arrayR);
// }
// cl(result);


// let result =[];
// companies.forEach(function(params){
//  // cl(params);
// // cl(`${params.name} - ${params.category}`);
//  result.push(`${params.name} - ${params.category}`);
// });
// cl(result);


// let resultF =[];
// companies.forEach(function(params){
//  resultF.push(`${params.name} - ${params.category}`);
// });
// cl(resultF);


// let resultM = companies.map((params)=>{
//   return `${params.name} - ${params.category}`;
// });
// cl(resultM);


// let resultM = companies.map(params=>`${params.name} - ${params.category}`);
// cl(resultM);


// let companies = [
//   { name: "Company One",   id: 1, category: "Finance",    start: 1981, end: 2003 },
//   { name: "Company Two",   id: 2, category: "Retail",     start: 1992, end: 2008 },
//   { name: "Company Three", id: 3, category: "Auto",       start: 1999, end: 2007 },
//   { name: "Company Four",  id: 4, category: "Retail",     start: 1989, end: 2010 },
//   { name: "Company Five",  id: 5, category: "Technology", start: 2009, end: 2014 },
//   { name: "Company Six",   id: 6, category: "Finance",    start: 1987, end: 2010 },
//   { name: "Company Seven", id: 7, category: "Auto",       start: 1986, end: 1996 },
//   { name: "Company Eight", id: 8, category: "Technology", start: 2011, end: 2016 },
//   { name: "Company Nine",  id: 9, category: "Retail",     start: 1981, end: 1989 }
// ];

// ["company one - 22 years","company two - 16 years",.....]
//  let result = [];
// for(let i = 0; i < companies.length; i++){
//    result.push(`${companies[i].name} - ${companies[i].end - companies[i].start} years`)
// }
// cl(result);

// let resultF = [];
// companies.forEach((params)=>{
//   resultF.push(`${params.name} - ${params.end - params.start} years`)
// });
// cl(resultF);


// let resultM = companies.map((params)=>`${params.name} - ${params.end - params.start} years`);
// cl(resultM);


// let companies = [
//   { name: "Company One",   id: 1, category: "Finance",    start: 1981, end: 2003 },
//   { name: "Company Two",   id: 2, category: "Retail",     start: 1992, end: 2008 },
//   { name: "Company Three", id: 3, category: "Auto",       start: 1999, end: 2007 },
//   { name: "Company Four",  id: 4, category: "Retail",     start: 1989, end: 2010 },
//   { name: "Company Five",  id: 5, category: "Technology", start: 2009, end: 2014 },
//   { name: "Company Six",   id: 6, category: "Finance",    start: 1987, end: 2010 },
//   { name: "Company Seven", id: 7, category: "Auto",       start: 1986, end: 1996 },
//   { name: "Company Eight", id: 8, category: "Technology", start: 2011, end: 2016 },
//   { name: "Company Nine",  id: 9, category: "Retail",     start: 1981, end: 1989 }
// ];


// find object
// {compName : company one, lifeSpan : 1991 - 2003,......}


// let result =[];
// for(let i = 0; i < companies.length; i++){
//   let obj ={
//     compName : companies[i].name,
//     lifeSpan : `${companies[i].start} - ${companies[i].end}`
//   }
//   result.push(obj);
// };
// cl(result);

// let resultF =[];
// companies.forEach((params)=>{
//   let obj={
//     compName : params.name,
//     lifeSpan : `${params.start} - ${params.end}`
//   };
//   resultF.push(obj);
// });
// cl(resultF);

// let resultM = companies.map((params) =>{
//   return {
//     compName : params.name,
//     lifeSpan : `${params.start} - ${params.end}`
//   }
// });
// cl(resultM);




// let companies = [
//   { name: "Company One",   id: 1, category: "Finance",    start: 1981, end: 2003 },
//   { name: "Company Two",   id: 2, category: "Retail",     start: 1992, end: 2008 },
//   { name: "Company Three", id: 3, category: "Auto",       start: 1999, end: 2007 },
//   { name: "Company Four",  id: 4, category: "Retail",     start: 1989, end: 2010 },
//   { name: "Company Five",  id: 5, category: "Technology", start: 2009, end: 2014 },
//   { name: "Company Six",   id: 6, category: "Finance",    start: 1987, end: 2010 },
//   { name: "Company Seven", id: 7, category: "Auto",       start: 1986, end: 1996 },
//   { name: "Company Eight", id: 8, category: "Technology", start: 2011, end: 2016 },
//   { name: "Company Nine",  id: 9, category: "Retail",     start: 1981, end: 1989 }
// ];

// by object >> [
//                 {name: "company one", age:'22'}
//                  {name:'company two', age: 16}
//                 ]


// let result=[];
// for(let i = 0; i < companies.length; i++){
//    result.push({
//     compName:companies[i].name,
//     compAge : `${companies[i].end - companies[i].start}`
//    });
// };
// cl(result);

// let resultF = [];
// companies.forEach((params)=>{
//   resultF.push({
//     compName: params.name,
//     compAge : `${params.end - params.start}`
//   });
// });
// cl(resultF);

// let resultM = companies.map((params)=>{
//   return{
//      compName:params.name,
//      compAge :`${params.end - params.start}`
//   };
// });

// cl(resultM);



// let companies = [
//   { name: "Company One",   id: 1, category: "Finance",    start: 1981, end: 2003 },
//   { name: "Company Two",   id: 2, category: "Retail",     start: 1992, end: 2008 },
//   { name: "Company Three", id: 3, category: "Auto",       start: 1999, end: 2007 },
//   { name: "Company Four",  id: 4, category: "Retail",     start: 1989, end: 2010 },
//   { name: "Company Five",  id: 5, category: "Technology", start: 2009, end: 2014 },
//   { name: "Company Six",   id: 6, category: "Finance",    start: 1987, end: 2010 },
//   { name: "Company Seven", id: 7, category: "Auto",       start: 1986, end: 1996 },
//   { name: "Company Eight", id: 8, category: "Technology", start: 2011, end: 2016 },
//   { name: "Company Nine",  id: 9, category: "Retail",     start: 1981, end: 1989 }
// ];

// [
//   {
//     compName:"company one",
//     details: `The name of company is company one, category is finance and its run for 22 years`
//   }
// ]


// let result =[];
// for(let i = 0; i < companies.length; i++){
//   result.push({
//     compName:companies[i].name,
//     details : `The name of company is ${companies[i].name},category is ${companies[i].category} and run for ${companies[i].end - companies[i].start} years `
//   });
// };
// cl(result);

// let resultF=[];
// companies.forEach((params)=>{
//   resultF.push({
//      compName:params.name,
//     details : `The name of company is ${params.name},category is ${params.category} and run for ${params.end - params.start} years `
//   });
// });
// cl(resultF);

// let resultM = companies.map((params)=>{
//   return{
//          compName:params.name,
//     details : `The name of company is ${params.name},category is ${params.category} and run for ${params.end - params.start} years `
//   };
// });
// cl(resultM);



let companies = [
  { name: "Company One",   id: 1, category: "Finance",    start: 1981, end: 2003 },
  { name: "Company Two",   id: 2, category: "Retail",     start: 1992, end: 2008 },
  { name: "Company Three", id: 3, category: "Auto",       start: 1999, end: 2007 },
  { name: "Company Four",  id: 4, category: "Retail",     start: 1989, end: 2010 },
  { name: "Company Five",  id: 5, category: "Technology", start: 2009, end: 2014 },
  { name: "Company Six",   id: 6, category: "Finance",    start: 1987, end: 2010 },
  { name: "Company Seven", id: 7, category: "Auto",       start: 1986, end: 1996 },
  { name: "Company Eight", id: 8, category: "Technology", start: 2011, end: 2016 },
  { name: "Company Nine",  id: 9, category: "Retail",     start: 1981, end: 1989 }
];

// [
//   {
//     compName:'company one',
//     lifeSpan:1981 - 2003,
//     duration : `run for 22 years`,
//     category :`The category is finance`
//   }
// ]


let result = [];
for(let i = 0; i < companies.length; i++){
  result.push({
    compName: companies[i].name,
    lifeSpan:`${companies[i].start} - ${companies[i].end}`,
    duration: `run for ${companies[i].end - companies[i].start}`,
    category:`The category is ${companies[i].category}`
  });
};
cl(result);


let resultF =[];
companies.forEach((params)=>{
   resultF.push({
       compName: params.name,
    lifeSpan:`${params.start} - ${params.end}`,
    duration: `run for ${params.end - params.start}`,
    category:`The category is ${params.category}`
   })
});
cl(resultF);

let resultM = companies.map((params)=>{
  return {
    compName: params.name,
    lifeSpan:`${params.start} - ${params.end}`,
    duration: `run for ${params.end - params.start}`,
    category:`The category is ${params.category}`
  }
});
cl(resultM);
