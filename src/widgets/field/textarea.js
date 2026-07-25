import { Widget } from "../core_widget";
import { styleProps } from "../styles_props_suggetions";




class text_area extends Widget {
    constructor(props) {
        super(document.createElement("textarea"),props)
        this.element.placeholder = this.p.placeholder;
        this.element.value = this.props.value || "";
        this.element.rows = this.props.rows || "10";
        this.element.cols = this.props.cols || "5";

       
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
}

function TextArea(props = {style:styleProps}) {
    return new text_area(props);
}

export { TextArea };