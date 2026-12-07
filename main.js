import * as homework11 from './js/homework-11.js'
import * as homework10 from './js/homework-10.js'
import * as productcards from './js/product-cards.js'
import * as comments from './js/comments.js'

//Вывод контента в консоль
const titleToLog = document.querySelector(".main-title")
titleToLog.addEventListener("mouseenter", () => {
  console.log(titleToLog.textContent);
})

/* Стандартный конструктор
function User(name, age) {
  this.name = name;
  this.age = age;
}

User.prototype.sayHi = function() {
  console.log(`Hi, i am ${this.name}`)
}

const userVlad = new User('Vlad', 20)
const userVic = new User('Vic', 25)

userVic.sayHi() */

//Класс-конструктор 1
class UserCo {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }
  sayHi() {
    console.log(`Привет, я ${this.name} из конструктора`)
  }
}

const anna = new UserCo('Anna')
anna.sayHi()

//Класс-конструктор 2, наследуемый
class UserCo2 extends UserCo {
  constructor(name, age, skills) {
    super(name, age)
    this.skills = skills;
  }
  skillsIt() {
    console.log(`${this.name}, ${this.age} года, владеет навыками IT`)
  }
}

const odrey = new UserCo2('Odrey', 23)
odrey.sayHi() //Одри тоже умеет здороваться
odrey.skillsIt() //Одри умеет программировать
