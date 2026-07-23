import { styleProps } from "../styles_props_suggetions";
import { App } from "../../core/app";



// create input field props 
const inputFieldProps = {
    id: "",
    type: "text" ,
    placeholder: "",
    name: "",
    value: "",
    disable: false,
    onEvent: {},
    accept:"",
    style: styleProps
}

class input_field {
    constructor(props) {
        this.p = { ...inputFieldProps, ...props }

        this.element = document.createElement("input");
        this.element.type = this.p.type
        this._disable = this.p.disable;

        /** set name to field */

        this.element.name = this.p.name;
        /** set placeholder and value to field */

        if(this.element.type === 'file'){
            this.element.accept = this.p.accept
        }

        this.element.placeholder = this.p.placeholder;
        this.element.value = this.p.value || ""

        /***************************** */
        /** add style to field */
        Object.assign(this.element.style, this.p.style);

        /** desable and enable field */

        this._disable ? this.element.style.display = "none" : 'block';

        /******************************************* */
   
        /** add event to field */
        for (let [event, handler] of Object.entries(this.p.onEvent || {})) {

            this.element.addEventListener(event, handler)
        }

        /** register this widget to ids */

        this.p.id ? App.ids.register(this.p.id, this) : null;


    }

    set accept(v){

        if(this.element.type === 'file'){
            this.element.accept = v;
            this.p.accept = v;
        }
    }
    get accept(){
        return this.element.accept
    }
    set name(v) {
        this.p.name = v;
        this.element.name = v;
    }
    get name() {
        return this.element.name
    }
    set type(v) {
        this.p.type = v;
        this.element.type = v;
    }
    get type() {
        return this.element.type
    }
    set disable(f) {
        /** desable and enable field */
        this._disable = f ? true : false

        this.element.style.display = f ? 'none' : 'block';
    }

    get disable() {
        //** return true if field it desable else false */
        return this._disable ? true : false
    }
    /** set style to field */

    set style(style = styleProps) {
        /** set style */
        Object.assign(this.element.style, style);
    }

    get style() {
        return this.element.style
    }

    set id(id) {

        /** register this widget to ids  */
        id ? App.ids.register(id, this) : null;
        id ? this.p.id = id : this.p.id = this.p.id;
    }
    /** set event to field */
    onEvent(event, handler) {

        this.element.addEventListener(event, handler);

    }
    /** set and get field value */
    set value(v) {
        this.p.value = v;
        this.element.value = v;
    }
    get value() {
        return this.element.value
    }
    
    //** set placeholder to field */
    set placeholder(v){
        this.element.placeholder = v;
    }

    get placeholder(){
        return this.element.placeholder
    }
}


/** create InputField function for dont use new keyword */

function InputField(props = inputFieldProps) {
    /** return full input field */

    return new input_field(props)
}

export { InputField, input_field }