console.log("testing")

//* Function

/* 

function functionName( optional parameters ) {
  code to be executed

  return some value (optional)
}


functionName( optional arguments )

*/

function greetSomeone( name, lastName ) {
  // let name = ???

  if (!lastName) {
    console.log(`Hello ${name}!`)
  } else {
    console.log(`Hello ${name} ${lastName}`)
  }

}

greetSomeone( "Bob", "Sponge", 1000 )
greetSomeone( "Patrick", "Starfish" )
greetSomeone( "Rocio" )



function addTwoNumbers(num1, num2) {

  let total = num1 + num2
  console.log(total)

  return total

}

let total1 = addTwoNumbers(10, 20) // 30
let total2 = addTwoNumbers(35, 86) // 121

console.log(total1)
console.log(total2)

let finalTotal = addTwoNumbers(total1, total2)
console.log(finalTotal)



let staff1 = "rocio"
let staff2 = "zeynep"
let staff3 = "juliette"

function capitalize(string) {
  let firstLetterUp = string[0].toUpperCase()
  let restOfString = string.slice(1)
  let stringCap = firstLetterUp + restOfString

  return stringCap
}

let staff1Cap = capitalize(staff1)
let staff2Cap = capitalize(staff2)
let staff3Cap = capitalize(staff3)

console.log(`Our amazing staff is comprised by: ${staff1Cap}, ${staff2Cap} and ${staff3Cap}`)



console.log(`Our amazing staff is comprised by: ${capitalize(staff1)}, ${capitalize(staff2)} and ${capitalize(staff3)}`)



//* Types of functions

function functionDeclaration() {
  // ...
}

const functionExpression = function() {
  // ...
}

const arrowFunction = () => {
  // ...
}


functionDeclaration()
functionExpression()
arrowFunction()




//* ARRAYS


let someArray = ["hello", 200, true, ["bob", "patrick"], {name: "bob"}, function() {/* ... */}]

console.log(someArray[3][0][0])

console.log(someArray)


let countries = ["Germany", "Spain", "Cameroon", "Chile", "Japan", "Canada"]

console.log(countries.length)

console.log(countries[1])

// first char of the first country?
console.log(countries[0][0])

// first char of the last country
console.log(countries[countries.length - 1][0])

// last char of the last country
let lastCountry = countries[countries.length - 1]
console.log(lastCountry)
let lastCharLastCountry = lastCountry[lastCountry.length - 1]
console.log(lastCharLastCountry)


//* methods


console.log(countries.slice(0, 2))

console.log(countries.includes("Chile")) // true
console.log(countries.indexOf("Chile")) // 3

//* Mutability


let someString = "hello"

console.log(someString[0])

someString[0] = "H" // I have no idea how to process this
// Strings are inmutable data

console.log(someString) // "Hello"


const friends = ["Ross", "Monica", "Chandler", "Rachel", "Joey", "Phoebe"]

console.log(friends[0])

friends[0] = "Mike"
console.log(friends)

friends[0] = "Gunther"
console.log(friends)



let firstTwoFriends = friends.slice(0, 2) // creates a copy
console.log(firstTwoFriends)
console.log(friends)


// some methods that actually mutate the original data

let removedElement = friends.pop()
console.log(removedElement)
console.log(friends)

friends.push("Janice")
console.log(friends)


//* splice()

friends.splice(2, 1, "Robert", "Emily")
console.log(friends)


//* Group Activity:

// * let's create a function that takes an array of names and a letter
// * And checks HOW MANY NAMES start with the letter provided
// * if the array is empty it should return "No names here!"

// for example ["anna", "joel", "alexa", "bob"], "a" => 2
// for example ["anna", "joel", "alexa", "bob"], "b" => 1
// for example ["anna", "joel", "alexa", "bob"], "x" => 0

function nameCount(namesArr, letter) {
  // console.log(namesArr, letter)

  // implement guard clauses or controls
  if (namesArr.length === 0) {
    return "No names here!"
  }
  

  let count = 0;

  // loop to go though the array (start from 0 until the length of the array)
  for (let i = 0; i < namesArr.length; i++) {
    // store each word into an individual variable for analysis
    let eachName = namesArr[i]
    // conditional to check the first letter
    if (eachName[0] === letter) {
      // console.log(eachName)
      count++
    }

  }

  // console.log(count)
  return count

  

}

let exampleArr = ["anna", "joel", "alexa", "bob"]
console.log( nameCount(exampleArr, "a") ) // 2
console.log( nameCount(exampleArr, "b") ) // 1
console.log( nameCount(exampleArr, "x") ) // 0
console.log( nameCount([], "x") ) // 0