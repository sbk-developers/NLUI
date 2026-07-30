# <span> Quick Start</span>


- <p> Welcome to NLUI this guide will help you create your first NLUI application in just a few minutes </p>

### Requirements
- Node.js 20+
- npm

## <span style="color:#559955;">installation  </span> 
```bash
npm i @sbk-developers/nlui

```
### Create Your first NLUI App
- 
- <snap class="file_name"> main.js </snap>
```js
import {App,Screen,Text} from '@sbk-developers/nlui';
class Home extends Screen{
    build(){
        return Text({text:"Hello,NLUI!"});
    }
}

new App({
    home:Home,
}).run()
```

#### Link your HTML file

- <snap class="file_name"> index.html</snap> 

```html
<script src="main.js" type="module"> </script>
```

### Run the Project
```bash
npm run dev
```
#### Open your browser and you should see:
```txt
Hello,NLUI!

```

#### Next Steps
[-> Learn about Widgets](/widgets)<hr><br>
[-> Explore Layouts](/layouts)<hr><br>
[-> Understand How Navigator in NLUI](/navigator)<hr><br>
[-> Styling Components](/styling)<hr><br>
[-> Event Handling](/event)<hr><br>





