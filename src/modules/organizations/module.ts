import { defineModule } from "@/core/module";

export const organizationsModule = defineModule({
  id: "organizations",
  dependsOn: ["auth"],
});
