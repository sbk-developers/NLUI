import {Row} from '../../widgets/layouts/row'
import { Box, Text } from '../../main'
import { IconButton } from '../../main'
import { Icons } from '../../main'
import { App } from '../../main'


class __push{
    constructor(props){
        this.props = props
        let el = document.body
        this.push = Box({className:"pushNotify"})
        // this.push.className("pushNotify")
        this.notify = Row({className:"notify"})
      
        if(this.props.top){
            this.push.setStyle({top:"50px",bottom:"auto"})
            
        }
        let title = Text({
            text:this.props.title,
            style:{
                fontSize:"18px",
                color:"var(--text)",
                position:"absolute",
                left:"8px",
                marginBottom:"5px"
            }
        })

        let closeBtn = IconButton({
            icon:Icons.close,
            style:{
                position:"absolute",
                right:"5px"
            }
        })

        closeBtn.onEvent("click",()=>{
            this.push.setStyle({
                display:"none"
            })
        })
        this.notify.addWidget(title)
        this.notify.addWidget(closeBtn)
        this.push.addWidget(this.notify)
        el.appendChild(this.push.element)
        

        
    }
    show(){
        this.push.setStyle({display:"flex"})
        if(this.props.top){
            this.notify.setStyle({top:"50px",bottom:"auto"})
        }
       
 
        setTimeout(()=>{
            this.push.setStyle({display:"none"})
        },2000)
    }
}

function PushNotify(props={top:false,title:""}){
    return new __push(props)
}

export default PushNotify