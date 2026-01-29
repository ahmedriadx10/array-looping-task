const statement='I am a hard working person'

const revWordStatement=[]

const x=statement.split(' ')



for(const r of x){

  revWordStatement.unshift(r)


}

const revWord=revWordStatement.join(' ')



//usign reverse method



const statement2='I am a hard working person'


const splitStatement2=statement2.split(' ')

splitStatement2.reverse()

const revWords2=splitStatement2.join(' ')

console.log(revWords2)


//we can reverse the statement using for and while loop those will be more crtical than simple method


//usign reverse string tecnique


const statement3='I am a hard working person'

const splitStatement3=statement3.split(' ')

const wordsRev=[]

for(let i=splitStatement3.length-1;i>=0;i--){

wordsRev.push(splitStatement3[i])

}

const finalRevWords=wordsRev.join(' ')

console.log(finalRevWords)


//we can also made it usign while loop 



const statement4='I am a hard working person'

const splitStatement4=statement4.split(' ')

const revwordInArray=[]
let s=splitStatement4.length-1

while(s>=0){

revwordInArray.push(splitStatement4[s])
s--
}


const revWords4=revwordInArray.join(' ')

console.log(revWords4)


//we can made it many different way but i think thats enough...

//problem solved


