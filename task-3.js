
const words=['Tom','Tim','Tin','Tik']

let concatinateWords=''

for(const w of words){

  concatinateWords=concatinateWords.concat(w,' ')

}

concatinateWords=concatinateWords.trim()




console.log(concatinateWords)



let concatinatSample=''

for(const x of words){

concatinatSample=concatinatSample+x+' '

}


concatinatSample=concatinatSample.trim()


console.log(concatinatSample)




//without loop shortcut


const myConcatWords=words.join(' ')

console.log(myConcatWords)

