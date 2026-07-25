import { Widget } from "../core_widget"
import { styleProps } from "../styles_props_suggetions"

/** lest create Box layout default style */
const b_style = {
    display:"flex",
    gap:"10px",
    alignItems:"flex-start",
    justifyContent:"center"

}

class box_layout extends Widget{
    constructor(props){
        //call the parent class
        super(document.createElement("div"),props,b_style)
        if(this.props.children){
            for(const child of this.props.children){
                this.element.appendChild(child.element)
            }
        }
        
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

function Box(props={style:styleProps}){
    // return full column layout
    return new box_layout(props)
}

export {Box}