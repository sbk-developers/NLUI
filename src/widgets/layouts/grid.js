import { Widget } from "../core_widget";
import { styleProps } from "../styles_props_suggetions";


/** lest create column layout default style */
const g_style = {
    display:"grid",
    
    gridTemplateRows:'auto',
    gap:"10px",
    
}

class grid_layout extends Widget{
    constructor(props){
        //call the parent class
        super(document.createElement("div"),props,g_style);
        this._cols = props.cols;
        
        this.element.style.gridTemplateColumns = `repeat(${this._cols},1fr)`;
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
    get cols(){
        return this._cols;
    }
    set cols(v){
        this._cols =v;
        this.element.style.gridTemplateColumns = `repeat(${v},1rf)`

    }
}

/** create Grid function for dont use new keyword */

function Grid(props={style:styleProps}){
    // return full column layout
    return new grid_layout(props)
}

export {Grid}