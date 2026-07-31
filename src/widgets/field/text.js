import { Widget } from "../core_widget";
import { styleProps } from "../styles_props_suggetions";




class _text extends Widget{
    constructor(props){
        super(document.createElement("span"),props)
        /** set textContent to text */

        this.element.textContent = this.props.text;
       

        /***************************** */
        this.className = "t_field_default";
        
    }
   
    /** set and get text */
    set text(v){
        this.props.text =v;
        this.element.textContent = v;
    }
    get text(){
        return this.element.textContent
    }
}


/** create Text function for dont use new keyword */

function Text(props={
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
    visible:true,
    onEvent:{},
}){
    /** return full text field */
    
    return new _text(props)
}

export {Text}