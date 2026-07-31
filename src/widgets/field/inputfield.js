import { Widget } from "../core_widget";
import { styleProps } from "../styles_props_suggetions";



class input_field extends Widget {
    constructor(props) {
        super(document.createElement("input"),props)

      
        if(props.type){
            this.element.type = props.type;
        }else{
            this.element.type = "text"
        }
        this.className = "i_field_default"
      

        /** set name to field */

        this.element.name = this.props.name;
        /** set placeholder and value to field */

        if(this.element.type === 'file'){
            this.element.accept = this.props.accept
        }

        this.element.placeholder = this.props.placeholder;
        this.element.value = this.props.value || ""

    }

    set accept(v){

        if(this.element.type === 'file'){
            this.element.accept = v;
            this.props.accept = v;
        }
    }
    get accept(){
        return this.element.accept
    }
    set name(v) {
        this.props.name = v;
        this.element.name = v;
    }
    get name() {
        return this.element.name
    }
    set type(v) {
        this.props.type = v;
        this.element.type = v;
    }
    get type() {
        return this.element.type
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

function InputField(props ={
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
    name:"",
    type:"",
    value:"",
    placeholder:"",
    accept:"",
    visible:true,
    onEvent:{},
}) {
    /** return full input field */

    return new input_field(props)
}

export { InputField, input_field }