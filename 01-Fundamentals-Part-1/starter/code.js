let marksWeight = 78;
let marksHeight = 1.69;

let jonasWeight = 92;
let jonasHeight = 1.95;

let marksBMI = marksWeight / marksHeight**2;
let jonasBMI = jonasWeight / jonasHeight**2;

if(marksBMI > jonasBMI){
    console.log(`mark's BMI (${marksBMI}) is higher than jona's (${jonasBMI})`);
}else{
    console.log(`jona's BMI (${jonasBMI}() is higher than mark's (${marksBMI})`);
}

marksWeight = 95;
marksHeight = 1.88;

jonasWeight = 85;
jonasHeight = 1.76;

marksBMI = marksWeight / (marksHeight**2);
jonasBMI = jonasWeight / (jonasHeight**2);

if(marksBMI > jonasBMI){
    console.log(`mark's BMI (${marksBMI}) is higher than jona's (${jonasBMI})`);
}else{
    console.log(`jona's BMI (${jonasBMI}() is higher than mark's (${marksBMI})`);
}

const dolphins = (97+112+101);  
const koalas = (109+95+106);

if(dolphins > koalas && dolphins >= 100){
    console.log("dolphin winsss");
}else if(koalas > dolphins && koalas >= 100){
    console.log("koalas winsss");
}else if(koalas === dolphins && koalas >= 100 && dolphins >= 100){
    console.log("they got draw");
}

const bill = 40;
const tip = bill <= 300 && bill >= 50 ? bill * 0.15 : bill * 0.20;
console.log(`bill is ${bill}, tip is ${tip}, total bill is ${bill + tip}`);