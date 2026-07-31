import { Widget } from "../core_widget";
import { styleProps } from "../styles_props_suggetions";


const audioStyle = {
    height:"200px"
}
class _audio extends Widget{
    constructor(props){
        super(document.createElement("audio"),props,audioStyle)
        // this.element = document.createElement("video");
        if(props.source){
            this.element.src = props.source
        }
        if(props.autoPlay){
            this.element.autoplay = true
        }
        if(props.volume){
            this.element.volume = props.volume
        }
       
        if(props.controls){
            props.controls?this.element.controls = true : this.element.controls = false;
        }

        this.className = "a_m_default"
    }
    set source(v){
        this.element.src = v;
    }
    get source(){
        return this.element.src;
    }
    set volume(v){
        this.element.volume = v;
    }
    get volume(){
        return this.element.volume
    }
    play(){
        this.element.play()
    }
    pause(){
        this.element.pause()
    }
    get paused(){
        return this.element.paused
    }
    
    set controls(v){
        v?this.element.controls = true : this.element.controls = false;
    }
    get controls(){
        return this.element.controls
    }
}

/** create Audio function for dont use new keyword */

function Audio(props={
    style: styleProps,
    hover: styleProps,
    media: {
        String: styleProps
    },
    active: styleProps,
    focus: styleProps,
    animation: {
        keyframes: styleProps
    },
    id:"",
    className:"",
    source:"",
    autoPlay:false,
    volume:"",
    controls:false,
    visible:true,
    onEvent:{},
}){
    return new _audio(props)
}

export {Audio}