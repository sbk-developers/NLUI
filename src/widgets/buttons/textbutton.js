import { Widget } from "../core_widget";
import { styleProps } from "../styles_props_suggetions";


const buttonStyle = {
    padding:"8px 10px",
    background:"rgba(200,200,200,0.8)",
    color:"#448899",
    border:"none",
    borderRadius:"8px",
    boxShadow:"0 2px 4px gray"
}

class text_button extends Widget{

    constructor(props={}){
        /** call parent class */
        
        super(document.createElement("button"),props,buttonStyle);

        /** add text to button */

        props.text?this.element.textContent = props.text : "";

    }

    /** set and get text */
    get text(){
        return this.element.textContent
    }
    set text(text){
        this.element.textContent = text;
        this.props.text = text;
    }

}


/** define TextButton function for dont use new keyword */

function TextButton(props={style:styleProps}){
    return new text_button(props)
}
export {TextButton}