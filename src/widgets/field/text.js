import { styleProps } from "../styles_props_suggetions";
import { App } from "../../core/app";

const textProps = {
    id:"",
    text:"",
    disable:false,
    onEvent:{},
    style:styleProps
}




class _text{
    constructor(props){
        this.p = {...textProps,...props};
        this.element = document.createElement("spam");
        this._disable = this.p.disable;
        /** set textContent to text */

        this.element.textContent = this.p.text

        /***************************** */
        /** add style to text */
        Object.assign(this.element.style, this.p.style);

        /** desable and enable text */

        this._disable ? this.element.style.display = "none" : 'block';

        /******************************************* */
        /** add event to text */
        for (let [event, handler] of Object.entries(this.p.onEvent || {})) {

            this.element.addEventListener(event, handler)
        }

        /** register this widget to ids */

        this.p.id ? App.ids.register(this.p.id, this) : null;


    }
    set disable(f) {
        /** desable and enable button */
        this._disable = f ? true : false

        this.element.style.display = f ? 'none' : 'block';
    }

    get disable() {
        //** return true if button it desable else false */
        return this._disable ? true : false
    }
    /** set style to button */

    setStyle(style = styleProps) {
        /** set style */
        Object.assign(this.element.style, style);
    }

    get style(){
        return this.element.style
    }

    set id(id) {

        /** register this widget to ids  */
        id ? App.ids.register(id, this) : null;
        id? this.p.id = id : this.p.id = this.p.id;
    }
    /** set event to text */
    onEvent(event, handler) {

        this.element.addEventListener(event, handler);

    }
    /** set and get text */
    set text(v){
        this.p.text =v;
        this.element.textContent = v;
    }
    get text(){
        return this.element.textContent
    }
}


/** create Text function for dont use new keyword */

function Text(props=textProps){
    /** return full text field */
    return new _text(props)
}

export {Text}