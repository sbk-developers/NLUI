import { Widget } from "../core_widget";
import { styleProps } from "../styles_props_suggetions";


class scroll_layout extends Widget{
    constructor(props){
        //call the parent class
        super(document.createElement("div"),props)
     
        if(this.props.children){
            for(const child of this.props.children){
                this.element.appendChild(child.element)
            }
        }

        if(props.x_scroll){
            this.x_scroll = props.x_scroll
        }
        if(props.y_scroll){
            this.y_scroll = props.y_scroll
        }
        this.className = "sc_l_default"


    }

    /** set and get x scroll control */
    set x_scroll(v){
        
        this.props.x_scroll = v?true:false;
        this.element.style.overflowX = v?'auto':'hidden';
    }
    get x_scroll(){
        return this.props.x_scroll;
    }

    /** set and get y scroll control */

    set y_scroll(v){
        this.props.y_scroll = v?true:false;
        this.element.style.overflowY = v?'auto':'hidden';
    }
    get y_scroll(){
        return this.props.y_scroll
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

/** create ScrollView function for dont use new keyword */

function ScrollView(props={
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
    x_scroll:false,
    y_scroll:true,
    visible:true,
    onEvent:{},
}){
    // return full column layout
    return new scroll_layout(props)
}

export {ScrollView}