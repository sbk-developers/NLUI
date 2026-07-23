import { styleProps } from '../styles_props_suggetions'
import { App } from '../../core/app';



/**
 * @typedef {Object} buttonProps
 * @property {string} text
 * @property {string} [id]
 * @property {boolean} [desable]
 * @property {() => void} [onEvent]
 * @property {Object.<string,string>} [style]
 */


/** create props for button props propaty suggetion */
const buttonProps = {
    text: "",
    id: "",
    disable: false,
    onEvent: {
        click() { },
        ondbclick() { }
    },
    style: styleProps
}




class core_button {


    constructor(props) {

        /** create button element */
        this.p = {...buttonProps,...props};
        this.element = document.createElement("button");
        this._deisable = this.p.disable;
        /** set textContent to button */
       

        this.element.textContent = this.p.text;

        /***************************** */
        /** add style to button */
        Object.assign(this.element.style, this.p.style);

        /** desable and enable button */

        this._disable ? this.element.style.display = "none" : 'block';

        /******************************************* */
        /** add event to button */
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
    /** set event to button */
    onEvent(event, handler) {

        this.element.addEventListener(event, handler);

    }
    set text(text) {
        /** set text to button and this text */

        this.p.text = text;
        this.element.textContent = text;
    }
    get text() {
        /** return button textContent */
        return this.element.textContent
    }

}


/** create MainButton function for don't use new keyword*/

function CoreButton(props = buttonProps) {

    // return full core button that use 

    return new core_button(props)
}

export { core_button, buttonProps }