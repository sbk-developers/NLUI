

# NLUI Buttons
<snap>create a clickable button </snap>



## <snap style="color:#559955">Example </snap>
```js

import {TextButton,IconButton,Icons} from '@sbk-developers/nlui';

build(){

    return TextButton({text:"click"});
}

build(){
    return IconButton({icon:Icons.github});
}




```


### <snap style="color:#559955;margin: 10px 0px;"> Propperties and Method of NLUI buttons </snap>



#### <snap style="color:#559955"> TextButton Property and Method</snap>
# 
# 
- 1 text property this content of button text content
##### <snap style="color:#559955">Example </snap>
```js
import {TextButton} from '@sbk-developers/nlui'
TextButton({text"click"});
// or

const btn = TextButton();
btn.text = "click";
```
- 2 id 
- note id you can use all of nlui widgets
- note this id is  not html id so you can't use<snap style="color:red;"> document.getElementById(id)  </snap>
- more details go [id in nlui](/nlui_id)

##### <snap style="color:#559955">Example </snap> 
```js
import {TextButton,App} from '@sbk-developers/nlui'
TextButton({id:"btn_id"});
// or
const btn = TextButton();
btn.id = "btn_id";

//using the App to get the button by id

const button = App.ids.get("btn_id")

// using the App to remove the button id

App.ids.remove("btn_id")

```
- 3 style that content all of css property that need to do design
##### <snap style="color:#559955">Example </snap>
```js
import {TextButton} from '@sbk-developers/nlui'

TextButton({style:{color:"red"}});
//or

const btn = TextButton();
btn.setStyle({
    color:"red",
})
```
- 4 onEvent that handale all of button event 

##### <snap style="color:#559955">Example </snap>
```js
import {TextButton} from '@sbk-developers/nlui'

TextButton({
    onEvent:{
        click(e){
            console.log("btn clicked");
        }
    }
})
// or
const btn = TextButton();
btn.onEvent("click",(e)=>{
    console.log("btn clicked");
})
```

- 5 show function that do  visible button if button is hide

##### <snap style="color:#559955">Example </snap>
```js
import {TextButton} from '@sbk-developers/nlui'

TextButton({visible:true});
// note visible default true
// or
const btn = TextButton();
btn.show();
```
- 6 hide function that do  hide button

##### <snap style="color:#559955">Example </snap>
```js
import {TextButton} from '@sbk-developers/nlui'

TextButton({visible:false});
// or
const btn = TextButton();
btn.hide();
```
- 7 isSubmit this work on a form 
```js
import {Form,TextButton} from '@sbk-developers/nlui';

Form.fields = [
    TextButton({text:"login",isSubmit:true})
]
```

### IconButton Property and Method

- 1 icon this assign icon to IconButton

##### <snap style="color:#559955">Example </snap>

```js
import {Icons,IconButton} from '@sbk-developers/nlui';

IconButton({icon:Icons.google});
//or
const iconBtn = IconButton();
iconBtn.icon = Icons.google;

```
- 2 iconSize this set size to icon
##### <snap style="color:#559955">Example </snap>

```js
import {Icons,IconButton} from '@sbk-developers/nlui';

IconButton({icon:Icons.google,iconSize:"30px"});
//or
const iconBtn = IconButton();
iconBtn.icon = Icons.google;
iconBtn.iconSize = "30px";

```

- All other properties and methods are the same as textbutton




