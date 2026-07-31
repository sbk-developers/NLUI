import { Widget } from "../core_widget";
import { styleProps } from "../styles_props_suggetions";




class grid_layout extends Widget{
    constructor(props){
        //call the parent class
        super(document.createElement("div"),props);
        this._cols = props.cols;
        
        this.element.style.gridTemplateColumns = `repeat(${this._cols},1fr)`;
        if(this.props.children){
            for(const child of this.props.children){
                this.element.appendChild(child.element)
            }
        }
        this.className = "g_l_default"
   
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

function Grid(props={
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
    cols:"",
    visible:true,
    onEvent:{},
}){
    // return full column layout
    return new grid_layout(props)
}

export {Grid}