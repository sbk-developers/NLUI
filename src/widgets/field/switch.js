import { Colors } from "../../main";
import {Widget} from "../core_widget"
import { styleProps } from "../styles_props_suggetions"


class _switch extends Widget{
    constructor(props){
        super(document.createElement("label"),props);

        
        this.className = "switch";
        this.input = document.createElement("input");
        this.slider = document.createElement("span");


        this.input.type = "checkbox";
        this.slider.className = "slider";
        this.element.appendChild(this.input);
        this.element.appendChild(this.slider);
      
    }

    set checked(v){
        this.input.checked = v;
    }
    get checked(){
        return this.input.checked
    }
}

function Switch(props={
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
    checked:false,
    visible:true,
    onEvent:{},
}){
    return new _switch()
}

export default Switch