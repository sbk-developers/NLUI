import { Widget } from "../core_widget"
import { styleProps } from "../styles_props_suggetions"

/** lest create Box layout default style */


class box_layout extends Widget{
    constructor(props){
        //call the parent class
        super(document.createElement("div"),props)
        if(this.props.children){
            for(const child of this.props.children){
                this.element.appendChild(child.element)
            }
        }
        this.className = "b_l_default"
        
    }

    addWidget(widget){
        this.element.appendChild(widget.element);
        widget.onMount();
    }
    removeWidget(widget){
        this.element.removeChild(widget.element);
        widget.onUnmount()
    }
}

/** create Box function for dont use new keyword */

function Box(props={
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
    children:[],
    visible:true,
    onEvent:{},
}){
    // return full column layout
    return new box_layout(props)
}

export {Box}