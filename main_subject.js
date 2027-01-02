const email_construct = (email) =>{
    email.innerHTML = 
`<e-mail>
    <e-mail-sender>
        <sender-logo>
            ${email.getAttribute('sender-alias')[0]}
        </sender-logo>

        <sender-info>
            <sender-alias>
                ${email.getAttribute('sender-alias')}
            </sender-alias>
            <sender-acc>
                &lt;${email.getAttribute('sender-acc')}&gt;
            </sender-acc>
        </sender-info>
    </e-mail-sender>

    <e-mail-date>
        ${email.getAttribute('date')}
    </e-mail-date>

    <e-mail-subject>
        <div>Objet :</div>
        <div>${email.getAttribute('subject').replaceAll('\n', '<br>')}</div>
    </e-mail-subject>

    <e-mail-body>
        ${email.innerHTML}
    </e-mail-body>
</e-mail>`
}

document.querySelectorAll("e-mail-bloc").forEach(email => {
    email_construct(email)
});


const link_construct = (link) =>{
    link.innerHTML = 
`<access-link-arrow>&hookrightarrow;</access-link-arrow> <access-link-body onclick="window.location.href = '${link.getAttribute("link")}'">
    ${link.textContent} (${link.getAttribute("type")})
</access-link-body>`
}

document.querySelectorAll("access-link").forEach(link => {
    link_construct(link)
});







document.addEventListener("subjectDataReady", () =>{
    const courses = window.subjectData;
    console.log(courses);
    
    const nav = document.querySelector("nav");
    const main = document.querySelector("main");

    let content = "";

    const carrd_generator = (element, add=["", "", ""]) => {
        console.log(element);
        
        this_card_content = `<card-content>${element[1].desc}</card-content>`
        return `
            <a class="card" target="_self" href="${element[1].path}" ${add[0]}>
                <card-label ${add[1]}${add[2]}>
                    ${element[0]}
                </card-label>
                <card-title ${add[2]} ${(Object.hasOwn(element[1], "desc") ? "" : 'style="border-bottom: none;margin-bottom: 0;padding-bottom: 0;"')}>${element[1].label}</card-title>
                ${(Object.hasOwn(element[1], "desc") ? this_card_content : "")}
            </a>
            `
    }
    const card_generator = (element) => {
        this_card_content = `<card-content>${element[1].desc}</card-content>`
        return `
            <a class="card" target="_self" href="${element[1].path}">
                <card-label>
                    ${element[0]}
                </card-label>
                <card-title ${(Object.hasOwn(element[1], "desc") ? "" : 'style="border-bottom: none;margin-bottom: 0;padding-bottom: 0;"')}>${element[1].label}</card-title>
                ${(Object.hasOwn(element[1], "desc") ? this_card_content : "")}
            </a>
            `
    }

    const create_nav_element = (element, target) =>{
        const navEl = document.createElement('a');
        navEl.textContent = element;
        navEl.href = "#"+target;
        nav.appendChild(navEl)
    }

    const create_elements = (target, content, selected) =>{
        console.log(target);
        console.log(content);
        console.log(selected);
        
        const element = document.createElement("div");
        element.id = target;
        if (selected) {
            element.classList.add("selected");
        }
        let element_content = ""
        
        element_content += "<card-container>"
        for (const element of Object.entries(content)) {
            // content += cours[0];
            if (element[0][0] == "&") {
                    element_content += `<fieldset ${(Object.hasOwn(element[1], "path") ? `pointer onclick="window.location.href = '${element[1].path}'"` : '')}>
                        <legend>
                        ${element[0].substring(1, element[0].length)}
                    </legend>`

                for (const selement of Object.entries(element[1].parts)) {
                    element_content += card_generator(selement, ['style="width: fit-content; border-width: 2px;"border-color: var(--subj-header)""', 'style="border-width: 2px;font-size: 12px;right: 11px;"', " "])
                }
                element_content += "</fieldset>"
            }else{
                    element_content += card_generator(element)
            }
            // element_content += card_generator(element)
        };
        element_content += "</card-container>"
        console.log(element_content);
        
        element.innerHTML = element_content;
        main.appendChild(element);
    }


    
    for (const nav_element of Object.entries(courses)) {
        create_nav_element(nav_element[0], nav_element[1].target)
        create_elements(
            nav_element[1].target, 
            nav_element[1].parts, 
            (nav_element[1].target == "Details" ? true : false)
        );
            // content += cours[0];
            // if (cours[0][0] == "&") {
                //     content += `<fieldset ${(Object.hasOwn(cours[1], "path") ? `pointer onclick="window.location.href = '${cours[1].path}'"` : '')}>
                //         <legend>
            //             ${cours[0].substring(1, cours[0].length)}
            //         </legend>`

            //     for (const scours of Object.entries(cours[1].parts)) {
            //         content += card_generator(scours, ['style="width: fit-content; border-width: 2px;"border-color: var(--subj-header)""', 'style="border-width: 2px;font-size: 12px;right: 11px;"', " "])
            //     }
            //     content += "</fieldset>"
                
            
            // }else{
                //     content += card_generator(cours)
            // }
        
        
    }
    // document.querySelector("card-container").innerHTML = content;
})

// import {} from "./Js/flowchart.js";