import { core_layout,layoutProps } from "./corelayout";
import { App } from "../../core/app";


class stack_layout extends core_layout{
    constructor(props){
        //call the parent class
        super(props)
        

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
    addWidget(){
        /** create stack overlay */
        const chaildren = this.element.children;


        for(let child of chaildren){
            child.style.gridArea = '1/1'
        }
    }
}

/** create Stack function for dont use new keyword */

function Stack(props=layoutProps){
    // return full column layout
    return new stack_layout(props)
}

export {Stack}