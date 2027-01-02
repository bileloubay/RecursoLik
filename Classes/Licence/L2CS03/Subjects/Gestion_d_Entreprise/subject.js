const rel_path = "Subjects/Gestion_d_Entreprise/Cours/"
export const courses = {
    "Détails" : {
        "target" : "Details",
        "parts" : {
            "Dossier Drive": {
                "path": "https://drive.google.com/drive/folders/1Vf7ZKitpl9AVCsWnsSwv_q8zcTv-RWqj", 
                "label" : "Anciens DS<br>Cours<br>Examen<br>Présentation"
            },
            "Professeur": {
                "path": "mailto:anissa.cherni@isi.utm.tn", 
                "label" : "Anissa Cherni<br>anissa.cherni@isi.utm.tn"
            },
            "Devoir Surveillé": {
                "path": rel_path+"Examen.html", 
                "label" : "Examen Écrit", 
                "desc" : "Jeudi le 3 Décembre<br>À 15h20min<br>(Commun)" 
            },

            "Contrôle Continu": {
                "path": rel_path+"Projet.html", 
                "label" : "Projet à Présenter", 
                "desc" : "Le 10 Décembre" 
            },

        }
    },
    
    "Vidéos" : {
        "target" : "Videos",
        "parts" : {
            "Séance en ligne - Chapitre 02": {
                "path": "https://drive.google.com/file/d/1k8ay2K9bXlTICVIEt8E_cYZtesYqwtN4/view", 
                "label" : "L'environnement de l'entreprise"
            },
        }
    },
    "Cours" : {
        "target" : "Courses",
        "parts" : {
            "&Chapitre 01 : L'Entreprise" : {
                "path": rel_path+"Chapitre 01.html",
                "parts" : {
                    "Initiation": {
                        "path": rel_path+"Chapitre1.0.html", 
                        "label" : "Introduction à la gestion"
                    },
        
                    "Section 01-02": {
                        "path": rel_path+"Chapitre1.1-2.html", 
                        "label" : "Définition et rôles de l'entreprise"
                    },
        
                    "Section 03": {
                        "path": rel_path+"Chapitre1.3.html", 
                        "label" : "Typologie des entreprises"
                    }
                }
            },
        
            "Chapitre 02": {
                "path": rel_path+"Chapitre 02.html", 
                "label" : "L'environnement de l'entreprise"
            },
        
            "Chapitre 03": {
                "path": rel_path+"Chapitre 03.html", 
                "label" : "Le processus de gestion"
            },
        
            "Chapitre 04": {
                "path": rel_path+"Chapitre 04.html", 
                "label" : "Le manager"
            },
        }
    }
}