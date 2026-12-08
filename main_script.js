const class_list = {
    "L1CS01" : "/RecursoLik/Classes/Licence/L1/CS/Gr01/class.html",
    "L1CS02" : "/RecursoLik/Classes/Licence/L1/CS/Gr02/class.html",
    "L1CS03" : "/RecursoLik/Classes/Licence/L1/CS/Gr03/class.html",

    "L1IRS01" : "/RecursoLik/Classes/Licence/L1/IRS/Gr01/class.html",
    "L1IRS02" : "/RecursoLik/Classes/Licence/L1/IRS/Gr02/class.html",

    "L1SE01" : "/RecursoLik/Classes/Licence/L1/SE/Gr01/class.html",
    "L1SE02" : "/RecursoLik/Classes/Licence/L1/SE/Gr02/class.html",


    "L2CS01" : "/RecursoLik/Classes/Licence/L2/CS/Gr01/class.html",
    "L2CS02" : "/RecursoLik/Classes/Licence/L2/CS/Gr02/class.html",
    "L2CS03" : "/RecursoLik/Classes/Licence/L2/CS/Gr03/class.html",

    "L2IRS01" : "/RecursoLik/Classes/Licence/L2/IRS/Gr01/class.html",
    "L2IRS02" : "/RecursoLik/Classes/Licence/L2/IRS/Gr02/class.html",
    
    "L2SE01" : "/RecursoLik/Classes/Licence/L2/SE/Gr01/class.html",
    "L2SE02" : "/RecursoLik/Classes/Licence/L2/SE/Gr02/class.html",


    "L3CS01" : "/RecursoLik/Classes/Licence/L3/CS/Gr01/class.html",
    "L3CS02" : "/RecursoLik/Classes/Licence/L3/CS/Gr02/class.html",
    "L3CS03" : "/RecursoLik/Classes/Licence/L3/CS/Gr03/class.html",

    "L3IRS01" : "/RecursoLik/Classes/Licence/L3/IRS/Gr01/class.html",
    "L3IRS02" : "/RecursoLik/Classes/Licence/L3/IRS/Gr02/class.html",
    
    "L3SE01" : "/RecursoLik/Classes/Licence/L3/SE/Gr01/class.html",
    "L3SE02" : "/RecursoLik/Classes/Licence/L3/SE/Gr02/class.html",
}

let content = "";
Object.keys(class_list).forEach(cls => {
    content += `<option value="${class_list[cls]}">${cls}</option>`
});

document.querySelector("main-content>select").innerHTML = content

const gotoClass = () => {
    const select = document.querySelector("main-content>select");
    window.location.href = select.value;
}