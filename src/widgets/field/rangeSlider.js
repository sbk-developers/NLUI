import { Widget } from "../core_widget";
import { styleProps } from "../styles_props_suggetions";




class range_slider  extends Widget{
    constructor(props) {
        /** call the parent class */
        super(document.createElement("input"),props)

        
        this.element.type = "range"
        

        /** set name to field */

        this.element.name = this.props.name;
        /** set min max step to field */

        this.element.min = this.props.min;
        this.element.max = this.props.max;
        this.element.step = this.props.step;

     
     
        this.element.value = this.props.value || ""

        this.className = "rn_field_default"        

    }

    set min(v){
        this.props.min = v;
        this.element.min = v;
    }
    get min(){
        return this.element.min
    }
    set max(v){
        this.props.max = v;
        this.element.max = v;
    }
    get max(){
        return this.element.max
    }

    set step(v){
        this.props.step = v;
        this.element.step = v;
    }
    get step(){
        return this.element.step
        
    }

    set name(v) {
        this.props.name = v;
        this.element.name = v;
    }
    get name() {
        return this.element.name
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

function RangeSlider(props={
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
    min:"",
    max:"",
    value:"",
    step:"",
    name:"",
    visible:true,
    onEvent:{},
}) {
    /** return full range slider */

    return new range_slider(props)
}

export { RangeSlider }