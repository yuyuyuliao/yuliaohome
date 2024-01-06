---
### Spotify
## vue
---

## 实际过程

### html

```html

<template>
    <div class="spotify-div">
        <svg class="svg-spotify" role="img" viewBox="0 0 24 24"
             xmlns="http://www.w3.org/2000/svg">
            <path fill="currentColor"
                  d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"></path>
        </svg>
        <div class="inline-flex">
            <div class="animate-box">
                <div class="animate-music-bar-1 bg-spotify"></div>
                <div class="animate-music-bar-2 bg-spotify"></div>
                <div class="animate-music-bar-3 bg-spotify"></div>
                <div class="animate-music-bar-4 bg-spotify"></div>
            </div>
            <audio ref="audioPlayer" controls style="display: none;" @ended="resetAudio">
                <source src="../../assets/ヒバナ.mp3" type="audio/mp3">
            </audio>
            <a class="text-spotify" href="https://open.spotify.com/track/3g2jMbl3XTP0k0cYb5rN6p?si=6c7f5c22b1484073"
               target="_blank" rel="noopener noreferrer" title="ヒバナ">
                ヒバナ</a>
            <img
                    alt="Icon"
                    class="music-logo"
                    src="../../assets/spotify_cover.png"
                    ref="musicImage"
                    @click="togglePlay"
                    :style="{ transform: `rotate(${rotation}deg)`, cursor: 'pointer' }"
            />
        </div>
    </div>
</template>
```

### javascript

```javascript
export default ({
  name: 'SpotifyModule',
  data() {
    return {
      default_volume: 0.1,
      rotation: 0,
      isPlaying: false,
    }
  },
  methods: {
    music_play() {
      const audioPlayer = this.$refs.audioPlayer
      audioPlayer.muted = false;
      audioPlayer.volume = this.default_volume;
      audioPlayer.play();
      this.isPlaying = true;
      this.rotateImage();
    },
    music_pause() {
      const audioPlayer = this.$refs.audioPlayer
      audioPlayer.pause();
      this.isPlaying = false;
    },
    togglePlay() {
      if (this.isPlaying) {
        this.music_pause()
      } else {
        this.music_play()
      }
    },
    resetAudio() {
      // 在音频结束时重置当前时间，实现循环播放
      const audioPlayer = this.$refs.audioPlayer;
      audioPlayer.currentTime = 0;
      audioPlayer.play();
    },
    rotateImage() {
      const musicImage = this.$refs.musicImage;

      function rotate() {
        this.rotation += 1;
        musicImage.style.transform = `rotate(${this.rotation}deg)`;
        if (this.isPlaying) {
          requestAnimationFrame(rotate.bind(this));
        }
      }

      rotate.call(this);
    }
  }
})

```

### Css代码

```css

.spotify-div {
  padding-top: 0.5rem;
  padding-bottom: 0.5rem;
  padding-left: 0.75rem;
  padding-right: 0.75rem;
  background-color: #000000;
  align-items: center;
  display: flex;
  height: 40px;
  border-radius: .50rem;
}

.svg-spotify {
  --tw-text-opacity: 1;
  color: rgb(29 185 84/var(--tw-text-opacity));
  flex-shrink: 0;
  width: 1.375rem;
  height: 1.375rem;
  display: block;
  vertical-align: middle;
}

.inline-flex {
  display: inline-flex;
  margin-left: 0.5rem;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}

.animate-box {
  padding-top: 0.25rem;
  padding-bottom: 0.125rem;
  align-items: flex-end;
  height: 1.25rem;
  display: flex;
  margin-right: 0.5rem;
  width: 1.5rem;
}

.bg-spotify {
  --tw-bg-opacity: 1;
  background-color: rgb(29 185 84/var(--tw-bg-opacity));
  width: 15px;
  margin-right: 3px;
}

.animate-music-bar-1 {
  animation: music-bar-1 .8s linear infinite;
  width: 0.125rem;
  height: 100%;
}

.animate-music-bar-2 {
  animation: music-bar-2 .8s linear infinite;
  width: 0.125rem;
  height: 50%;
}

.animate-music-bar-3 {
  animation: music-bar-3 .8s linear infinite;
  width: 0.125rem;
  height: 100%;
}

.animate-music-bar-4 {
  animation: music-bar-4 .8s linear infinite;
  width: 0.125rem;
  height: 60%;
}

.text-spotify {
  color: #cdcbbe;
  font-size: 20px;
}

.music-logo {
  width: 35px; /* 根据需要调整图标的大小 */
  height: 35px;
  border-radius: 20px;
  user-select: none;
  margin-left: 20px;
}

@keyframes music-bar-1 {
  0%, 100% {
    height: 0%;
  }
  50% {
    height: 70%;
  }
}

@keyframes music-bar-2 {
  0%, 100% {
    height: 50%;
  }
  25% {
    height: 0%;
  }
  75% {
    height: 100%;
  }
}

@keyframes music-bar-3 {
  0%, 100% {
    height: 70%;
  }
  15% {
    height: 100%;
  }
  65% {
    height: 0%;
  }
}

@keyframes music-bar-4 {
  0%, 100% {
    height: 50%;
  }
  35.7% {
    height: 0%;
  }
  85.7% {
    height: 70%;
  }
}