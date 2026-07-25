import { Widget } from "../core_widget";
import { styleProps } from "../styles_props_suggetions";

class stack_layout extends Widget{
    constructor(props){
        //call the parent class
        super(document.createElement("div"),props)
        
        if(this.props.children){
            for(const child of this.props.children){
                this.element.appendChild(child.element)
            }
        }

        /** lest create column layout default style */
        let s_style = {
            display:"flex",
            

        }
        /**
         * @typedef {Object.<string,string>} s_style
         */
        
        /** create stack overlay */
        const chaildren = this.element.children;


        for(let child of chaildren){
            child.style.gridArea = '1/1'
        }

        Object.assign(this.element.style,s_style)


    }
    addWidget(widget){
        /** create stack overlay */

        this.element.appendChild(widget.element)
        const chaildren = this.element.children;


        for(let child of chaildren){
            child.style.gridArea = '1/1'
        }
        widget.onMount()
    }
    removeWidget(widget){
        this.element.removeChild(widget.element);
        widget.onUnmount()
    }
}

/** create Stack function for dont use new keyword */

function Stack(props={style:styleProps}){
    // return full column layout
    return new stack_layout(props)
}

export {Stack}