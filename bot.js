console.log("Hi there!")
console.log("I am excited to talk to you")
let bot 
bot = "teacherBot"
console.log(bot)
let botLocation = "the universe "
console.log("Allow me to introduce myself")
let botIntroduction = "My name is " + bot + "." 
console.log(botIntroduction)
let botLocationSentence = "I live in "  + botLocation + "."
console.log(botLocationSentence)
bot = "professorBot" 
console.log(bot)
let nicknameIndrodution = "My nickname is " + bot + "."
//it will print: My nickname is professorBot . 
console.log(nicknameIndrodution) 
bot = "awesomeTeacherBot" 
let newNicknameGreeting = "I love my nickname but I wish people would call me " + bot + "."
console.log(newNicknameGreeting)
let favoriteSubject = "Computer Science"
let favoriteSubjectSentence = "My favorite subject is " + favoriteSubject + "." 
console.log(favoriteSubjectSentence)
console.log("Well, it was nice to talk to you. Have a nice day!")
// --- template literals ---
 botIntroduction = `My name is ${bot}. ` 
 console.log(botIntroduction)
 botLocationSentence = ` I live in ${botLocation}. `
console.log(botLocationSentence)
nicknameIntroduction = `My nickname is ${bot} .`
console.log(nicknameIndrodution)
newNicknameGreeting = `I love my nickname but I wish people would call me ${bot} .`
console.log(newNicknameGreeting)
favoriteSubjectSentence = `My favorite subject is ${favoriteSubject} .`
console.log(favoriteSubjectSentence)
// There will be no differencew in output . It gives us same results on both way . 