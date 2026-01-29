const data=[1,2,3]

const dataUpdate=[]

for(let s=0;s<data.length;s++){

  dataUpdate.push(data[s])

}



dataUpdate[0]=99

// console.log(data)
// console.log(dataUpdate)

//now there are no reference between 1st and 2nd array


//option 2 spread oparation (advance)


const a=[1,2,3]

const b=[...a]


b[0]=99



//option 3 .slice() method


const x=[1,2,3]

const y=x.slice() // we know if we start 0 index inside .slice method it will slice full array 
//if we give minus value it will slice from the last 
//if we don't define value inside .slice() method slice method slice full array
//other wise normal we know

y[0]=99


// console.log(x)
// console.log(y)
// console.log(x)

// we can use .concat trick to avoid reference issue


const p=[1,2,3]
const blackQ=[]
const q=p.concat(blackQ)


q[0]=99

// console.log(p)
// console.log(q)

// console.log(p)


//there are no issues 



//we can use for of loop for creating a new array 

const numbers=[1,2,3]

const numbersNew=[]

for(const n of numbers){

  numbersNew.push(n)
}






numbersNew[0]=99

console.log(numbers)
console.log(numbersNew)


//there are no issue i think thats enought for avoiding reference issue an array






