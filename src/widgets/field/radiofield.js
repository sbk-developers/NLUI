import { Widget } from "../core_widget";
import { styleProps } from "../styles_props_suggetions";


class radio_field extends Widget {
    constructor(props) {

        super(document.createElement("input"),props);

        this.element.type = "radio";
        if (this.props.name) this.element.name = this.props.name;
        this.element.checked = Boolean(this.props.checked);
        this.className = "rd_field_default"
    }

    set checked(val) {
        this.element.checked = Boolean(val);
    }

    get checked() {
        return this.element.checked;
    }

    set name(v){
        this.element.name = v;
        this.props.name = v;
    }
    get name(){
        return this.element.name
    }
}

function RadioField(props ={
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
    checked:false,
    visible:true,
    onEvent:{},
} ) {
    return new radio_field(props);
}

export { RadioField};