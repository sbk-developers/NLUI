import { input_field } from "./inputfield";
import { styleProps } from "../styles_props_suggetions";

const checkboxProps = {
    id: "",
    checked: false,
    disable: false,
    onEvent: {},
    style: styleProps
};

class check_box extends input_field {
    constructor(props) {
        const mergedProps = { ...checkboxProps, ...props };
        super(mergedProps);

        this.element.type = "checkbox";
        this.element.checked = Boolean(this.p.checked);
    }

    set checked(val) {
        this.element.checked = Boolean(val);
    }

    get checked() {
        return this.element.checked;
    }
}

function CheckBox(props={style:styleProps} ) {
    return new check_box(props);
}

export { CheckBox };