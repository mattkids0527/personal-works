<script setup>
import { profile } from './content.js';
</script>

<template>
  <div class="portrait-demo">
    <figure class="portrait">
      <div class="portrait-frame">
        <img :src="profile.portrait" :alt="profile.portraitAlt" fetchpriority="high">
        <ul class="portrait-icons" aria-label="人像邊框圖示">
          <li class="portrait-badge portrait-music"><span class="portrait-visually-hidden">音樂</span><span class="portrait-symbol" aria-hidden="true"></span></li>
          <li class="portrait-badge portrait-game"><span class="portrait-visually-hidden">電玩</span><span class="portrait-symbol" aria-hidden="true"></span></li>
          <li class="portrait-badge portrait-code"><span class="portrait-visually-hidden">程式語言</span><span class="portrait-symbol" aria-hidden="true">&lt;/&gt;</span></li>
          <li class="portrait-badge portrait-taiwan"><span class="portrait-visually-hidden">台灣國旗</span><span class="portrait-symbol" aria-hidden="true"><i></i></span></li>
        </ul>
      </div>
    </figure>
  </div>
</template>
