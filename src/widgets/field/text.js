import { Widget } from "../core_widget";

// const textProps = {
//     id:"",
//     text:"",
//     disable:false,
//     onEvent:{},
//     style:styleProps
// }




class _text extends Widget{
    constructor(props){
        super(document.createElement("span"))
        /** set textContent to text */

        this.element.textContent = this.props.text

        /***************************** */
        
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

function Text(props){
    /** return full text field */
    return new _text(props)
}

export {Text}