import { core_layout} from "./corelayout";
import { App } from "../../core/app";


const layoutProps = {
    children: [],
    id: "",
    text: "",
    cols:3,
    disable: false,
    onEvent: {
        click() { },
        dbclick() { },
    },
    style: styleProps

}

class grid_layout extends core_layout{
    constructor(props){
        //call the parent class
        super(props);
        this._cols = props.cols;
        

        /** lest create column layout default style */
        let g_style = {
            display:"grid",
            gridTemplateColumns: `repeat(${this._cols},1fr)`,
            gridTemplateRows:'auto',
            gap:"10px",
            
        }
        /**
         * @typedef {Object.<string,string>} g_style
         */
    

        Object.assign(this.element.style,g_style);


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

function Grid(props=layoutProps){
    // return full column layout
    return new grid_layout(props)
}

export {Grid}