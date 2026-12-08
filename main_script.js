const class_list = {
    "Licence 1" : {
        "CS" : {
            "L1CS01" : "/RecursoLik/Classes/Licence/L1/CS/Gr01/class.html",
            "L1CS02" : "/RecursoLik/Classes/Licence/L1/CS/Gr02/class.html",
            "L1CS03" : "/RecursoLik/Classes/Licence/L1/CS/Gr03/class.html",
        },
        
        "IRS" : {
            "L1IRS01" : "/RecursoLik/Classes/Licence/L1/IRS/Gr01/class.html",
            "L1IRS02" : "/RecursoLik/Classes/Licence/L1/IRS/Gr02/class.html",
        },
        
        "SE" : {
            "L1SE01" : "/RecursoLik/Classes/Licence/L1/SE/Gr01/class.html",
            "L1SE02" : "/RecursoLik/Classes/Licence/L1/SE/Gr02/class.html",
        },

    },

    "Licence 2" : {
        "CS" : {
            "L2CS01" : "/RecursoLik/Classes/Licence/L2/CS/Gr01/class.html",
            "L2CS02" : "/RecursoLik/Classes/Licence/L2/CS/Gr02/class.html",
            "L2CS03" : "/RecursoLik/Classes/Licence/L2/CS/Gr03/class.html",
        },
        
        "IRS" : {
            "L2IRS01" : "/RecursoLik/Classes/Licence/L2/IRS/Gr01/class.html",
            "L2IRS02" : "/RecursoLik/Classes/Licence/L2/IRS/Gr02/class.html",
        },
    
        "SE" : {
            "L2SE01" : "/RecursoLik/Classes/Licence/L2/SE/Gr01/class.html",
            "L2SE02" : "/RecursoLik/Classes/Licence/L2/SE/Gr02/class.html",
        },
    },
    "Licence 3" : {
        "CS" : {
            "L3CS01" : "/RecursoLik/Classes/Licence/L3/CS/Gr01/class.html",
            "L3CS02" : "/RecursoLik/Classes/Licence/L3/CS/Gr02/class.html",
            "L3CS03" : "/RecursoLik/Classes/Licence/L3/CS/Gr03/class.html",
        },
        
        "IRS" : {
            "L3IRS01" : "/RecursoLik/Classes/Licence/L3/IRS/Gr01/class.html",
            "L3IRS02" : "/RecursoLik/Classes/Licence/L3/IRS/Gr02/class.html",
        },
    
        "SE" : {
            "L3SE01" : "/RecursoLik/Classes/Licence/L3/SE/Gr01/class.html",
            "L3SE02" : "/RecursoLik/Classes/Licence/L3/SE/Gr02/class.html",
        },
    }

}

let content = "";
Object.keys(class_list).forEach(lvl => {
    
    content += `<optgroup label="${lvl}">`
    Object.keys(class_list[lvl]).forEach(spec => {
        content += `<option id="sep" disabled>${spec}</option>`
        Object.keys(class_list[lvl][spec]).forEach(cls => {
            content += `<option value="${class_list[lvl][spec][cls]}" ${(cls == 'L2CS03' ? 'selected' : '')}>${cls}</option>`
        });
    });
    content += `</optgroup>`

});

document.querySelector("main-content select").innerHTML = content
console.log(content);


const gotoClass = () => {
    const select = document.querySelector("main-content select");
    window.location.href = select.value;
}