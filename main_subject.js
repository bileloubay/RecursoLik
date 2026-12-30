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
    
    let content = "";

    const card_generator = (cours, add=["", "", ""]) => {
        console.log(cours);
        
        this_card_content = `<card-content>${cours[1].desc}</card-content>`
        return `
            <a class="card" target="_self" href="${cours[1].path}" ${add[0]}>
                <card-label ${add[1]}${add[2]}>
                    ${cours[0]}
                </card-label>
                <card-title ${add[2]} ${(Object.hasOwn(cours[1], "desc") ? "" : 'style="border-bottom: none;margin-bottom: 0;padding-bottom: 0;"')}>${cours[1].label}</card-title>
                ${(Object.hasOwn(cours[1], "desc") ? this_card_content : "")}
            </a>
            `
    }


    for (const cours of Object.entries(courses)) {
        if (cours[0][0] == "&") {
            content += `<fieldset ${(Object.hasOwn(cours[1], "path") ? `pointer onclick="window.location.href = '${cours[1].path}'"` : '')}>
                <legend>
                    ${cours[0].substring(1, cours[0].length)}
                </legend>`

            for (const scours of Object.entries(cours[1].parts)) {
                content += card_generator(scours, ['style="width: fit-content; border-width: 2px;"border-color: var(--subj-header)""', 'style="border-width: 2px;font-size: 12px;right: 11px;"', " "])
            }
            content += "</fieldset>"
            
            
        }else{
            content += card_generator(cours)
        }
        
        
    }
    document.querySelector("card-container").innerHTML = content;
})

// import {} from "./Js/flowchart.js";