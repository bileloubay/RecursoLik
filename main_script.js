const class_list = {
    "Licence 1" : [
        "L1CS01",
        "L1CS02",
        "L1CS03",
        
        "L1IRS01",
        "L1IRS02",
            
        "L1SE01",
        "L1SE02",
    ],

    "Licence 2" : [
        "L2CS01",
        "L2CS02",
        "L2CS03",
            
        "L2IRS01",
        "L2IRS02",
        
        "L2SE01",
        "L2SE02",
    ],

    "Licence 3" : [
        "L3CS01",
        "L3CS02",
        "L3CS03",
        
        "L3IRS01",
        "L3IRS02",
        
        "L3SE01",
        "L3SE02",
    ],


}

const main_path = "/RecursoLik/class.html";
let content = "";
Object.keys(class_list).forEach(lvl => {
    
    content += `<optgroup label="${lvl}">`
    for (const cls of class_list[lvl]) {
        console.log(cls);
        
        content += `
        <option value="${main_path}?major=Licence&class=${cls}" ${(cls == 'L2CS03' ? 'selected' : '')}>
            ${cls}
        </option>`
    };
    content += `</optgroup>`

});

document.querySelector("main-content select").innerHTML = content
console.log(content);


const gotoClass = () => {
    const select = document.querySelector("main-content select");
    window.location.href = select.value;
}