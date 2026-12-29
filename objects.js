let class1 = 101;
let class2 = 102;

let firstobject={
    name:'HTML',
    price:999,
    credit:4,
    class:class1+" G Floor",
    attendence(){
        return "Present"
    }

};
console.log(firstobject)
console.log(firstobject.name)
//deleting
delete firstobject.price

//adding

firstobject['Rating']=5;
console.log(firstobject)

//updating
firstobject.rating=5;
//or
firstobject['rating']=55;
console.log(firstobject.attendence())
