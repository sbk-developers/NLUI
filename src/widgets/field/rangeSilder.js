import { styleProps } from "../styles_props_suggetions";
import { App } from "../../core/app";



// create input field props 
const rangeSilderProps = {
    id: "",

    min:"",
    max:'',
    step:"",
    name: "",
    value: "",
    disable: false,
    onEvent: {},

    style: styleProps
}

class range_slider {
    constructor(props) {
        this.p = { ...rangeSilderProps, ...props }

        this.element = document.createElement("input");
        this.element.type = "range"
        this._disable = this.p.disable;

        /** set name to field */

        this.element.name = this.p.name;
        /** set min max step to field */

        this.element.min = this.p.min;
        this.element.max = this.p.max;
        this.element.step = this.p.step;

     
     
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

    set min(v){
        this.p.min = v;
        this.element.min = v;
    }
    get min(){
        return this.element.min
    }
    set max(v){
        this.p.max = v;
        this.element.max = v;
    }
    get max(){
        return this.element.max
    }

    set step(v){
        this.p.step = v;
        this.element.step = v;
    }
    get step(){
        return this.element.step
        
    }

    set name(v) {
        this.p.name = v;
        this.element.name = v;
    }
    get name() {
        return this.element.name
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
    
   
}


/** create RangeSlider function for dont use new keyword */

function RangeSlider(props = rangeSilderProps) {
    /** return full range slider */

    return new range_slider(props)
}

export { RangeSlider }