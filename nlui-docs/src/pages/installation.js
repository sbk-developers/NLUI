import {
    App, Text, TextButton, IconButton, Icons, Image, InputField,
    TopAppBar, TextArea, RadioField, RangeSlider, Row, Screen,
    ScrollView, Select, Stack, Box, Colors, Column, ListView, ListItem,
    Toggle, Navigator,PushNotify
} from "nlui";
import { marked } from 'marked'
import hljs from 'highlight.js'
import 'highlight.js/styles/qtcreator-light.min.css';
import Footer from "../footer";


class Installations extends Screen {
    config() {
        return {
            title: "NLUI | Installations "
        }
    }
    build() {
        const body = ScrollView({ y_scroll: true })
        body.setStyle({
            minHeight: "100%",
            height: "auto",
            display: "grid",
            justifyContent: "center",
            padding:"10px",
            scrollBarWidth:"none"
            
        })

        async function loadContent() {
            try {
                const res = await fetch("data/datalist/installation.md");
                const code = await res.text()
                if(code && code.length > 0){
                    return code
                }
            }catch(err){
                console.log(err)
            }

        }
        const coex = Row()
        coex.className = "coex";
        coex.setStyle({
            height:"auto"
        })
        loadContent().then((code)=>{
            coex.html = marked.parse(code)
           
            coex.element.querySelectorAll("pre").forEach((pre) => {

                const copyBtn = IconButton({icon:Icons.copy,iconSize:"20px"})
                copyBtn.setStyle({
                
                    position:"absolute",
                    top:"3px",
                    right:"3px",
                    cursor:"pointer",
                   
                })

                copyBtn.onEvent("click", async ()=>{

                    const code = pre.querySelector("code").innerText;
                    await navigator.clipboard.writeText(code);
                    PushNotify({title:"copied",top:false}).show()
                })
                pre.style.position = "relative"

                pre.appendChild(copyBtn.element)


                hljs.highlightElement(pre.querySelector("code"))
            })
          

        });
        body.addWidget(coex);
        body.addWidget(Footer())

        return body
    }
}


export {Installations}