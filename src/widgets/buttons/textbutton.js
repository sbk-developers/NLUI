
import { core_button,buttonProps } from "./core_button";

class text_button extends core_button{

    constructor(props=buttonProps){
        // call core button constructor
        super(props);

        /** create text button default style */
        let t_style = {
            background:"rgba(255,255,255,0.8)",
            paddingLeft:"10px",
            paddingRight:"10px",
            paddingTop:"5px",
            paddingBottom:"10px",
            border:"none",
            borderRadius:"8px",
            boxShadow:"0 4px 6px gray"
        }

        Object.assign(this.element.style,t_style)
    }

}

/** create TextButton function for dont use new keyword */

function TextButton (props=buttonProps){
    // return full text button

    return new text_button(props)

}

export {TextButton}