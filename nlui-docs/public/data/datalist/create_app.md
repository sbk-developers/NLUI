
# Creating NLUI App
- I hope you have installed NLUI first.

- create  a HTML file like index.html
- then create your javascript file like main.js

- link html file with your javascript file

#### <span style="color:#559955"> Example </span>
```html

<script src="main.js" type="module"> </script>

```

### Create NLUI App
#### <span style="color:#559955"> Example </span>

```js
import {App,Screen,Text,IconButton,Icons,Box} from "@sbk-developers/nlui";

class Home extends Screen{
    config(){
        return {
            title:"Your App",
            favicon:"path/to/path/icon.png"
        }
    }

    build(){
        App.Theme.set_theme("Light")
        const body = Box({
            style:{
                height:"100px",
                width:"200px",
                display:"flex",
                alignItems:"center",
                justifyContent:"center",
                borderRadius:"8px",
                boxShadow:"0 0 30px 1px gray",
                position:"absolute",
                top:"50%",
                left:"50%",
                gap:"10px",
                cursor:"pointer"
            }
        })

        let count = 0;
        const PlusBtn = IconButton({
            icon:Icons.plus,
            iconSize:"30px"
        })

      

        const MinusBtn = IconButton({
            icon:Icons.minus,
            iconSize:"30px"
        })

     

        const Display = Text({
            text:count,
            style:{
                fontSize:"18px",
                color:"#559955"
            }
        })

      

        PlusBtn.onEvent("click",()=>{
            Display.text = ++count;
        })

        MinusBtn.onEvent("click",()=>{
            Display.text = --count;
        })

        body.addWidget(PlusBtn);
        body.addWidget(Display);
        body.addWidget(MinusBtn)


        return body;


    }
}

const app = new App({
    home:Home
})
app.run()
```

#### run the project
#### Output: