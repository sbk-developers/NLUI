import { Widget } from "../core_widget"
import { styleProps } from "../styles_props_suggetions"



class row_layout extends Widget{
    constructor(props){
        //call the parent class
        super(document.createElement("div"),props)
        if(this.props.children){
            for(const child of this.props.children){
                this.element.appendChild(child.element)
            }
        }
        this.className = "r_l_default"

    }
    addWidget(widget){
        this.element.appendChild(widget.element);
        widget.onMount()
    }
    removeWidget(widget){
        this.element.removeChild(widget.element);
        widget.onUnmount()
    }

}

/** create Row function for dont use new keyword */

function Row(props={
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
    children:"",
    visible:true,
    onEvent:{},
}){
    // return full column layout
    return new row_layout(props)
}

export {Row}