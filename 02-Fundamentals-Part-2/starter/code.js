const calcAverage = (input1, input2, input3) => (input1 + input2 + input3)/3;
const checkWinner = function (input1, input2, input3, input4, input5, input6, input7){
    const avgDolphins = calcAverage(input1, input2, input3);
    const avgKoalas = calcAverage(input4, input5, input6);
    let winner;
    if(avgDolphins >= avgKoalas * 2){
        winner = `Dolphin wins the ${input7} by ${avgDolphins} averageScore`;
    }else if(avgKoalas >= avgDolphins * 2){
        winner = `Koala wins the ${input7} by ${avgKoalas} averageScore`;
    }else{
        winner = "the score is not doubled";
    }
    return winner;
}

console.log(checkWinner(44, 23, 71,  65, 54, 49,  "first game"));
console.log(checkWinner(85, 54, 41,  23, 34, 27,  "second game"));

const calcTip = function (bill){
    let tip;
    if(bill >= 50 && bill <= 300){
        tip = bill *0.15;
    }else{
        tip = bill * 0.2;
    }
    return tip;
} 
const bill = [125, 555, 44];
const tip = [calcTip(bill[0]), calcTip(bill[1]), calcTip(bill[2])];
const total = [bill[0] + tip[0], bill[1] + tip[1], bill[2] + tip[2]];

console.log(bill[0], tip[0], total[0]);
console.log(bill[1], tip[1], total[1]);
console.log(bill[2], tip[2], total[2]);

const marks = {
    fullName: 'mark miller',
    mass: 78,
    height: 1.69,
    calcBmi: function(){
        this.bmi = this.mass/(this.height ** 2);
        return this.bmi
    }
};
const johns = {
    fullName: 'john smith',
    mass: 92,
    height: 1.95,
    calcBmi: function(){
        this.bmi = this.mass/(this.height ** 2);
        return this.bmi
    }
};
johns.calcBmi();
marks.calcBmi();
const result = johns.bmi > marks.bmi ? `${johns.fullName}'s BMI (${johns.bmi}) is higher than ${marks.fullName}'s (${marks.bmi})!`:`${marks.fullName}'s BMI (${marks.bmi}) is higher than ${johns.fullName}'s (${johns.bmi})!`;

console.log(result);

console.log(" ");

const calcTips = function (bill){
    let tip2;
    if(bill >= 50 && bill <= 300){
        tip2 = bill *0.15;
    }else{
        tip2 = bill * 0.2;
    }
    return tip2;
}
const bills = [22, 295, 176, 440, 37, 105, 10, 1100, 86, 52];
let tips = [];
let totals = [];
for(let i=0; i<bills.length; i++){
    tips.push(calcTips(bills[i]));
    totals.push(bills[i] + tips[i]);
}

let sum = 0;
const calcAverages = function(arr){
    for(let i=0; i<arr.length; i++){
        sum += arr[i]/arr.length;
    }
    return sum;
}
calcAverages(totals);

console.log(bills);
console.log(tips);
console.log(totals);
console.log(sum);