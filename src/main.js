import { App } from "./core/app";
import { Screen } from "./screens/screen";
import { TextButton } from "./widgets/buttons/textbutton";
import { Column } from "./widgets/layouts/column";
import { Text } from "./widgets/field/text";
import { InputField } from "./widgets/field/inputfield";
import { RadioField } from "./widgets/field/radiofield";
import {Box} from './widgets/layouts/box'
import { Select } from "./widgets/field/select";
import { Option } from "./widgets/field/select";
import { CheckBox } from "./widgets/field/chechbox";
import {Stack} from './widgets/layouts/stack';
import {Row} from './widgets/layouts/row'
import { RangeSlider } from "./widgets/field/rangeSilder";
import { TextArea } from "./widgets/field/textarea";




class Home extends Screen {
    config() {
        return {
            title: "sbk"
        }
    }
    build() {

        const box = Row({
            children:[
                TextButton({
                    text:"click",
                    onEvent:{
                        click(e){
                            console.log(e)
                        }
                    }
                }),
                RangeSlider({
                    onEvent:{
                        click(e){
                            console.log(e.target.value)
                        }
                    }
                }),
                InputField({
                    placeholder:"Hahah",
                    onEvent:{
                        click(e){
                            console.log(e)
                        }
                    }
                }),
                TextArea({
                    rows:"10"
                })
            ]
        })
        return box
    }
}

const app = new App({
    home: Home
})

app.run()