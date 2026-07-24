import { App } from "./core/app";
import { Screen } from "./screens/screen";
import { TextButton } from "./widgets/buttons/textbutton";
import { InputField } from "./widgets/field/inputfield";





class Home extends Screen {
    config() {
        return {
            title: "sbk"
        }
    }
    build() {
        const btn = TextButton({
            text:"click",
            onEvent:{
                click(e){
                    e.target.textContent = "hahahah"
                }
            },
            visible:true,
            media:{
                "(max-width:400px)":{
                    width:"300px"
                }
            },
            hover:{
                background:"red"
            },
            focus:{
                color:"red"
            },
            active:{
                background:"green"
            },
            animation:{
                "animation-name":"sbkani",
                "animation-duration":"3s",
                "animation-timing-function":"ease",
                "animation-iteration-count":"3s",
                "keyframes":{
                    "from":{
                        background:"red"
                    },
                    "to":{
                        background:"green"
                    }
                }
            },
            style:{
                width:"150px",
                color:"black"
            }
            
        })
        
        
        

        
        return btn
    }
}

const app = new App({
    home: Home
})

app.run()