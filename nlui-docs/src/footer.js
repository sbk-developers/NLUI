import { Row,Link,IconButton,Icons,Text,Switch } from "../../src/main";

function Footer(){
    const footer = Row({
        style:{
            height:"auto",
        
            backgroundColor:"rgba(0,0,0,0.1)",
            display:"grid",
            justifyContent:"center",
            // marginBottom:"50px",
            marginTop:"20px",
            borderRadius:"8px",
            gap:'10px',
            padding:"8px",
            position:"relative",
            bottom:"50px"
            

            
        }
    })

  
    const copyRight = Text()
    copyRight.html = "&copy SBK Developer. All rights reserved where applicable Released under the MIT License."
    footer.addWidget(copyRight)

   


    let github = Link({
        text:"Github",
        source:"https://www.github.com/sbk-developers/nlui",
        style:{
            color:"blue"
        }
    })

    
    footer.addWidget(github)

    let npm = Link({
        text:"npmjs",
        source:"https://npmjs.com/package/@sbk-developers/nlui",
        style:{
            color:"blue"
        }
    })
    footer.addWidget(npm);

    let report = Link({
        text:"Report an Issue",
        source:"https://github.com/sbk-developers/NLUI/issues/new",
        style:{
            color:"blue"
        }
    })
    let changelog = Link({
        text:"ChangeLog",
        source:"NLUI/changelog",
        style:{
            color:"blue"
        }
    })

    footer.addWidget(report)
    footer.addWidget(changelog)


    

    return footer
}


export  default Footer