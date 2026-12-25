import { defineModule } from "@/core/module";

export const billingModule = defineModule({
  id: "billing",
  dependsOn: ["organizations"],
});
