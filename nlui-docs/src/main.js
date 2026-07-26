import { App, Text, TextButton, IconButton, Icons, Image, InputField, TopAppBar, TextArea, RadioField, RangeSlider, Row, Screen, ScrollView, Select, Stack, Box, Colors, Column, ListView, ListItem, Toggle } from 'nlui/main'

const baseUrl = import.meta.env.BASE_URL


class Home extends Screen {
  config() {
    return {
      title: "NLUI | Native Like User Interface ",
      favicon: `${baseUrl}src/favicon2.png`
    }
    
  }
  build() {
    const mainScreen = Box({
      style: {
        height: "100vh",
        width: "100vw",
        alignItems: "flex-start", color: "var(--text)"

      }
    })


    const topBar = TopAppBar({
      leftIcon: Icons.lineMenu,
      title: "NLUI Documentation",
      rightIcon: (App.Theme.currentTheme()) === "Dark" ? Icons.sun : Icons.moon,

      linkItems: [
        InputField({
          type: "search",
          placeholder: "search here...",
          style: {
            height: "100%",
            width: "80%",
            border: "none",
            outline: "none",
            borderRadius: "5px",
            background: "rgba(200,200,200,0.1)",
            fontSize: "20px",
            paddingLeft: "8px",
            paddingRight: "8px"

          },
          media: {
            "(max-width:680px)": {
              width: "100%"
            }
          }
        }),



        TextButton({
          text: "Search",
          style: {
            height: "100%",
            width: "20%",
            background: "#dd5500",
            cursor: "pointer",
            color: "var(--text)",
            fontSize: "20px"
          },
          media: {
            "(max-width:680px)": {
              display: "none"
            }
          }
        })
      ]
    })

    mainScreen.addWidget(topBar)

    /***************************************************** */

    const listItemStyle = {
      color: "#115511",
      marginTop: "10px",
      background: "rgba(200,200,200,0.3)",
      transition: "transfrom 0.3s",
      padding: "8px 5px",
      borderRadius: "5px",
      cursor: "pointer",
    }
    const listItemHover = {

      transform: "translateY(-5px)"

    }
    const slider = ScrollView({
      y_scroll: true,
      style: {
        width: "220px",
        background: "var(--secondery)",
        position: "absolute",
        left: "0",
        top: "62px",
        display: "none",
        padding: "10px",
        gap: "10px",
        scrollBarWidth: "2px"
      },
      children: [
        ListView({
          style: {
            listStyle: "none"
          },
          items: [
            ListItem({
              content: [
                IconButton({
                  icon: Icons.house,
                  style: {
                    fontSize: "30px"
                  }
                }),
                Text({
                  text:"home",
                  style: {
                    fontSize: "20px"
                  }
                })
              ],
              style: {
                display: "flex",
                alignItems: "center",
                justifyContent: "space-evual",
                background: "#33dd33",
                borderRadius: "5px",
                cursor: "pointer",
              }

            }),
            ListItem({
              text: "Quick Start",
              style: listItemStyle,
              hover: listItemHover

            }),
            ListItem({
              text: "Installations",
              style: listItemStyle,
              hover: listItemHover
            }),
            ListItem({
              text: "Creating a NLUI app",
              style: listItemStyle,
              hover: listItemHover
            })
          ]
        })
      ]
    })

    topBar.leftIconAction("click", () => {
      let checker = Toggle()
      slider.setStyle({
        display: checker ? "grid" : "none",
        borderRadius: "5px",
        transition: "transfrom 3s",
        zIndex: "1000"
      });


      slider.animation = {
        "animation-name": "sliderani",
        "animation-duration": "0.5s",
        keyframes: {
          "0%": {
            width: "0px"
          },

          "100%": {
            width: "220px"
          }
        }

      }

      topBar.setLeftIcon(checker ? Icons.close : Icons.lineMenu)

    })

    mainScreen.addWidget(slider)
    /************************************ */
    topBar.rightIconAction("click", () => {

      if (App.Theme.currentTheme() === 'Dark') {

        App.Theme.set_theme("Light")
        console.log("light set")
        // window.app.run()
        topBar.setRightIcon(Icons.moon);
      }
      else {

        App.Theme.set_theme("Dark")
        console.log("dark set")
        // window.app.run()
        topBar.setRightIcon(Icons.sun);
      }
    })
    /************************************************************ */

    /** Main body design */

    const body = ScrollView({
      y_scroll: true,
      style: {
        width: "100%",
        height: "500px",
        backgroundImage: `url('${baseUrl}src/nlui_logo.png')`,
        backgroundSize: "cover",
        position: "fixed",
        top: "62px",
        justifyContent: "center",
        display: "grid",
        alignContent: "center",
        backgroundPosition: "center",
        justifyItems: "center"




      },
      children: [
        TextButton({
          text: "Quick Start",
          style: {
            padding: "12px 15px",
            background: "rgba(1,200,1,0.2)",
            color: "black",
            cursor: "pointer",
            maxWidth: "120px",
            zIndex: "10"
          },
          hover: {
            background: "rgba(1,200,1,0.8)"
          }
        }),
        Text({
          text: `

          Hello World if you can like to do native like user interface design.
          so you are now right place. you have a better way. NLUI(Native Like User Interface)
          is a javascript framework that create native like web applications.
          
          `,
          style: {
            width: "80%",
            maxWidth: "600px",
            position: "absolute",
            bottom: "10px",
            color: "#000",
            background: "rgba(200,200,200,0.5)"

          }
        })
      ]
    })




    mainScreen.addWidget(body)

    return mainScreen
  }
}

console.log("primary", App.Theme.Colors.primary)
console.log("secondery", App.Theme.Colors.secondery)
console.log("text", App.Theme.Colors.text)
const app = new App({
  home: Home,
  routes: {
    "/NLUI/": Home
  }
})

app.run()
app.resetAllDefaultStyle()
