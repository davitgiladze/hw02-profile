// this program displays personal card

// constant information
const userName = "Davit"
const city = "Tbilisi"

// changeable info
let age = 27
let completedLessons = 4

// Boolean 
const isLearningJavaScript = true 

//update completed lessons 

completedLessons = completedLessons + 1 

// display profile card
console.log(`
 ----profile card----
 Name: ${userName} 
 Age: ${age}
 City: ${city}
 Completed lessons: ${completedLessons}
 Learning JavaScript: ${isLearningJavaScript}
  --------------------
 `)

 //Display variable types 
 console.log(typeof userName)
 console.log(typeof age)
 console.log(typeof isLearningJavaScript)