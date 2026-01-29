

//get the even numbers from given array

const numbers=[12,98,5,41,23,78,46]

const evenNums=[]


for(const x of numbers){

  if(x%2===0){
    evenNums.push(x)
  }
}

console.log(evenNums)



//using for loop 
const numbers2=[12,98,5,41,23,78,46]

const evenNums2=[]


for(const sep of numbers2){

  if(sep%2===0){
    evenNums2.push(sep)
  }
}

console.log(evenNums2)


//using while loop

const numbers3=[12,98,5,41,23,78,46]
const evenNums3=[]

let count=0

while(count<numbers3.length){

  if(numbers3[count]%2===0){

    evenNums3.push(numbers3[count])

  }

  count++

}


console.log(evenNums3)



//using for loop

const numbers4=[12,98,5,41,23,78,46]

const evenNums4=[


]



for(let s=0;s<numbers4.length;s++){

  if(numbers4[s]%2===0){
    evenNums4.push(numbers4[s])
  }
}

console.log(evenNums4)