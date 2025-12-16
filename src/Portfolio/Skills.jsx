import '../styles/Skills.css'



const Skills = ()=>{
    const skills=[
        {   name : 'Front-End' ,
            skill : [
                {
                    name : "HTML" ,
                    level: "Advanced" ,
                    image : 'https://fr.w3docs.com/uploads/media/book_gallery/0001/02/849d4286475e04155fd5f21861f16f53db95ac72.png'
                },
                {
                    name : "CSS" , 
                    level : "Advanced" ,
                    image : "https://delta-dev-software.fr/wp-content/uploads/2024/05/CSS-Logo.png"
                },
                {
                    name : "BOOTSTRAP 5" ,
                    level : "Intermediate" , 
                    image: 'https://uxwing.com/wp-content/themes/uxwing/download/brands-and-social-media/bootstrap-5-logo-icon.png'

                } ,
                {
                    name : 'TAILWIND' ,
                    level : "Junior" ,
                    image : 'data:image/webp;base64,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'
                },
                {
                    name : 'JAVASCRIPT' ,
                    level : 'Advanced', 
                    image : 'data:image/webp;base64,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'
                },
                {
                    name : 'REACT JS' ,
                    level : 'Advanced' ,
                    image : 'https://cdn.hashnode.com/res/hashnode/image/upload/v1647490619965/P1dsNgj-f1.png'
                }


            ]
        },
        {   name : 'Back-End' ,
            skill : [
                {
                    name : "PHP" ,
                    level: "Advanced" ,
                    image : 'https://tse3.mm.bing.net/th/id/OIP.5YviCR9XzfSL-CUoZC1vogHaHa?rs=1&pid=ImgDetMain&o=7&rm=3'
                },
                {
                    name : "LARAVEL" , 
                    level : "Advanced" ,
                    image : "https://logospng.org/download/laravel/logo-laravel-1024.png"
                },
                {
                    name : "PYTHON" ,
                    level : "Intermediate" , 
                    image : 'https://tse4.mm.bing.net/th/id/OIP.mcDM32dcz8M_EliALCY1JAHaEK?rs=1&pid=ImgDetMain&o=7&rm=3'
                }
            ]
        },
        {   name : 'Database' ,
            skill : [
                {
                    name : "SQL" ,
                    level: "Advanced" ,
                    image : 'https://logodix.com/logo/542135.jpg'
                },
                {
                    name :"MYSQL" ,
                    level : "Advanced" ,
                    image : 'https://tse4.mm.bing.net/th/id/OIP.urLHYMYPFxkcs6AC4Io9vwHaHa?w=1280&h=1280&rs=1&pid=ImgDetMain&o=7&rm=3'
                },
                {
                    name : "MongoDB" , 
                    level : "Advanced" ,
                    image : "https://technologypoint.in/wp-content/uploads/2021/06/MongoDB-sm-logo.gif"
                }
            ]
        } ,
        {   name : 'Tools' ,
            skill : [
                {
                    name : "VS code" ,
                    level: "Advanced" ,
                    image : 'https://tse3.mm.bing.net/th/id/OIP.sXhhHEJVLfUHgQcpgQOmiAHaHa?rs=1&pid=ImgDetMain&o=7&rm=3'
                },
                {
                    name : "GIT" , 
                    level : "Advanced" ,
                    image : "https://cdn3.iconfinder.com/data/icons/social-media-2169/24/social_media_social_media_logo_git-1024.png"
                },
                {
                    name : "FIGMA" ,
                    level : "Intermediate" , 
                    image : 'https://tse1.mm.bing.net/th/id/OIP.1FereZfl0UzCLo8oJju7swHaLH?rs=1&pid=ImgDetMain&o=7&rm=3'
                }

            ]
        }


    ]




    return (
        <div className="skills" id='Skills'>
            <h1>Skills</h1>
            <div>
                {skills.map((s)=>(
                <>
                    <h2>{s.name}</h2>
                    <div>
                        {s.skill.map((sk)=>(
                            <div className="card-skill">
                                <img src={sk.image} alt={sk.name}  style={{width:"100px"}}/>
                                <div className="name-skill">{sk.name}</div>
                                <div className="level-skill">{sk.level}</div>
                            </div>
                        ))}
                    </div>
                </>
                ))}
            </div>

        </div>
    )
}

export default Skills  ;