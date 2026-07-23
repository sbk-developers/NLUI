import { styleProps } from "../styles_props_suggetions";
import { App } from "../../core/app";



// create select props 
const selectProps = {
    id: "",
    options: [],
    name: "",
    value: "",
    disable: false,
    onEvent: {},
    style: styleProps
}

/** create option props  */
const optionProps = {
    id: "",
    text: "",
    value: "",
    disable:false,
    onEvent:{},
    style:styleProps

}

class select {
    constructor(props) {
        this.p = { ...selectProps, ...props }
        // console.log(props)
        this.element = document.createElement("select");
        this._disable = this.p.disable;
        /** set placeholder and value to select */
        // console.log(this.p)

        this.element.value = this.p.value || "";

        /** set name to select  */

        this.element.name = this.p.name;

        /***************************** */
        /** add style to select */
        Object.assign(this.element.style, this.p.style);

        /** desable and enable select */

        this._disable ? this.element.style.display = "none" : 'block';

        /** set option to select */
        for (let op of this.p.options) {
            this.element.appendChild(op.element)
        }

        /******************************************* */
        /** add event to select */
        for (let [event, handler] of Object.entries(this.p.onEvent || {})) {

            this.element.addEventListener(event, handler)
        }

        /** register this widget to ids */

        this.p.id ? App.ids.register(this.p.id, this) : null;


    }
    /** set name to select */
    set name(v) {
        this.p.name = v;
        this.element.name = v;
    }
    get name() {
        return this.element.name
    }
    /** set  option to select  */
    set options(v) {

        this.p.options += v;
        this.element.appendChild(v.element)
    }

    get options() {
        return this.element.options;
    }

    set disable(f) {
        /** desable and enable select */
        this._disable = f ? true : false

        this.element.style.display = f ? 'none' : 'block';
    }

    get disable() {
        //** return true if select it desable else false */
        return this._disable ? true : false
    }
    /** set style to select */

    set style(style = styleProps) {
        /** set style */
        Object.assign(this.element.style, style);
    }
    /** get style to element */
    get style() {
        return this.element.style
    }

    set id(id) {

        /** register this widget to ids  */
        id ? App.ids.register(id, this) : null;
        id ? this.p.id = id : this.p.id = this.p.id;
    }
    /** set event to select */
    onEvent(event, handler) {

        this.element.addEventListener(event, handler);

    }
    /** set and get select value */
    set value(v) {
        this.p.value = v;
        this.element.value = v;
    }
    get value() {
        return this.element.value
    }
}

class option{
    constructor(props){
        this.p = {...optionProps,...props}
        this.element = document.createElement("option")
        this._disable = this.p.disable;
        /** set placeholder and value and text to option */
        // console.log(this.p)
       
        this.element.value = this.p.value || "";

        this.element.text = this.p.text
    

        /***************************** */
        /** add style to option */
        Object.assign(this.element.style, this.p.style);

        /** desable and enable option */

        this._disable ? this.element.style.display = "none" : 'block';




          /******************************************* */
        /** add event to option */
        for (let [event, handler] of Object.entries(this.p.onEvent || {})) {

            this.element.addEventListener(event, handler)
        }

        /** register this widget to ids */

        this.p.id ? App.ids.register(this.p.id, this) : null;
    }

    set disable(f) {
        /** desable and enable option */
        this._disable = f ? true : false

        this.element.style.display = f ? 'none' : 'block';
    }

    get disable() {
        //** return true if option it desable else false */
        return this._disable ? true : false
    }
    /** set style to option */

    set style(style = styleProps) {
        /** set style */
        Object.assign(this.element.style, style);
    }
    /** get style to element */
    get style() {
        return this.element.style
    }

    set id(id) {

        /** register this widget to ids  */
        id ? App.ids.register(id, this) : null;
        id ? this.p.id = id : this.p.id = this.p.id;
    }
    /** set event to option */
    onEvent(event, handler) {

        this.element.addEventListener(event, handler);

    }
    /** set and get option value */
    set value(v) {
        this.p.value = v;
        this.element.value = v;
    }
    get value() {
        return this.element.value
    }
    
    /** set and get option text */

    set text(v){
        this.element.text = v;
        this.p.text = v;
    }

    get text(){
        return this.element.text
    }
}


/** create Option function for dont use new keyword */

function Option(props = optionProps) {
    /** return full option */

    return new option(props)
}



/** create Select function for dont use new keyword */

function Select(props = selectProps) {
    /** return full select */

    return new select(props)
}

export { Option,Select}