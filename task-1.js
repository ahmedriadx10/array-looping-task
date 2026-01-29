// //JS array looping task 1


// const colors=['red','blue','green','yellow','orange']

// const reverseColors=[]

// let count=colors.length-1

// while(count>=0){

//   reverseColors.push(colors[count])
//   count--

// }

// console.log(reverseColors)


// //using reverse method

// const colors2=['red','blue','green','yellow','orange']

// const ultaColors=colors2.reverse()

// console.log(colors2)


// const colors3=['red','blue','green','yellow','orange']


// const reverseColors3=[]

// for(const x of colors3){

//   reverseColors3.unshift(x)

// }


// console.log(reverseColors3)



//using for loop
// 
// 
// const colors4=['red','blue','green','yellow','orange']
// 
// const reverseColors4=[]
// 
// for(let i=0;i<colors4.length;i++){
// 
  // reverseColors4.unshift(colors4[i])
// 
// 
// }
// 
// console.log(reverseColors4)


//usign reverse index technique


const colors5=['red','blue','green','yellow','orange']
const reverseColors5=[]

for(let i=colors5.length-1;i>=0;i--){

  reverseColors5.push(colors5[i])
}


console.log(reverseColors5)
