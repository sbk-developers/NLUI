import { Widget } from "../core_widget";
import { styleProps } from "../styles_props_suggetions";



class select extends Widget{
    constructor(props) {
       super(document.createElement("select"),props)
        this.element.value = this.props.value || "";

        /** set name to select  */

        this.element.name = this.props.name;

        /***************************** */
       
        /** set option to select */
        for (let op of this.props.options) {
            this.element.appendChild(op.element)
        }

        /******************************************* */
        this.className = "s_field_default"
       
    }
    /** set name to select */
    set name(v) {
        this.props.name = v;
        this.element.name = v;
    }
    get name() {
        return this.element.name
    }
    /** set  option to select  */
    set options(v) {

        this.props.options.append(v)
        this.element.appendChild(v.element)
    }

    get options() {
        return this.element.options;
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

class option extends Widget{
    constructor(props){
        super(document.createElement("option"),props)
       
        this.element.value = this.props.value || "";

        this.element.text = this.props.text
    

        /***************************** */
       
    }

    /** set and get option value */
    set value(v) {
        this.props.value = v;
        this.element.value = v;
    }
    get value() {
        return this.element.value
    }
    
    /** set and get option text */

    set text(v){
        this.element.text = v;
        this.props.text = v;
    }

    get text(){
        return this.element.text
    }
}


/** create Option function for dont use new keyword */

function Option(props={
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
    id:String,
    className:String,
    name:String,
    options:Array,
    value:String,
}) {
    /** return full option */

    return new option(props)
}



/** create Select function for dont use new keyword */

function Select(props={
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
    value:"",
    visible:true,
    onEvent:{},
}) {
    /** return full select */

    return new select(props)
}

export { Option,Select}