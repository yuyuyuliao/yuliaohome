---
### 下雨特效
## vue
---

## 实际过程

### html

```html

<div class="container">
    <div class="cloud"></div>
</div>
```

### javascript

```javascript
import {onBeforeUnmount} from "vue";

export default ({
  name: 'rainModule',
  setup() {
    function getRandomRGB() {
      const red = Math.floor(Math.random() * 256);
      const green = Math.floor(Math.random() * 256);
      const blue = Math.floor(Math.random() * 256);

      return `rgb(${red}, ${green}, ${blue})`;
    }

    function rain() {
      const randomColor = getRandomRGB();
      var cloud = document.querySelector('.cloud')
      var e = document.createElement('div')
      var left = Math.floor(Math.random() * 310)
      var width = Math.floor(Math.random() * 5)
      var height = Math.floor(Math.random() * 20)
      var duration = Math.floor(Math.random() * 5 + 1)
      e.classList.add('drop')
      cloud.appendChild(e)
      e.style.left = left + 'px'
      e.style.width = width + 'px'
      e.style.height = height + 'px'
      e.style.animationDuration = duration + 's'
      e.style.backgroundColor = randomColor
      setTimeout(function () {
        cloud.removeChild(e)
      }, duration * 2000)
    }


    const intervalId = setInterval(function () {
      rain()
    }, 20)
    onBeforeUnmount(() => {
      clearInterval(intervalId);
    });
    return {}
  },
})

```

### Css代码

```css

.container {
    position: relative;
    width: 100%;
    height: 450px;
    display: flex;
    justify-content: center;
    background: inherit;
    border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.container .cloud {
    top: 25%;
    position: relative;
    width: 320px;
    height: 100px;
    background: #ffffff;
    border-radius: 100px;
    filter: drop-shadow(8px 8px 0 #0005);
    animation: animateCloud 2s linear infinite;
}

@keyframes animateCloud {
    0% {
        filter: drop-shadow(8px 8px 0 #0001) drop-shadow(0 0 0 #ffffff) brightness(1);
    }
    98% {
        filter: drop-shadow(8px 8px 0 #0001) drop-shadow(0 0 50px #fff5) brightness(10);
    }
}

.container .cloud::before {
    content: '';
    position: absolute;
    top: -50px;
    left: 40px;
    width: 110px;
    height: 110px;
    border-radius: 50%;
    background: #484f59;
    box-shadow: 90px -10px 0 30px #484f59;
}

.container .cloud::after {
    content: '';
    position: absolute;
    inset: 0;
    border-radius: 100px;
    background: #484f59;
    z-index: 1000;
}

/deep/ .drop {
    position: absolute;
    top: 40px;
    width: 2px;
    transform-origin: bottom;
    animation: animateDrop 2s linear infinite;
    margin-left: 2px;
}

@keyframes animateDrop {
    0% {
        transform: translateY(0) scaleY(1);
    }
    70% {
        transform: translateY(250px) scaleY(1);
    }
    80% {
        transform: translateY(250px) scaleY(0.2);
    }
    100% {
        transform: translateY(250px) scaleY(0) scaleX(15);
    }
}
