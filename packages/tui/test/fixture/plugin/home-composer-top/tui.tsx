import { Plugin } from "@opencode/plugin/tui"

// A contribution above the home-screen prompt (anomalyco/opencode#68501).
export default Plugin.define({
  id: "fixture.home-composer-top",
  setup(context) {
    context.ui.slot({ append: "home.composer.top", render: () => <text>home composer banner</text> })
  },
})
