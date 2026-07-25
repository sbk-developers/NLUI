import { Widget } from "../core_widget";

import { styleProps } from "../styles_props_suggetions";


class _list_item extends Widget{
    constructor(props){
        super(document.createElement("li"),props);

        if(props.text){
            this.element.textContent = props.text
        }
        if(props.content){
            // this.element.appendChild()
            this.content = props.content
            
        }
    }

    set text(v){
        this.element.textContent = v;
    }
    get text(){
        return this.element.textContent
    }
    set content(v){
        // this.element.appendChild(v.element)
        for(let ch of v){
            this.element.appendChild(ch.element)
        }
    }
    get content(){
        return this.element.children
    }
}

function ListItem(props={style:styleProps}){
    return new _list_item(props)
}

export {ListItem}