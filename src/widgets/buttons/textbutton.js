import { Widget } from "../core_widget";
import { styleProps } from "../styles_props_suggetions";




class text_button extends Widget{

    constructor(props={}){
        /** call parent class */
        
        super(document.createElement("button"),props);

        /** add text to button */

        props.text?this.element.textContent = props.text : "";
        this.className = "t_btn_default";
        if(props.isSubmit){
            this.isSubmit = props.isSubmit
        }

    }

    /** set and get text */
    get text(){
        return this.element.textContent
    }
    set text(text){
        this.element.textContent = text;
        this.props.text = text;
    }
    set isSubmit(v){
        this.element.type = v;
    }
    get isSubmit(){
        return this.element.type;
    }

}


/** define TextButton function for dont use new keyword */

function TextButton(props={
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
    isSubmit:false,
    visible:true,
}){
    return new text_button(props)
}
export {TextButton}