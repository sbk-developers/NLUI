import { core_layout,layoutProps } from "./corelayout";
import { App } from "../../core/app";


class column_layout extends core_layout{
    constructor(props){
        //call the parent class
        super(props)
        

        /** lest create column layout default style */
        let c_style = {
            display:"flex",
            flexDirection:"column",
            gap:"10px",
            alignItems:"stretch",
            justifyContent:"flex-start"

        }
        /**
         * @typedef {Object.<string,string>} c_style
         */
    

        Object.assign(this.element.style,c_style)


    }
}

/** create Column function for dont use new keyword */

function Column(props=layoutProps){
    // return full column layout
    return new column_layout(props)
}

export {Column}