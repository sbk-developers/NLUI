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


class CreateApp extends Screen {
    config() {
        return {
            title: "NLUI | Creating App "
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
                const res = await fetch("data/datalist/create_app.md");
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
        const outputBox = Box({
            style:{
                height:"300px",
                width:"80%",
                display:"flex",
                alignItems:"center",
                justifyContent:"center",
            }
        })

        const output = Box({
            style:{
                height:"100px",
                width:"200px",
                borderRadius:"8px",
                boxShadow:"0 0 30px 1px gray",
                display:"flex",
                alignItems:"center",
                justifyContent:"center",
                gap:"12px",
            }
        })
        let count = 0;
        const PlusBtn = IconButton({
            icon:Icons.plus,
            iconSize:"30px"
        })

        const MinusBtn = IconButton({
            icon:Icons.minus,
            iconSize:"30px"
        })

     

        const Display = Text({
            text:count,
            style:{
                fontSize:"18px",
                color:"#559955"
            }
        })

      

        PlusBtn.onEvent("click",()=>{
            Display.text = ++count;
        })

        MinusBtn.onEvent("click",()=>{
            Display.text = --count;
        })

        output.addWidget(PlusBtn);
        output.addWidget(Display);
        output.addWidget(MinusBtn)
       
        body.addWidget(outputBox)
        body.addWidget(coex);
        outputBox.addWidget(output);
        body.addWidget(Footer())

        return body
    }
}


export {CreateApp}