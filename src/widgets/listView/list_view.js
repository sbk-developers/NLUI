import { Widget } from "../core_widget";
import { styleProps } from "../styles_props_suggetions";

class _list_view extends Widget{
    constructor(props={ordered:false}){
        super(props.ordered?document.createElement("ol"):document.createElement("ul"),props)

        if(props.items){
            for(const i of props.items){
                this.element.appendChild(i.element)
            }
        }
        this.className = "l_v_default"
    }
    set ordered(v){
        if(this.props.ordered === v) return;
        const newElement = document.createElement(v?"ol":"ul");
        while(this.element.firstChild){

            newElement.appendChild(this.element.firstChild)
        }
        this.element.replaceWith(newElement);
        this.element = newElement;
        this.props.ordered = v;

    }

    get ordered(){
        return this.props.ordered
    }

    addItems(item){
        
            this.element.appendChild(item.element);
            item.onMount()
        

    }
    removeItems(item){
        this.element.removeChild(item);
        item.onUnmount()
    }
}


function ListView(props={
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
    ordered:false,
    items:[],
    visible:true,
    onEvent:{},
}){
    return new _list_view(props)
}

export {ListView}