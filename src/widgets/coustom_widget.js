import { Widget } from "./core_widget";
import { styleProps } from "./styles_props_suggetions";


//custom widget full control
class _custom_widget extends Widget{
    constructor(tagName,props){
        super(document.createElement(tagName),props);
        if(props.text){
            this.element.textContent = props.text
        }
    }
    set text(v){
        this.element.textContent = v
    }
    get text(){
        return this.element.textContent
    }
}

function CustomWidget(tagName,props={style:styleProps}){
    return new _custom_widget(tagName,props)
}

export {CustomWidget}