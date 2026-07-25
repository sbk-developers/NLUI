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

        /** lest create column layout default style */
        let sc_style = {
            overflowX: props.x_scroll ? 'auto' : 'hidden',
            overflowY : props.y_scroll ? 'auto' : 'hideen',

        }
        /**
         * @typedef {Object.<string,string>} sc_style
         */
    

        Object.assign(this.element.style,sc_style)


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

function ScrollView(props={style:styleProps}){
    // return full column layout
    return new scroll_layout(props)
}

export {ScrollView}