document.addEventListener("classSubjectsReady", () =>{
    const subjects = window.class_subjects;
    console.log(window.subjects);


    const content = document.querySelector("main-content");
    console.log(content.innerHTML);

    const subject_keys = Object.keys(subjects);
    let subject = ""

    if (subject_keys.length == 1 && subject_keys[0][0] == '[') {
        content.innerHTML = "<p>Pas de données</p>"
    } else {
        Object.keys(subjects).forEach(key => {
            const params = new URLSearchParams({
                major : window.major,
                class : window.class_name,
                subject_name : subjects[key].label,
                subject_folder : key,
            });

            logo_path = window.main_path+`Assets/Logos/${subjects[key].label}.png`;
            console.log(subjects[key].label);
                
                subject = 
            `<main-subject-container 
                onclick="window.location.href = 'subject.html?${params}'">
                <main-subject-image>
                    <img src="${logo_path}">
                </main-subject-image>
                <main-subject-title>${subjects[key].label}</main-subject-title>
                
            </main-subject-container>`;
                console.log(subject);
                
                content.innerHTML += subject;
                });
                    
                document.querySelectorAll("subject-title").forEach(title =>{
                    title.setAttribute("onclick", `subject_expand(
                        this, 
                        this.querySelector('subject-expander'),
                        this.parentElement.querySelector('subject-body'),
                        )`);
        
                    title.click();
                })
            // })
        }


    
})