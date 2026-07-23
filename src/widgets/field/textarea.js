import { input_field } from "./inputfield";
import { styleProps } from "../styles_props_suggetions";

const textAreaProps = {
    id: "",
    placeholder: "",
    value: "",
    rows: 4,
    cols: 30,
    disable: false,
    onEvent: {},
    style: styleProps
};

class text_area extends input_field {
    constructor(props) {
        const mergedProps = { ...textAreaProps, ...props };
        super(mergedProps);

        // input এর পরিবর্তে textarea তৈরি করা
        const oldElement = this.element;
        this.element = document.createElement("textarea");

        // স্টাইল, ইভেন্ট ও প্রপার্টি পুনরায় সেট করা
        Object.assign(this.element.style, oldElement.style);
        this.element.placeholder = this.p.placeholder;
        this.element.value = this.p.value || "";
        this.element.rows = this.p.rows;
        this.element.cols = this.p.cols;

        if (this._disable) {
            this.element.style.display = "none";
        }
    }
}

function TextArea(props = textAreaProps) {
    return new text_area(props);
}

export { TextArea, text_area, textAreaProps };