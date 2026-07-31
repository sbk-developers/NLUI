import { Widget } from "../core_widget";
import { styleProps } from "../styles_props_suggetions";




class text_area extends Widget {
    constructor(props) {
        super(document.createElement("textarea"),props)
        this.element.placeholder = this.p.placeholder;
        this.element.value = this.props.value || "";
        this.element.rows = this.props.rows || "10";
        this.element.cols = this.props.cols || "5";
        this.element.name = this.props.name;
        this.className = "ta_field_default"

       
    }

    set placeholder(v){
        this.props.placeholder = v;
        this.element.placeholder = v;
    }
    get placeholder(){
        return this.element.placeholder
    }

    set rows(v){
        this.props.rows = v;
        this.element.rows = v;
    }
    get rows(){
        return this.element.rows
    }
    set cols(v){
        this.props.cols = v;
        this.element.cols = v;
    }
    set value(v){
        this.props.value = v;
        this.element.value = v;
    }
    get value(){
        return this.element.value
    }
    set name(v){
        this.element.name =v;
    }
    get name(){
        this.element.name;
    }
}

function TextArea(props = {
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
    value:"",
    placeholder:"",
    rows:"",
    cols:"",
    visible:true,
    onEvent:{},
}) {
    return new text_area(props);
}

export { TextArea };