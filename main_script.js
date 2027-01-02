const class_list = {
    "Licence 1" : {
        "L1CS01" : "/RecursoLik/Classes/Licence/L1CS01/class.html",
        "L1CS02" : "/RecursoLik/Classes/Licence/L1CS02/class.html",
        "L1CS03" : "/RecursoLik/Classes/Licence/L1CS03/class.html",
        
        "L1IRS01" : "/RecursoLik/Classes/Licence/L1IRS01/class.html",
        "L1IRS02" : "/RecursoLik/Classes/Licence/L1IRS02/class.html",
            
        "L1SE01" : "/RecursoLik/Classes/Licence/L1SE01/class.html",
        "L1SE02" : "/RecursoLik/Classes/Licence/L1SE02/class.html",
    },

    "Licence 2" : {
        "L2CS01" : "/RecursoLik/Classes/Licence/L2CS01/class.html",
        "L2CS02" : "/RecursoLik/Classes/Licence/L2CS02/class.html",
        "L2CS03" : "/RecursoLik/Classes/Licence/L2CS03/class.html",
            
        "L2IRS01" : "/RecursoLik/Classes/Licence/L2IRS01/class.html",
        "L2IRS02" : "/RecursoLik/Classes/Licence/L2IRS02/class.html",
        
        "L2SE01" : "/RecursoLik/Classes/Licence/L2SE01/class.html",
        "L2SE02" : "/RecursoLik/Classes/Licence/L2SE02/class.html",
    },

    "Licence 3" : {
        "L3CS01" : "/RecursoLik/Classes/Licence/L3CS01/class.html",
        "L3CS02" : "/RecursoLik/Classes/Licence/L3CS02/class.html",
        "L3CS03" : "/RecursoLik/Classes/Licence/L3CS03/class.html",
        
        "L3IRS01" : "/RecursoLik/Classes/Licence/L3IRS01/class.html",
        "L3IRS02" : "/RecursoLik/Classes/Licence/L3IRS02/class.html",
        
        "L3SE01" : "/RecursoLik/Classes/Licence/L3SE01/class.html",
        "L3SE02" : "/RecursoLik/Classes/Licence/L3SE02/class.html",
    },


}

let content = "";
Object.keys(class_list).forEach(lvl => {
    
    content += `<optgroup label="${lvl}">`
    Object.keys(class_list[lvl]).forEach(cls => {
        content += `<option value="${class_list[lvl][cls]}" ${(cls == 'L2CS03' ? 'selected' : '')}>${cls}</option>`
    });
    content += `</optgroup>`

});

document.querySelector("main-content select").innerHTML = content
console.log(content);


const gotoClass = () => {
    const select = document.querySelector("main-content select");
    window.location.href = select.value;
}