import { Widget } from "../core_widget"
import { styleProps } from "../styles_props_suggetions"

/** lest create column layout default style */
const c_style = {
    display:"flex",
    flexDirection:"column",
    gap:"10px",
    alignItems:"stretch",
    justifyContent:"flex-start"

}


class column_layout extends Widget{
    constructor(props){
        //call the parent class
        super(document.createElement("div"),props,c_style)
        if(this.props.children){
            for(const child of this.props.children){
                this.addWidget(child)
                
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

/** create Column function for dont use new keyword */

function Column(props={style:styleProps}){
    // return full column layout
    return new column_layout(props)
}

export {Column}