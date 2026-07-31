import { Widget } from "../core_widget";
import { styleProps } from "../styles_props_suggetions";

class __link extends Widget{
    constructor(props){
        super(document.createElement("a"),props);

        if(props.text){
            this.text = props.text;
        }
        if(props.source){
            this.source = props.source;
        }
    }

    set text(v){
        this.element.textContent = v;
    }
    get text(){
        return this.element.textContent;
    }
    set source(v){
        this.element.href = v;
    }
    get source(){
        return this.element.href;
    }
}


function Link(props={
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
    text:"",
    source:"",
    onEvent:{},
}){
    return new __link(props);
}

export default Link