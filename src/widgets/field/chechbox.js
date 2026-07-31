import { input_field } from "./inputfield";
import { styleProps } from "../styles_props_suggetions";



class check_box extends input_field {
    constructor(props) {
        const mergedProps = { ...props };
        super(mergedProps);

        this.element.type = "checkbox";
        if(props.checked){
            this.checked = props.checked
        }
        this.className = "c_field_default"
    }

    set checked(val) {
        this.element.checked = Boolean(val);
    }

    get checked() {
        return this.element.checked;
    }
}

function CheckBox(props={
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
    checked:false,
    visible:true,
    onEvent:{},
} ) {
    return new check_box(props);
}

export { CheckBox };