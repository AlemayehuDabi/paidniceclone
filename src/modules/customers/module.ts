import { defineModule } from "@/core/module";

export const customersModule = defineModule({
  id: "customers",
  dependsOn: ["organizations"],
});
