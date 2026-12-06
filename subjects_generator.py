text = """
const C__Advanced_Python = {
    "Informations": [
        {
            "caption" : "Code Classroom",
            "text": "cew2ia4f"
        }
    ]
}
const TP__Advanced_Python = {
    
}

const C__Conception_des_Systemes_d_Information = {
    
}
const TD__Conception_des_Systemes_d_Information = {
    
}

const C__Genie_Logiciel_et_Donnees = {
    
}

const C__Gestion_d_Entreprise = {
    "Cours": [
        {
            "caption":"Lien du Cours",
            "link": "https://bileloubay.github.io/gestion-d-entreprise/"
        }
    ]
}

const C__Graphes_et_Optimisation = {
    
}
const TD__Graphes_et_Optimisation = {
    
}

const C__Ingenierie_des_Bases_de_Donnees = {
    
}
const TP__Ingenierie_des_Bases_de_Donnees = {
    
}

const C__Probabilites_et_Statistiques = {
    
}
const TD__Probabilites_et_Statistiques = {
    
}
const TP__Probabilites_et_Statistiques = {
    
}

const C__Programmation_Java = {
    
}
const TP__Programmation_Java = {
    
}

const C__Services_des_Reseaux = {
    
}
const TP__Services_des_Reseaux = {
    
}

const C__Theorie_des_Langages_et_Automates = {
    
}

"""


text = text.split("\n")
subjects = [row[row.find("__") + 2: row.find("=")].strip() for row in text if row.find("C__") != -1]
subjects_functions = {
    subj : [
        row[row.find("const") + len("const "): row.find(" =")]
        for row in text
        if row.find("const") != -1
        and row[row.find("__") + 2: row.find("=")].strip() == subj
        ]
    for subj in subjects
}
# print(subjects_functions)



def empty_directory(directory):
    for item in directory.iterdir():
        if item.is_dir():
            shutil.rmtree(item)
        else:
            item.unlink()
            
def create_js_directory(directory):
    directory.mkdir(exist_ok=True)

    for subj in subjects:
        print(subj)
        (directory / (subj+".js")).touch()
        
def generate_functions(path):
    imports = ""
    for subj in subjects_functions:
        imports += f'import {{ {", ".join(subjects_functions[subj])} }} from "./Data/{subj}.js";\n\n'
        with open(f"{path}/{subj}.js", "w") as subj_file:
            for fun_name in subjects_functions[subj]:
                function_body = f"""export const {fun_name} = {{
    "Informations": [
        {{
            "caption" : "Code Classroom",
            "text": "abcd1234"
        }}
    ]
}}

"""
                subj_file.write(function_body)
    return imports

def copy_text(content):
    import subprocess
    subprocess.run("clip", input=content, text=True, shell=True)
  


from pathlib import Path
import shutil

path = "C:/Users/bolbo/OneDrive/Documents/ISI ARIANA/L2CS03/Semestre 1/~Websites/L2CS_Ressources/Data"
directory = Path(path)

# empty_directory(directory)      
# create_js_directory(directory)
imports = generate_functions(path)
# print()
# print(imports)

# copy_text(imports)
