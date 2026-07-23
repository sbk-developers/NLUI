import { input_field } from "./inputfield";
import { styleProps } from "../styles_props_suggetions";

const radioProps = {
    id: "",
    name: "",
    value: "",
    checked: false,
    disable: false,
    onEvent: {},
    style: styleProps
};

class radio_field extends input_field {
    constructor(props) {
        const mergedProps = { ...radioProps, ...props };
        super(mergedProps);

        this.element.type = "radio";
        if (this.p.name) this.element.name = this.p.name;
        this.element.checked = Boolean(this.p.checked);
    }

    set checked(val) {
        this.element.checked = Boolean(val);
    }

    get checked() {
        return this.element.checked;
    }
}

function RadioField(props = radioProps) {
    return new radio_field(props);
}

export { RadioField, radio_field, radioProps };