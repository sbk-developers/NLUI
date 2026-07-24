import { Widget } from "../core_widget";



class radio_field extends Widget {
    constructor(props) {

        super(document.createElement("input"),props);

        this.element.type = "radio";
        if (this.props.name) this.element.name = this.props.name;
        this.element.checked = Boolean(this.props.checked);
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

function RadioField(props ) {
    return new radio_field(props);
}

export { RadioField, radio_field, radioProps };