---
### 图片转盘
## vue
---

## 实际过程

### html

```html

<div class="back-ground">
    <div class="shell">
        <div class="carousel">
            <ol class="boxs" ref="boxs">
                <li class="box" ref="box"><img src="@/assets/rotatey/1.png"></li>
                <li class="box" ref="box"><img src="@/assets/rotatey/2.png"></li>
                <li class="box" ref="box"><img src="@/assets/rotatey/3.png"></li>
                <li class="box" ref="box"><img src="@/assets/rotatey/4.png"></li>
                <li class="box" ref="box"><img src="@/assets/rotatey/5.png"></li>
                <li class="box" ref="box"><img src="@/assets/rotatey/6.png"></li>
                <li class="box" ref="box"><img src="@/assets/rotatey/7.png"></li>
                <li class="box" ref="box"><img src="@/assets/rotatey/8.png"></li>
                <li class="box" ref="box"><img src="@/assets/rotatey/9.png"></li>
                <li class="box" ref="box"><img src="@/assets/rotatey/10.png"></li>
                <li class="box" ref="box"><img src="@/assets/rotatey/11.png"></li>
            </ol>
        </div>
        <div class="arrows">
            <button class="up" @click="selectPrev">
                <img src="@/assets/up.svg" alt="SVG Image" width="30" height="30" style="cursor: pointer;">
            </button>
            <button class="next" @click="selectNext">
                <img src="@/assets/down.svg" alt="SVG Image" width="30" height="30" style="cursor: pointer;">
            </button>
        </div>
    </div>
</div>
```

### javascript

```javascript
let selectedIndex = 0;
export default ({
  name: 'Rotate3dyModule',
  data() {
    return {
      shell: null,
      cells: null,
      cellHeight: null,
      cellSize: null,
      cellCount: null,
      radius: null,
      theta: null
    }
  },
  methods: {

    rotateshell() {
      const angle = this.theta * selectedIndex * -1;
      this.shell.style.transform = `translateZ(${-this.radius}px) rotateX(${-angle}deg)`;
      const cellIndex = selectedIndex < 0 ? (this.cellCount - ((selectedIndex * -1) % this.cellCount)) : (selectedIndex % this.cellCount);
      Array.from(this.cells).forEach((cell, index) => {
        if (cellIndex === index) {
          cell.classList.add('selected');
        } else {
          cell.classList.remove('selected');
        }
      })
    },

    selectPrev() {
      selectedIndex--;
      this.rotateshell();
    },

    selectNext() {
      selectedIndex++;
      this.rotateshell();
    },

    initshell() {
      Array.from(this.cells).forEach((cell, i) => {
        const cellAngle = this.theta * i
        cell.style.transform = `rotateX(${-cellAngle}deg) translateZ(${this.radius}px)`;
      })
      this.rotateshell();
    }
  },
  mounted() {
    this.shell = this.$refs.boxs
    this.cells = this.shell.children
    this.cellHeight = this.shell.offsetHeight;
    this.cellSize = this.cellHeight
    this.cellCount = 11;
    this.radius = Math.round((this.cellSize / 1.8) / Math.tan(Math.PI / this.cellCount));
    this.theta = 360 / this.cellCount
    this.initshell()
  }
})

```

### Css代码

```css

.back-ground {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  width: 100%;
  height: 450px;
  background: inherit;
}

.shell {
  margin-top: 70px;
  display: flex;
  align-items: center;
  position: relative;
  padding: 130px 0;
}

.carousel {
  position: relative;
  width: 520px;
  height: 500px;
  padding-top: 150px;
  perspective: 300px;
}

.boxs {
  width: 100%;
  height: 210px;
  position: absolute;
  transform-style: preserve-3d;
  transition: 1s;
  list-style: none;
}

.box {
  position: absolute;
  width: 400px;
  height: 220px;
  border: 2px solid white;
  border-radius: 10px;
  overflow: hidden;
  opacity: .7;
}

.box img {
  width: 400px;
  height: 280px;
  transform: translateY(-50px);
}

/deep/ .selected {
  border-color: goldenrod;
  border-width: 5px;
  opacity: 1;
}

.arrows {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: 10px;
  position: absolute;
  right: 5px;
}

.up,
.next {
  margin: 5px 0;
  padding: 5px;
  width: 50px;
  height: 50px;
  border: 3px solid white;
  border-radius: 10px;
  background-color: #ffffff61;
  color: #fff;
  transition: .3s;
}

.up:hover,
.next:hover {
  background-color: #ffffff;
  color: #9795f0;
}
