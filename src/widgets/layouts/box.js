import { core_layout,layoutProps } from "./corelayout";
import { App } from "../../core/app";


class box_layout extends core_layout{
    constructor(props=layoutProps){
        //call the parent class
        super(props)
        

        /** lest create Box layout default style */
        let b_style = {
            display:"flex",
            gap:"10px",
            alignItems:"center",
            justifyContent:"center"

        }
        /**
         * @typedef {Object.<string,string>} b_style
         */
    

        Object.assign(this.element.style,b_style)


    }
}

/** create Box function for dont use new keyword */

function Box(props=layoutProps){
    // return full column layout
    return new box_layout(props)
}

export {Box}