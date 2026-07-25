import { Widget } from "../core_widget"
import { styleProps } from "../styles_props_suggetions"

/** lest create column layout default style */
const r_style = {
    display:"flex",
    flexDirection:"row",
    gap:"10px",
    alignItems:"center",
    justifyContent:"flex-start"

}

class row_layout extends Widget{
    constructor(props){
        //call the parent class
        super(document.createElement("div"),props,r_style)
        if(this.props.children){
            for(const child of this.props.children){
                this.element.appendChild(child.element)
            }
        }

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

function Row(props={style:styleProps}){
    // return full column layout
    return new row_layout(props)
}

export {Row}