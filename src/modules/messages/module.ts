import { defineModule } from "@/core/module";

export const messagesModule = defineModule({
  id: "messages",
  dependsOn: ["customers"],
});
