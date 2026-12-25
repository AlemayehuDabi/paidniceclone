import { defineModule } from "@/core/module";

export const schedulesModule = defineModule({
  id: "schedules",
  dependsOn: ["organizations"],
});
