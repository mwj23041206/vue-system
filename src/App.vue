<script setup>

</script>

<template>
<router-view></router-view>
</template>

<style scoped>

  @keyframes popIn {
    0%   { transform:scale(.9) rotate(-1deg); opacity:0; }
    60%  { transform:scale(1.04) rotate(.5deg); }
    100% { transform:scale(1) rotate(0); opacity:1; }
  }
  .router-view-wrapper{ animation:popIn .6s cubic-bezier(.34,1.56,.64,1); }
  
 
  body{
    background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40'%3E%3Ctext x='5' y='30' font-size='20' opacity='.08'%3E✨%3C/text%3E%3C/svg%3E")
            repeat 80px 80px;
  }
</style>
