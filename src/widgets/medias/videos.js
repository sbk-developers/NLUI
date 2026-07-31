import { Widget } from "../core_widget";
import { styleProps } from "../styles_props_suggetions";


class _video extends Widget{
    constructor(props){
        super(document.createElement("video"),props,videoStyle)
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
        if(props.poster){
            this.element.poster = props.poster
        }
        if(props.controls){
            props.controls?this.element.controls = true : this.element.controls = false;
        }
        this.className = "v_m_default"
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
    set poster(v){
        this.element.poster = v;
    }
    get poster(){
        return this.element.poster
    }
    set controls(v){
        v?this.element.controls = true : this.element.controls = false;
    }
    get controls(){
        return this.element.controls
    }
}

/** create Video function for dont use new keyword */

function Video(props={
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
    poster:"",
    controls:false,
    visible:true,
    onEvent:{},
}){
    return new _video(props)
}

export {Video}