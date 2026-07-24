import { Widget } from "../core_widget"


/** lest create Box layout default style */
const b_style = {
    display:"flex",
    gap:"10px",
    alignItems:"center",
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
        this.element.appendChild(widget.element)
    }
    removeWidget(widget){
        this.element.removeChild(widget.element)
    }
}

/** create Box function for dont use new keyword */

function Box(props){
    // return full column layout
    return new box_layout(props)
}

export {Box}