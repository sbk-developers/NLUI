import { core_layout,layoutProps } from "./corelayout";
import { App } from "../../core/app";


class row_layout extends core_layout{
    constructor(props){
        //call the parent class
        super(props)
        

        /** lest create column layout default style */
        let r_style = {
            display:"flex",
            flexDirection:"row",
            gap:"10px",
            alignItems:"center",
            justifyContent:"flex-start"

        }
        /**
         * @typedef {Object.<string,string>} r_style
         */
    

        Object.assign(this.element.style,r_style)


    }
}

/** create Row function for dont use new keyword */

function Row(props=layoutProps){
    // return full column layout
    return new row_layout(props)
}

export {Row}