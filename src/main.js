import { createApp } from "vue";
import App from "./App.vue";
import { vBadge } from "./directives/vBadge";

const app = createApp(App);
app.directive("badge", vBadge);
app.mount("#app");
